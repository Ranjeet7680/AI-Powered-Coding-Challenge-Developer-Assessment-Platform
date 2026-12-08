"""
Vector PDF Certificate Generator using ReportLab.
Produces high-resolution landscape A4 verified developer credentials with
security hashes, deterministic verification QR matrix, skill badges, and signatory seal.
"""
import datetime
import hashlib
import io
import os
from typing import Any, Dict, List

from reportlab.graphics.barcode import qr
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph


CATEGORY_SKILLS_MAP: Dict[str, List[str]] = {
    "Data Structures & Algorithms": [
        "Dynamic Programming",
        "Graph Traversal",
        "Hash Maps & Trees",
        "Asymptotic Complexity",
        "Sliding Window",
    ],
    "Enterprise Software Engineering": [
        "Concurrent Systems",
        "API Architecture",
        "Memory Efficiency",
        "Distributed Patterns",
        "Clean TypeScript & Python",
    ],
    "Applied AI Engineering": [
        "ML Foundations",
        "Vector Search & RAG",
        "Gradient Optimization",
        "AI Code Auditing",
        "Evaluation Harnesses",
    ],
    "Data Science & Big Data Analytics": [
        "NumPy Vectorization",
        "Pandas DataFrames",
        "CSV & JSON ETL",
        "Data Merging & Joins",
        "Matplotlib Visualization",
    ],
    "Entrepreneurial & Business Analytics": [
        "Pricing Elasticity & Profit Opt",
        "Bayes & Chi-Square Inference",
        "Multiple Regression & VIF",
        "Data Envelopment Analysis (DEA)",
        "Conjoint Market Simulation",
    ],
    "Agentic AI & MCP Systems": [
        "Agent Architectures & Q-Learning",
        "LangGraph Stateful Workflows",
        "CrewAI & Agno Multi-Agent RAG",
        "Model Context Protocol (MCP)",
        "OpenAI Agents SDK & Cloud Tools",
    ],
    "Large Language Models & Transformers": [
        "BPE Tokenization & Embeddings",
        "Causal & Multi-Head Attention",
        "GPT-2 Transformer Architecture",
        "Pre-Training Loop & Decoding",
        "Classification & Alpaca Fine-Tuning",
    ],
    "Managerial Economics & Market Strategy": [
        "Opportunity Cost & Marginal Analysis",
        "Cost Minimization & Supply",
        "Consumer Utility & Elasticity",
        "Monopoly, Oligopoly & Game Theory",
        "Risk, Asymmetric Info & Platforms",
    ],
    "R Statistical Computing & Data Visualization": [
        "R Syntax & Vectorization",
        "Control Flow & Custom Functions",
        "Data Frames, Matrices & Factors",
        "CSV, Excel, MySQL & dplyr ETL",
        "Base R Statistical Visualization",
    ],
    "Java Engineering & Data Structures": [
        "Java OOPs, Collections & Complexity",
        "Recursion & Backtracking (N-Queens)",
        "Divide-and-Conquer Sorting",
        "Linked Lists, Stacks & Queues",
        "Trees, BST, HashMap, Tries & Graphs",
    ],
    "Enterprise Technical Assessment": [
        "Timed Problem Solving",
        "Edge-Case Resilience",
        "Optimal Space-Time",
        "Automated Unit Verification",
        "Production Debugging",
    ],
}


def compute_credential_hash(
    credential_id: str,
    recipient_name: str,
    title: str,
    issue_date_iso: str,
) -> str:
    payload = f"{credential_id}|{recipient_name}|{title}|{issue_date_iso}|CodingTaskFactory"
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()


def default_certificate_metadata(
    title: str,
    category: str,
    score_percent: int = 98,
    challenges_completed: int = 12,
    completion_hours: int = 24,
) -> Dict[str, Any]:
    skills = CATEGORY_SKILLS_MAP.get(category)
    if not skills:
        lowered = (title + " " + category).lower()
        if "business" in lowered or "entrepreneur" in lowered or "conjoint" in lowered:
            skills = CATEGORY_SKILLS_MAP["Entrepreneurial & Business Analytics"]
        elif "agentic" in lowered or "mcp" in lowered or "langgraph" in lowered:
            skills = CATEGORY_SKILLS_MAP["Agentic AI & MCP Systems"]
        elif "llm" in lowered or "gpt" in lowered or "transformer" in lowered:
            skills = CATEGORY_SKILLS_MAP["Large Language Models & Transformers"]
        elif "managerial economics" in lowered or "economics" in lowered or "oligopoly" in lowered:
            skills = CATEGORY_SKILLS_MAP["Managerial Economics & Market Strategy"]
        elif "r statistical" in lowered or "r programming" in lowered or "dplyr" in lowered:
            skills = CATEGORY_SKILLS_MAP["R Statistical Computing & Data Visualization"]
        elif "java" in lowered or "dsa" in lowered or "placement" in lowered:
            skills = CATEGORY_SKILLS_MAP["Java Engineering & Data Structures"]
        elif "data science" in lowered or "big data" in lowered or "pandas" in lowered:
            skills = CATEGORY_SKILLS_MAP["Data Science & Big Data Analytics"]
        elif "ai" in lowered or "ml" in lowered or "machine" in lowered:
            skills = CATEGORY_SKILLS_MAP["Applied AI Engineering"]
        elif "system" in lowered or "full" in lowered or "architecture" in lowered:
            skills = CATEGORY_SKILLS_MAP["Enterprise Software Engineering"]
        else:
            skills = CATEGORY_SKILLS_MAP["Data Structures & Algorithms"]

    summary = (
        f"Awarded for demonstrating verified proficiency in {category}, achieving a "
        f"{score_percent}% standing across {challenges_completed}+ automated test-suite "
        f"challenges and {completion_hours} hours of intensive coding labs."
    )
    return {
        "issuer_name": "Coding Task Factory Academy",
        "signatory_name": "Dr. Aris Thorne",
        "signatory_title": "Chief Curriculum Architect",
        "score_percent": score_percent,
        "skills_verified": skills,
        "challenges_completed": challenges_completed,
        "completion_hours": completion_hours,
        "summary": summary,
    }


def _draw_qr_matrix(c: canvas.Canvas, x: float, y: float, size: float, verify_payload: str) -> None:
    """Draw a spec-compliant ISO/IEC 18004 verification QR code with quiet zone."""
    widget = qr.QrCodeWidget(verify_payload, barLevel="M", barBorder=0)
    widget.qr.make()
    modules = widget.qr.modules or []
    n = len(modules)
    if n == 0:
        return

    quiet = 3
    total = n + quiet * 2
    cell = size / total

    c.saveState()
    c.setFillColor(colors.HexColor("#FFFFFF"))
    c.setStrokeColor(colors.HexColor("#475569"))
    c.setLineWidth(0.8)
    c.roundRect(x, y, size, size, 4, stroke=1, fill=1)

    c.setFillColor(colors.HexColor("#000000"))
    for r, row in enumerate(modules):
        for col, filled in enumerate(row):
            if filled:
                cx = x + (col + quiet) * cell
                cy = y + size - (r + quiet + 1) * cell
                c.rect(cx, cy, cell + 0.04, cell + 0.04, stroke=0, fill=1)
    c.restoreState()


def _draw_seal(c: canvas.Canvas, cx: float, cy: float, radius: float) -> None:
    """Draw a high-precision embossed vector verification seal."""
    import math

    c.saveState()
    # Subtle notched outer brass rosette
    c.setFillColor(colors.HexColor("#18191D"))
    c.setStrokeColor(colors.HexColor("#D4AF37"))
    c.setLineWidth(1.5)
    c.circle(cx, cy, radius, stroke=1, fill=1)

    c.setStrokeColor(colors.HexColor("#E5A00D"))
    c.setLineWidth(0.65)
    for deg in range(0, 360, 15):
        rad = math.radians(deg)
        r_in = radius - 3.0
        r_out = radius - 0.8
        c.line(cx + r_in * math.cos(rad), cy + r_in * math.sin(rad), cx + r_out * math.cos(rad), cy + r_out * math.sin(rad))

    c.setStrokeColor(colors.HexColor("#D4AF37"))
    c.setLineWidth(0.8)
    c.circle(cx, cy, radius - 4.2, stroke=1, fill=0)

    c.setDash(1.5, 1.8)
    c.setStrokeColor(colors.HexColor("#FDE68A"))
    c.setLineWidth(0.55)
    c.circle(cx, cy, radius - 6.8, stroke=1, fill=0)
    c.setDash()

    c.setFillColor(colors.HexColor("#FDE68A"))
    c.setFont("Helvetica-Bold", 5.8)
    c.drawCentredString(cx, cy + 5.8, "VERIFIED")
    c.setFillColor(colors.HexColor("#FFFFFF"))
    c.setFont("Helvetica-Bold", 8.6)
    c.drawCentredString(cx, cy - 3.2, "CTF")
    c.setFillColor(colors.HexColor("#D4AF37"))
    c.setFont("Helvetica-Bold", 5.0)
    c.drawCentredString(cx, cy - 11.2, "EXCELLENCE")
    c.restoreState()


def _draw_corner_brackets(
    c: canvas.Canvas,
    x0: float,
    y0: float,
    x1: float,
    y1: float,
    arm: float = 16.0,
) -> None:
    """Draw four architectural L-shaped corner accents + diamond studs inside frame."""
    c.saveState()
    c.setStrokeColor(colors.HexColor("#E5A00D"))
    c.setFillColor(colors.HexColor("#D4AF37"))
    c.setLineWidth(1.3)

    corners = [
        (x0, y0, 1, 1),
        (x1, y0, -1, 1),
        (x0, y1, 1, -1),
        (x1, y1, -1, -1),
    ]
    for cx, cy, dx, dy in corners:
        c.line(cx, cy, cx + dx * arm, cy)
        c.line(cx, cy, cx, cy + dy * arm)
        # Small corner stud
        c.circle(cx + dx * 4.0, cy + dy * 4.0, 1.3, stroke=0, fill=1)
    c.restoreState()


def generate_certificate_pdf(cert: Dict[str, Any]) -> bytes:
    """Render a vector landscape A4 certificate PDF and return raw bytes."""
    buf = io.BytesIO()
    width, height = landscape(A4)  # 841.89 x 595.28 pt
    c = canvas.Canvas(buf, pagesize=(width, height))

    recipient = str(cert.get("recipient_name") or "Developer")
    title = str(cert.get("title") or "Mastery of Algorithmic Problem Solving")
    credential_id = str(cert.get("credential_id") or "CTF-00000000")
    category = str(cert.get("category") or "Computer Science & Engineering")
    grade = str(cert.get("grade") or "Distinction")
    issuer = str(cert.get("issuer_name") or "Coding Task Factory Academy")
    signatory = str(cert.get("signatory_name") or "Dr. Aris Thorne")
    signatory_title = str(cert.get("signatory_title") or "Chief Curriculum Architect")
    score_percent = int(cert.get("score_percent") or 98)
    challenges_completed = int(cert.get("challenges_completed") or 12)
    completion_hours = int(cert.get("completion_hours") or 24)
    skills = list(cert.get("skills_verified") or [])[:5]
    if not skills:
        skills = default_certificate_metadata(title, category, score_percent)["skills_verified"]

    summary = str(
        cert.get("summary")
        or default_certificate_metadata(
            title, category, score_percent, challenges_completed, completion_hours
        )["summary"]
    )

    raw_date = cert.get("issue_date")
    if isinstance(raw_date, datetime.datetime):
        issue_dt = raw_date
    elif isinstance(raw_date, str) and raw_date:
        try:
            issue_dt = datetime.datetime.fromisoformat(raw_date.replace("Z", "+00:00"))
        except ValueError:
            issue_dt = datetime.datetime.utcnow()
    else:
        issue_dt = datetime.datetime.utcnow()
    issue_str = issue_dt.strftime("%B %d, %Y")
    issue_iso = issue_dt.strftime("%Y-%m-%d")

    cred_hash = str(
        cert.get("credential_hash")
        or compute_credential_hash(credential_id, recipient, title, issue_iso)
    )

    c.setTitle(f"{title} - {recipient}")
    c.setAuthor(issuer)
    c.setSubject(f"Verified Credential {credential_id}")
    c.setCreator("Coding Task Factory Credential Engine")

    # Full-bleed obsidian backdrop (prevents white scanner/print border gaps)
    c.setFillColor(colors.HexColor("#0B0C0E"))
    c.rect(0, 0, width, height, stroke=0, fill=1)

    # Main elevated graphite plate
    margin = 22.0
    plate_x = margin
    plate_y = margin
    plate_w = width - 2 * margin
    plate_h = height - 2 * margin
    c.setFillColor(colors.HexColor("#131417"))
    c.setStrokeColor(colors.HexColor("#27272A"))
    c.setLineWidth(1.0)
    c.roundRect(plate_x, plate_y, plate_w, plate_h, 10, stroke=1, fill=1)

    # Subtle diagonal security guilloche clipped strictly INSIDE the inner plate
    c.saveState()
    clip = c.beginPath()
    clip.roundRect(plate_x + 14, plate_y + 14, plate_w - 28, plate_h - 28, 6)
    c.clipPath(clip, stroke=0, fill=0)
    c.setStrokeColor(colors.HexColor("#1A1B20"))
    c.setLineWidth(0.55)
    for offset in range(-500, 1300, 26):
        c.line(offset, plate_y, offset + plate_h * 0.65, plate_y + plate_h)
    c.restoreState()

    # Crisp double Brass-Gold frame + ornamental corner brackets
    c.setStrokeColor(colors.HexColor("#D4AF37"))
    c.setLineWidth(1.4)
    c.roundRect(plate_x + 8, plate_y + 8, plate_w - 16, plate_h - 16, 8, stroke=1, fill=0)

    c.setStrokeColor(colors.HexColor("#785E1E"))
    c.setLineWidth(0.6)
    c.roundRect(plate_x + 14, plate_y + 14, plate_w - 28, plate_h - 28, 6, stroke=1, fill=0)

    _draw_corner_brackets(
        c,
        plate_x + 20,
        plate_y + 20,
        plate_x + plate_w - 20,
        plate_y + plate_h - 20,
        arm=15.0,
    )

    # Header bar
    header_y = height - 76
    c.setFillColor(colors.HexColor("#1B1C21"))
    c.setStrokeColor(colors.HexColor("#D4AF37"))
    c.setLineWidth(1.0)
    c.roundRect(margin + 32, header_y - 4, 34, 34, 7, stroke=1, fill=1)
    c.setFillColor(colors.HexColor("#E5A00D"))
    c.setFont("Courier-Bold", 12.5)
    c.drawCentredString(margin + 49, header_y + 8, "</>")

    c.setFillColor(colors.HexColor("#F4F4F5"))
    c.setFont("Helvetica-Bold", 11.8)
    c.drawString(margin + 76, header_y + 16, issuer.upper())
    c.setFillColor(colors.HexColor("#A1A1AA"))
    c.setFont("Helvetica", 8.5)
    c.drawString(margin + 76, header_y + 3, f"Verified Technical Credential Registry  |  Track: {category}")

    # Top-right verified badge pill
    pill_w = 162
    pill_h = 22
    pill_x = width - margin - 32 - pill_w
    pill_y = header_y + 4
    c.setFillColor(colors.HexColor("#10251C"))
    c.setStrokeColor(colors.HexColor("#4CC38A"))
    c.setLineWidth(0.85)
    c.roundRect(pill_x, pill_y, pill_w, pill_h, 11, stroke=1, fill=1)
    c.setFillColor(colors.HexColor("#4CC38A"))
    c.setFont("Helvetica-Bold", 7.8)
    c.drawCentredString(pill_x + pill_w / 2, pill_y + 7.5, "VERIFIED AUTHENTIC CREDENTIAL")

    # Fine top rule below header
    c.setStrokeColor(colors.HexColor("#27272A"))
    c.setLineWidth(0.75)
    c.line(margin + 32, height - 92, width - margin - 32, height - 92)

    # Center Hero: Title, Recipient, Program, Summary (balanced vertical spacing)
    c.setFillColor(colors.HexColor("#E5A00D"))
    c.setFont("Helvetica-Bold", 10.5)
    c.drawCentredString(width / 2, height - 118, "CERTIFICATE OF ENGINEERING EXCELLENCE")

    c.setFillColor(colors.HexColor("#A1A1AA"))
    c.setFont("Helvetica", 9.8)
    c.drawCentredString(width / 2, height - 139, "This official credential certifies that")

    c.setFillColor(colors.HexColor("#FFFFFF"))
    c.setFont("Times-Bold", 34)
    c.drawCentredString(width / 2, height - 178, recipient)

    # Gold accent underline rule + center diamond beneath recipient name
    c.setStrokeColor(colors.HexColor("#D4AF37"))
    c.setLineWidth(1.0)
    c.line(width / 2 - 175, height - 189, width / 2 + 175, height - 189)
    c.saveState()
    c.translate(width / 2, height - 189)
    c.rotate(45)
    c.setFillColor(colors.HexColor("#E5A00D"))
    c.rect(-2.3, -2.3, 4.6, 4.6, stroke=0, fill=1)
    c.restoreState()

    c.setFillColor(colors.HexColor("#A1A1AA"))
    c.setFont("Helvetica", 9.8)
    c.drawCentredString(width / 2, height - 210, "has successfully met all evaluation criteria for")

    # Program title wrapped safely via Paragraph
    title_style = ParagraphStyle(
        "CertTitle",
        fontName="Helvetica-Bold",
        fontSize=19,
        leading=23,
        alignment=TA_CENTER,
        textColor=colors.HexColor("#F5E6C4"),
    )
    title_para = Paragraph(title, title_style)
    _, title_h = title_para.wrap(plate_w - 130, 60)
    title_y = height - 220 - title_h
    title_para.drawOn(c, margin + 65, title_y)

    summary_style = ParagraphStyle(
        "CertSummary",
        fontName="Helvetica",
        fontSize=9.8,
        leading=14,
        alignment=TA_CENTER,
        textColor=colors.HexColor("#D4D4D8"),
    )
    summary_para = Paragraph(summary, summary_style)
    _, sum_h = summary_para.wrap(plate_w - 160, 65)
    summary_y = title_y - 10 - sum_h
    summary_para.drawOn(c, margin + 80, summary_y)

    # Symmetric 4-Column Metric Boxes placed cleanly below summary
    box_h = 54
    box_y = max(194.0, summary_y - 22.0 - box_h)
    gap = 12
    total_row_w = plate_w - 112
    box_w = (total_row_w - 3 * gap) / 4
    start_x = margin + 56
    metrics = [
        ("STANDING / GRADE", grade),
        ("EVALUATION SCORE", f"{score_percent}%"),
        ("CHALLENGES SOLVED", f"{challenges_completed}+ Verified"),
        ("PRACTICAL LAB TIME", f"{completion_hours} Hours"),
    ]
    for idx, (label, val) in enumerate(metrics):
        bx = start_x + idx * (box_w + gap)
        c.setFillColor(colors.HexColor("#191A1E"))
        c.setStrokeColor(colors.HexColor("#2E2F36"))
        c.setLineWidth(0.9)
        c.roundRect(bx, box_y, box_w, box_h, 6, stroke=1, fill=1)
        c.setFillColor(colors.HexColor("#E5A00D"))
        c.setFont("Helvetica-Bold", 7.0)
        c.drawCentredString(bx + box_w / 2, box_y + 36, label)
        c.setFillColor(colors.HexColor("#FAFAFA"))
        c.setFont("Helvetica-Bold", 11.2)
        trimmed = val if len(val) <= 22 else val[:20] + "..."
        c.drawCentredString(bx + box_w / 2, box_y + 15.5, trimmed)

    # Verified Skill Pills
    pills_y = box_y - 40.0
    c.setFillColor(colors.HexColor("#A1A1AA"))
    c.setFont("Helvetica-Bold", 7.3)
    c.drawCentredString(width / 2, pills_y + 22, "VERIFIED COMPETENCIES & DOMAIN SKILLS")

    pill_widths = [max(92.0, len(sk) * 5.4 + 22.0) for sk in skills]
    total_pills_w = sum(pill_widths) + max(0, len(skills) - 1) * 8
    cur_x = (width - total_pills_w) / 2
    for sk, pw in zip(skills, pill_widths):
        c.setFillColor(colors.HexColor("#191A1E"))
        c.setStrokeColor(colors.HexColor("#3F3F46"))
        c.setLineWidth(0.75)
        c.roundRect(cur_x, pills_y - 3, pw, 18.5, 9, stroke=1, fill=1)
        c.setFillColor(colors.HexColor("#E4E4E7"))
        c.setFont("Helvetica", 8.0)
        c.drawCentredString(cur_x + pw / 2, pills_y + 3.2, sk)
        cur_x += pw + 8

    # Divider line above footer
    c.setStrokeColor(colors.HexColor("#2E2F36"))
    c.setLineWidth(0.8)
    c.line(margin + 36, 134, width - margin - 36, 134)

    # Resolve canonical public verification URL
    public_base = (
        os.getenv("PUBLIC_APP_URL")
        or os.getenv("VERCEL_PROJECT_PRODUCTION_URL")
        or "https://coding-task-factory.vercel.app"
    ).strip()
    if not public_base.startswith("http"):
        public_base = f"https://{public_base}"
    verify_url = f"{public_base.rstrip('/')}/verify/{credential_id}"

    # Left Footer: Metadata & SHA-256 hash + Clickable URL
    left_x = margin + 40
    c.setFillColor(colors.HexColor("#A1A1AA"))
    c.setFont("Helvetica-Bold", 7.0)
    c.drawString(left_x, 114, "ISSUE DATE")
    c.drawString(left_x + 118, 114, "CREDENTIAL ID")
    c.setFillColor(colors.HexColor("#FAFAFA"))
    c.setFont("Helvetica-Bold", 9.6)
    c.drawString(left_x, 100, issue_str)
    c.setFont("Courier-Bold", 9.6)
    c.drawString(left_x + 118, 100, credential_id)

    c.setFillColor(colors.HexColor("#A1A1AA"))
    c.setFont("Helvetica-Bold", 7.0)
    c.drawString(left_x, 80, "SHA-256 VERIFICATION FINGERPRINT")
    c.setFillColor(colors.HexColor("#4CC38A"))
    c.setFont("Courier-Bold", 7.8)
    c.drawString(left_x, 68, f"0x{cred_hash[:40]}...")

    c.setFillColor(colors.HexColor("#A1A1AA"))
    c.setFont("Helvetica", 7.2)
    verify_label = f"Verify: {verify_url}"
    c.drawString(left_x, 51, verify_label)
    c.linkURL(verify_url, (left_x, 47, left_x + 250, 60), relative=0)

    # Center Footer: Real Scannable Verification QR Code
    qr_size = 70
    qr_x = width / 2 - qr_size / 2
    qr_y = 52
    _draw_qr_matrix(c, qr_x, qr_y, qr_size, verify_url)
    c.linkURL(verify_url, (qr_x, qr_y, qr_x + qr_size, qr_y + qr_size), relative=0)
    c.setFillColor(colors.HexColor("#A1A1AA"))
    c.setFont("Helvetica-Bold", 6.2)
    c.drawCentredString(width / 2, 43, "SCAN TO VERIFY")

    # Right Footer: Signature & Seal
    seal_cx = width - margin - 66
    seal_cy = 84
    _draw_seal(c, seal_cx, seal_cy, 25)

    sig_x = seal_cx - 184
    sig_base_y = 82.0
    sig_scale = 0.62

    def sx(px: float) -> float:
        return sig_x + px * sig_scale

    def sy(py: float) -> float:
        return sig_base_y + (48.0 - py) * sig_scale

    c.saveState()
    c.setStrokeColor(colors.HexColor("#F3F4F6"))
    c.setLineCap(1)
    c.setLineJoin(1)

    # Capital A stroke
    c.setLineWidth(1.45)
    p = c.beginPath()
    p.moveTo(sx(16), sy(40))
    p.curveTo(sx(24), sy(20), sx(32), sy(9), sx(39), sy(8))
    p.curveTo(sx(41), sy(8), sx(39), sy(24), sx(41), sy(39))
    c.drawPath(p, stroke=1, fill=0)

    # Crossbar into 'ris' + i-dot
    c.setLineWidth(1.15)
    p = c.beginPath()
    p.moveTo(sx(20), sy(29))
    p.curveTo(sx(34), sy(25), sx(48), sy(25), sx(53), sy(26))
    p.curveTo(sx(55), sy(26), sx(56), sy(31), sx(58), sy(29))
    p.curveTo(sx(60), sy(27), sx(63), sy(26), sx(65), sy(31))
    p.curveTo(sx(66), sy(34), sx(69), sy(27), sx(72), sy(28))
    p.curveTo(sx(75), sy(29), sx(77), sy(35), sx(81), sy(31))
    c.drawPath(p, stroke=1, fill=0)
    c.setFillColor(colors.HexColor("#F3F4F6"))
    c.circle(sx(67), sy(20), 1.0, stroke=0, fill=1)

    # Capital T stem + cursive 'horne'
    p = c.beginPath()
    p.moveTo(sx(108), sy(13))
    p.curveTo(sx(103), sy(24), sx(98), sy(34), sx(96), sy(42))
    p.curveTo(sx(95), sy(45), sx(99), sy(38), sx(108), sy(24))
    p.curveTo(sx(114), sy(14), sx(120), sy(11), sx(121), sy(15))
    p.curveTo(sx(122), sy(20), sx(114), sy(34), sx(116), sy(36))
    p.curveTo(sx(118), sy(37), sx(124), sy(28), sx(128), sy(31))
    p.curveTo(sx(131), sy(33), sx(127), sy(38), sx(130), sy(37))
    p.curveTo(sx(134), sy(36), sx(136), sy(28), sx(140), sy(31))
    p.curveTo(sx(142), sy(33), sx(141), sy(37), sx(145), sy(34))
    p.curveTo(sx(149), sy(31), sx(152), sy(29), sx(154), sy(34))
    p.curveTo(sx(155), sy(37), sx(159), sy(31), sx(163), sy(32))
    p.curveTo(sx(168), sy(33), sx(165), sy(37), sx(172), sy(35))
    p.curveTo(sx(179), sy(33), sx(188), sy(29), sx(202), sy(27))
    c.drawPath(p, stroke=1, fill=0)

    # Capital T top crossbar sweep
    c.setLineWidth(1.45)
    p = c.beginPath()
    p.moveTo(sx(92), sy(15))
    p.curveTo(sx(106), sy(10), sx(126), sy(9), sx(144), sy(12))
    c.drawPath(p, stroke=1, fill=0)

    # Gold pen-flourish underline swoosh
    c.setStrokeColor(colors.HexColor("#E5A00D"))
    c.setLineWidth(0.85)
    p = c.beginPath()
    p.moveTo(sx(36), sy(46))
    p.curveTo(sx(84), sy(42), sx(138), sy(41), sx(190), sy(43))
    c.drawPath(p, stroke=1, fill=0)
    c.restoreState()

    c.setStrokeColor(colors.HexColor("#52525B"))
    c.setLineWidth(0.75)
    c.line(sig_x, 81, sig_x + 140, 81)

    c.setFillColor(colors.HexColor("#FAFAFA"))
    c.setFont("Helvetica-Bold", 9.6)
    c.drawString(sig_x, 68, signatory)
    c.setFillColor(colors.HexColor("#A1A1AA"))
    c.setFont("Helvetica", 7.4)
    role_line = f"{signatory_title} · {issuer}"
    if len(role_line) > 40:
        role_line = signatory_title
    c.drawString(sig_x, 56, role_line)

    c.showPage()
    c.save()
    return buf.getvalue()
