Build a complete, production-grade, competition-ready single-page web application named StayShield AI — an AI-powered rental agreement auditor, security deposit risk analyzer, visual room handover documentation tool, and landlord/PG communication assistant built for students, bachelors, and young professionals renting PGs, hostels, rooms, or flats.

1. BRAND LOGO & HEADER IDENTITY
Render this exact custom Shield + Keyhole inline SVG logo in the sticky top navigation bar, hero section, and printable audit report header, paired with the StayShield wordmark and a subtle AI pill badge:

<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="StayShield AI Logo">
  <defs>
    <linearGradient id="stayshield_shield_bg" x1="4" y1="3" x2="36" y2="37" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#0B0F17"/>
    </linearGradient>
    <linearGradient id="stayshield_gold_mint_rim" x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FBBF24" stop-opacity="0.85"/>
      <stop offset="50%" stop-color="#34D399" stop-opacity="0.65"/>
      <stop offset="100%" stop-color="#0D9488" stop-opacity="0.85"/>
    </linearGradient>
    <linearGradient id="stayshield_keyhole_fill" x1="14" y1="11" x2="26" y2="29" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#6EE7B7"/>
      <stop offset="100%" stop-color="#10B981"/>
    </linearGradient>
  </defs>
  <path d="M20 3.2L7.2 8.6V19.0C7.2 27.2 12.7 34.4 20 36.6C27.3 34.4 32.8 27.2 32.8 19.0V8.6L20 3.2Z" fill="url(#stayshield_shield_bg)" stroke="url(#stayshield_gold_mint_rim)" stroke-width="1.5"/>
  <path d="M20 6.4L10.1 10.6V18.9C10.1 25.5 14.4 31.3 20 33.2C25.6 31.3 29.9 25.5 29.9 18.9V10.6L20 6.4Z" stroke="#FFFFFF" stroke-opacity="0.1" stroke-width="1"/>
  <circle cx="20" cy="16.6" r="3.8" fill="url(#stayshield_keyhole_fill)"/>
  <path d="M18.1 19.5L16.9 26.8C16.8 27.4 17.3 28.0 17.9 28.0H22.1C22.7 28.0 23.2 27.4 23.1 26.8L21.9 19.5H18.1Z" fill="url(#stayshield_keyhole_fill)"/>
  <circle cx="20" cy="16.6" r="1.35" fill="#0B0F17"/>
</svg>

2. EXACT UI AESTHETIC, BACKGROUND & REFERENCE DESIGN SYSTEM
- Ambient Pastel Gradient Canvas: Use a warm, airy ambient background blending soft peach-cream (#FAF2EB) at the top-left into a gentle sage-mint tint (#ECF5EF) toward the bottom-right.
- Card Architecture: All content modules sit inside crisp pure white cards (#FFFFFF) with 22px–24px rounded corners and soft ambient shadows. Include High-Contrast Deep Obsidian/Charcoal Cards (#111315) for key summary/AI modules.
- Structured Detail Rows: For clause findings and room inspection details, render stacked white rounded sub-cards featuring soft tinted circular icon badges, muted micro-labels, bold values, and clean status pills or Edit buttons.
- Typography: Load Plus Jakarta Sans for headings and Inter for UI controls with tabular-nums formatting.

3. CORE & ENHANCED FEATURES
- Hero Workspace + Dark Obsidian AI Assistant Card: Features an interactive prompt box with quick-question chips, active property snapshot, and deposit exposure banner.
- AI Lease & PG Agreement Clause Auditor: Parses agreement text and outputs categorized cards with risk pills, original clauses, plain-English translations, and estimated financial loss.
- Visual AI Room Handover Inspection Module: Styled after modern AI photo-issue inspection cards with top photo evidence stage, multi-photo thumbnail strip, and editable issue details.
- Interactive Security Deposit Exposure Calculator: Controls for stay type, rent, deposit, lock-in, and notice period with live safety score gauge.
- Before You Pay Checklist & Owner Message Builder: Dynamically generated pre-payment verification steps and WhatsApp-ready message templates.
-
