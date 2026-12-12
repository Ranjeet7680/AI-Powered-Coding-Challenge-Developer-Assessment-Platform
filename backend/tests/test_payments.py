"""Payment regressions with a fake gateway and an isolated database."""
import hashlib
import hmac
import json
import sys
from pathlib import Path
from unittest.mock import Mock
from uuid import uuid4

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))


@pytest.fixture
def checkout(monkeypatch):
    from app.database import Base, get_db
    from app.routers import payments

    engine = create_engine('sqlite://', connect_args={'check_same_thread': False}, poolclass=StaticPool)
    Base.metadata.create_all(engine)
    sessions = sessionmaker(bind=engine)

    def database():
        with sessions() as db:
            yield db

    gateway = Mock()
    gateway.order.create.side_effect = lambda data, **kw: {'id': 'order_test', **data}
    gateway.order.all.return_value = {'items': []}
    gateway.payment.fetch.return_value = {
        'id': 'pay_test', 'order_id': 'order_test', 'amount': 149900, 'currency': 'INR',
        'status': 'captured', 'captured': True,
    }
    monkeypatch.setenv('RAZORPAY_KEY_ID', 'rzp_test_unit')
    monkeypatch.setenv('RAZORPAY_KEY_SECRET', 'unit_secret')
    monkeypatch.setenv('RAZORPAY_WEBHOOK_SECRET', 'webhook_secret')
    monkeypatch.setattr(payments.razorpay, 'Client', lambda **kw: gateway)
    app = FastAPI()
    app.include_router(payments.router)
    app.dependency_overrides[get_db] = database
    with TestClient(app) as client:
        yield client, gateway, sessions
    engine.dispose()


def create(client):
    headers = {'Idempotency-Key': str(uuid4())}
    response = client.post('/api/create-order', headers=headers, json={
        'plan_id': 'pro', 'billing_cycle': 'monthly', 'currency': 'INR',
    })
    assert response.status_code == 200, response.text
    return headers


def callback():
    signature = hmac.new(b'unit_secret', b'order_test|pay_test', hashlib.sha256).hexdigest()
    return {'razorpay_order_id': 'order_test', 'razorpay_payment_id': 'pay_test', 'razorpay_signature': signature}


def test_pending_payment_and_retry(checkout):
    client, gateway, _ = checkout
    headers = create(client)
    payment = gateway.payment.fetch.return_value
    payment.update(status='authorized', captured=False)
    pending = client.post('/api/verify-payment', headers=headers, json=callback())
    assert pending.json()['status'] == 'pending'
    payment.update(status='captured', captured=True)
    assert client.post('/api/verify-payment', headers=headers, json=callback()).json()['verified']


def test_capture_amount_and_guest_key_enforced(checkout):
    client, gateway, _ = checkout
    headers = create(client)
    assert client.post('/api/verify-payment', headers={'Idempotency-Key': str(uuid4())}, json=callback()).status_code == 404
    gateway.payment.fetch.return_value['amount'] = 100
    assert client.post('/api/verify-payment', headers=headers, json=callback()).status_code == 409


def test_uncertain_create_recovers_without_creating_twice(checkout):
    from requests import Timeout
    client, gateway, _ = checkout
    headers = {'Idempotency-Key': str(uuid4())}
    selection = {'plan_id': 'pro', 'billing_cycle': 'monthly', 'currency': 'INR'}
    gateway.order.create.side_effect = Timeout('Response lost')
    assert client.post('/api/create-order', headers=headers, json=selection).status_code == 502
    assert client.post('/api/create-order', headers=headers, json=selection).status_code == 503
    assert gateway.order.create.call_count == 1
    data = gateway.order.create.call_args.kwargs['data']
    gateway.order.all.return_value = {'items': [{'id': 'order_test', **data}]}
    recovered = client.post('/api/create-order', headers=headers, json=selection)
    assert recovered.status_code == 200, recovered.text
    assert recovered.json()['order_id'] == 'order_test'
    assert gateway.order.create.call_count == 1


def test_signed_webhook_is_idempotent_and_checks_amount(checkout):
    from app.models import PaymentOrder, RazorpayWebhookEvent
    client, gateway, sessions = checkout
    create(client)

    def deliver(payment, secret='webhook_secret', event_id='event_1'):
        body = json.dumps({'event': 'payment.captured', 'payload': {'payment': {'entity': payment}}}).encode()
        return client.post('/api/payments/webhook', content=body, headers={
            'Content-Type': 'application/json', 'X-Razorpay-Event-Id': event_id,
            'X-Razorpay-Signature': hmac.new(secret.encode(), body, hashlib.sha256).hexdigest(),
        })

    payment = gateway.payment.fetch.return_value
    assert deliver(payment, secret='wrong').status_code == 400
    assert deliver({**payment, 'amount': 100}).status_code == 409
    assert deliver(payment).status_code == 200
    assert deliver(payment).status_code == 200
    with sessions() as db:
        assert db.query(RazorpayWebhookEvent).count() == 1
        assert db.query(PaymentOrder).one().status == 'paid'


def test_catalog_currency_and_selection_validation(checkout):
    client, _, _ = checkout
    headers = {'Idempotency-Key': str(uuid4())}
    selection = {'plan_id': 'team', 'billing_cycle': 'annual', 'currency': 'USD'}
    result = client.post('/api/create-order', headers=headers, json=selection)
    assert result.status_code == 200
    assert result.json()['amount'] == 46800
    assert client.post('/api/create-order', headers=headers, json={**selection, 'plan_id': 'pro'}).status_code == 409
    assert client.post('/api/create-order', headers=headers, json={**selection, 'currency': 'XYZ'}).status_code == 422


def test_paid_subscription_turns_off_ads():
    import datetime
    from app.database import Base, get_db
    from app.models import PaymentOrder, User
    from app.routers import auth

    engine = create_engine('sqlite://', connect_args={'check_same_thread': False}, poolclass=StaticPool)
    Base.metadata.create_all(engine)
    sessions = sessionmaker(bind=engine)

    def database():
        with sessions() as db:
            yield db

    with sessions() as db:
        free_user = User(id='u-free', email='free@example.com', full_name='Free User')
        pro_user = User(id='u-pro', email='pro@example.com', full_name='Pro User')
        expired_user = User(id='u-old', email='old@example.com', full_name='Expired User')
        db.add_all([free_user, pro_user, expired_user])
        db.add(PaymentOrder(
            id='ord-pro', user_id='u-pro', razorpay_order_id='order_pro_1',
            razorpay_payment_id='pay_pro_1', amount=149900, currency='INR',
            plan_id='pro', billing_cycle='monthly', status='paid',
            verified_at=datetime.datetime.utcnow(),
        ))
        db.add(PaymentOrder(
            id='ord-old', user_id='u-old', razorpay_order_id='order_old_1',
            razorpay_payment_id='pay_old_1', amount=149900, currency='INR',
            plan_id='pro', billing_cycle='monthly', status='paid',
            verified_at=datetime.datetime.utcnow() - datetime.timedelta(days=45),
        ))
        db.commit()

    app = FastAPI()
    app.include_router(auth.router)
    app.dependency_overrides[get_db] = database
    with TestClient(app) as client:
        free_token = auth.create_jwt_token('u-free', 'free@example.com', 'Developer')
        pro_token = auth.create_jwt_token('u-pro', 'pro@example.com', 'Developer')
        old_token = auth.create_jwt_token('u-old', 'old@example.com', 'Developer')

        free_me = client.get('/api/auth/me', headers={'Authorization': f'Bearer {free_token}'})
        pro_me = client.get('/api/auth/me', headers={'Authorization': f'Bearer {pro_token}'})
        old_me = client.get('/api/auth/me', headers={'Authorization': f'Bearer {old_token}'})

        assert free_me.json()['subscription_plan'] == 'free'
        assert free_me.json()['ad_free'] is False
        assert pro_me.json()['subscription_plan'] == 'pro'
        assert pro_me.json()['subscription_billing_cycle'] == 'monthly'
        assert pro_me.json()['ad_free'] is True
        assert old_me.json()['subscription_plan'] == 'free'
        assert old_me.json()['ad_free'] is False
    engine.dispose()
