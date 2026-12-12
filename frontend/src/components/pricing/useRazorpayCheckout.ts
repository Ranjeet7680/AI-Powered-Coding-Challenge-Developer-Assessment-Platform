import { useEffect, useRef, useState } from 'react';
import { useAuth, useToast } from '../../context/useContexts';
import { api, type CheckoutOrder, type CheckoutSelection } from '../../services/api';
import { trackEvent } from '../../utils/analytics';
import { syncAdFreeState } from '../../utils/adSense';
import type { RazorpayInstance, RazorpaySuccessResponse } from '../../utils/razorpay';

interface CheckoutActivity {
  modal?: RazorpayInstance;
  verifying?: boolean;
  failure?: string;
}

interface CheckoutDetails {
  selection: CheckoutSelection;
  planName: string;
  attempt: { idempotencyKey: string; token: string | null };
  order: CheckoutOrder;
}

interface PaymentConfirmation extends CheckoutDetails {
  response: RazorpaySuccessResponse;
}

interface VerifiedReceipt {
  planName: string;
  orderId: string;
  paymentId: string;
  amountDisplay: string;
}

const UUID_V4 = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;

function getAttemptKey(keys: Map<string, string>, selection: CheckoutSelection, owner: string): string {
  const key = `codefab_checkout:${owner}:${selection.plan_id}:${selection.currency}:${selection.billing_cycle}`;
  const existing = keys.get(key);
  if (existing) return existing;

  let stored: string | null = null;
  try {
    stored = window.sessionStorage.getItem(key);
  } catch {
    // The in-memory fallback also covers browsers that block storage.
  }
  const attemptKey = stored && UUID_V4.test(stored) ? stored : crypto.randomUUID();
  keys.set(key, attemptKey);
  try {
    window.sessionStorage.setItem(key, attemptKey);
  } catch {
    // The idempotency key stays available for retries on the current page.
  }
  return attemptKey;
}

function receiptFor(
  planName: string,
  orderId: string,
  paymentId: string,
  amount: number,
  currency: CheckoutSelection['currency'],
): VerifiedReceipt {
  return {
    planName,
    orderId,
    paymentId,
    amountDisplay: new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
    }).format(amount / 100),
  };
}

export function useRazorpayCheckout() {
  const { user, token, isLoading, refreshUser } = useAuth();
  const { showToast } = useToast();
  const attemptKeys = useRef(new Map<string, string>());
  const active = useRef<CheckoutActivity | null>(null);
  const [processing, setProcessing] = useState<{ planId: CheckoutSelection['plan_id']; label: string } | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<PaymentConfirmation | null>(null);
  const [verifiedReceipt, setVerifiedReceipt] = useState<VerifiedReceipt | null>(null);

  useEffect(() => () => {
    const activity = active.current;
    active.current = null;
    activity?.modal?.close?.();
  }, []);

  const finish = (activity: CheckoutActivity) => {
    if (active.current !== activity) return;
    active.current = null;
    setProcessing(null);
  };

  const confirmPayment = async (activity: CheckoutActivity, payment: PaymentConfirmation) => {
    activity.verifying = true;
    setConfirmation(payment);
    setProcessing({ planId: payment.selection.plan_id, label: 'Confirming payment…' });
    setPaymentError(null);
    try {
      const verified = await api.verifyPayment(payment.response, payment.attempt);
      if (active.current !== activity) return;
      if (verified.status === 'pending') {
        setPaymentError('The payment is awaiting confirmation. Check its status again before paying.');
        return;
      }
      if (!verified.verified || verified.status !== 'paid') throw new Error('Payment was not confirmed.');

      trackEvent('purchase', {
        ...payment.selection,
        currency: verified.currency,
        value: verified.amount / 100,
      });
      syncAdFreeState(true);
      await refreshUser().catch(() => {});
      setVerifiedReceipt(receiptFor(
        payment.planName, verified.order_id, verified.payment_id, verified.amount, verified.currency,
      ));
      setConfirmation(null);
      showToast('Payment verified — ads turned off across CodeFab.', 'success');
    } catch {
      if (active.current === activity) {
        setPaymentError('Could not confirm the payment. Check its status again or contact support with your order ID.');
      }
    } finally {
      finish(activity);
    }
  };

  const retryConfirmation = () => {
    if (active.current || !confirmation) return;
    const activity = {};
    active.current = activity;
    void confirmPayment(activity, confirmation);
  };

  const checkout = async (selection: CheckoutSelection, planName: string) => {
    if (active.current || confirmation || isLoading) return;
    const activity: CheckoutActivity = {};
    active.current = activity;
    setPaymentError(null);
    setVerifiedReceipt(null);
    setProcessing({ planId: selection.plan_id, label: 'Opening Razorpay…' });

    try {
      const { loadRazorpay } = await import('../../utils/razorpay');
      if (active.current !== activity) return;
      const Razorpay = await loadRazorpay();
      if (active.current !== activity) return;

      const attempt = {
        idempotencyKey: getAttemptKey(attemptKeys.current, selection, user?.id ?? 'guest'),
        token,
      };
      const order = await api.createOrder(selection, attempt);
      if (active.current !== activity) return;
      if (order.status === 'paid' && order.payment_id) {
        syncAdFreeState(true);
        await refreshUser().catch(() => {});
        setVerifiedReceipt(receiptFor(planName, order.order_id, order.payment_id, order.amount, order.currency));
        finish(activity);
        return;
      }
      if (order.status !== 'created' || !order.key_id || !order.order_id) {
        throw new Error('Checkout is unavailable for this order.');
      }

      const checkoutDetails = { selection, planName, attempt, order };
      const modal = new Razorpay({
        key: order.key_id,
        amount: order.amount,
        currency: order.currency,
        order_id: order.order_id,
        name: 'CodeFab',
        description: `${planName} Plan (${selection.billing_cycle === 'annual' ? 'Annual' : 'Monthly'})`,
        prefill: { name: user?.full_name, email: user?.email },
        theme: { color: '#e5a00d' },
        modal: {
          ondismiss: () => {
            if (active.current !== activity || activity.verifying) return;
            finish(activity);
            setPaymentError(activity.failure || 'Checkout closed. You can try again.');
          },
        },
        handler: (response) => {
          if (active.current !== activity || activity.verifying) return;
          void confirmPayment(activity, { ...checkoutDetails, response });
        },
      });
      activity.modal = modal;

      modal.on('payment.failed', (failure) => {
        if (active.current !== activity || activity.verifying) return;
        activity.failure = failure.error?.description || 'Payment was declined. Try again in Checkout.';
        setPaymentError(activity.failure);
      });
      trackEvent('subscription_started', { ...selection });
      setProcessing({ planId: selection.plan_id, label: 'Checkout open' });
      modal.open();
    } catch (error) {
      if (active.current !== activity) return;
      const message = error instanceof DOMException && error.name === 'TimeoutError'
        ? 'The checkout request timed out. Try again to continue the same payment.'
        : error instanceof Error ? error.message : 'Unable to open Razorpay Checkout. Try again.';
      setPaymentError(message);
      finish(activity);
    }
  };

  return {
    checkout, retryConfirmation, processing, paymentError, verifiedReceipt,
    awaitingConfirmation: confirmation?.order.order_id ?? null,
    checkoutDisabled: isLoading || !!processing || !!confirmation,
    dismissError: () => setPaymentError(null),
  };
}
