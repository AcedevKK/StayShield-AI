# Project memory

## Product intent & audience

- **StayShield AI**: single-page web app helping Indian students/tenants audit PG/rental agreements and document room condition before moving in, to protect their security deposit.
- Core flows: lease clause auditing (plain-language + risk flags), photo-based room handover evidence, deposit risk/safety-score calculator, pre-payment checklist, owner/warden message generator (with WhatsApp share), and a printable Pre-Move-In Audit & Handover Certificate.
- Demo-ready: pre-loaded realistic sample data (e.g., Sunshine Student PG • Room 3B, ₹20,000 deposit), Indian rental presets, and a footer "Reset to Demo Data" for live presentations.

## Brand personality & voice

- Trustworthy, protective, and plain-spoken; translates legal jargon into wallet-impact language for students.
- Respectful but firm tone options for owner messaging (Polite, WhatsApp Proof, Firm Negotiation).
- Product voice uses concrete ₹ amounts, confidence labels, and actionable guidance.

## Visual design & UX direction

- Soft pastel system: white rounded sub-cards (16px), tinted circular icon badges, muted micro-labels + bold primary values, status pills — mint (#DCFCE7/#15803D) for high confidence/safe, coral (#FEECEC/#B91C1C) for high risk, amber (#FEF3C7/#B45309) for moderate.
- Dark obsidian (#111315) accent cards: AI assistant panel, deposit exposure banner, primary export CTA.
- Typography: Plus Jakarta Sans (500–800) headings; Inter (400–600) UI; `font-variant-numeric: tabular-nums` for ₹ amounts, scores, countdowns.
- Sticky frosted navbar (rgba(255,255,255,0.82), blur 14px) with logo, section links, and two pill CTAs (light + dark).
- Quick-action bento cards: tinted icon badge top-left, ↗ arrow top-right, bold title, 2-line subtitle.
- Room inspection module: 20px-radius photo stage with AI scan badge, thumbnail strip (max 5/area, local file uploads via object URLs), stacked issue-detail cards with inline Edit pills (dropdowns for category/location).
- Responsive across desktop/tablet/mobile; smooth transitions; no dead-ends or broken buttons.
- Print styles for the certificate modal (window.print()).

## Decisions, constraints & rationale

- Built as a single-page dashboard in Vite + React; all state persisted in localStorage (edits, checklist, clauses, photo previews) with demo-reset escape hatch.
- Clause analysis is keyword/rule-based parsing of pasted text with 3 canned Indian presets — no backend; AI assistant replies are pre-tailored guidance from the client.
- Message generator auto-merges flagged clauses + documented issues (with photo counts); WhatsApp share via `https://wa.me/?text=`; copy uses one-click confirmation badge.
- Safety score (0–100) derived from rent/deposit/lock-in/notice inputs plus hidden-deduction toggles; includes deduction sensitivity slider.
- Passed build, type check, and lint; fixed quick-question input race and "Add to owner message" scroll-to-builder interaction.

## Open questions & assumptions

- Clause risk detection is heuristic (no real LLM); accuracy on arbitrary agreements is untested beyond presets.
- Photo persistence relies on object URLs/localStorage — long-term image storage limits assumed acceptable for demo scope.
- Whether multi-property support (beyond the single selector pill) is needed remains undefined.
- Localization (Hindi/regional languages) not addressed.