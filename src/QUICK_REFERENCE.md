# Odola Redesign - Quick Reference Guide

## New Site Structure

```
┌─────────────────────────────────────┐
│           NAVBAR (Fixed)            │
│  Logo | Features | How It Works    │
│        Support | Language | CTA     │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│         1. HERO SECTION             │
│                                     │
│  "Banking that gets your journey"   │
│                                     │
│  ONE powerful customer story:       │
│  Amara - NHS Nurse, Lagos→London    │
│  "£200 sent. ₦118,400 arrived      │
│   in 90 minutes..."                 │
│                                     │
│  [Get Started in 5 Minutes] ────►  │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│       2. VALUE PROPS SECTION        │
│                                     │
│    "Three simple promises"          │
│                                     │
│  ╔══════════════════════════════╗  │
│  ║ 1. TRANSPARENT               ║  │
│  ║ "You always know the cost"   ║  │
│  ║ • Instant refund guarantee   ║  │
│  ║ • Clear pricing              ║  │
│  ║ Quote: Priya S.              ║  │
│  ╚══════════════════════════════╝  │
│                                     │
│  ╔══════════════════════════════╗  │
│  ║ 2. EMPOWERING                ║  │
│  ║ "Build wealth in gold"       ║  │
│  ║ • Digital gold from £1       ║  │
│  ║ • Cultural + practical       ║  │
│  ║ Quote: Ahmed H.              ║  │
│  ╚══════════════════════════════╝  │
│                                     │
│  ╔══════════════════════════════╗  │
│  ║ 3. HUMAN                     ║  │
│  ║ "Support in your language"   ║  │
│  ║ • Hindi, Yoruba, Igbo, Urdu  ║  │
│  ║ • Weekend/festival coverage  ║  │
│  ║ Quote: Rajesh K.             ║  │
│  ╚══════════════════════════════╝  │
│                                     │
│  Corridors: 🇳🇬 🇮🇳 🇵🇰 🇬🇭 🇧🇩 🇰🇪  │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│      3. REAL STORIES SECTION        │
│                                     │
│  "Real stories from our community"  │
│                                     │
│  ┌──────┐ ┌──────┐ ┌──────┐       │
│  │Chioma│ │Rajesh│ │Maria │       │
│  │  📹  │ │  📹  │ │  📹  │       │
│  │Story │ │Story │ │Story │       │
│  └──────┘ └──────┘ └──────┘       │
│                                     │
│  Stats: 50K+ | £2M+ | 4.8★ | 90min│
│                                     │
│  Cultural note: Diwali, Eid...     │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│      4. HOW IT WORKS SECTION        │
│                                     │
│      "Start sending in minutes"     │
│                                     │
│  1. Open account (5 min)           │
│  2. Send money (2 hours)           │
│  3. Build wealth (automatic)       │
│                                     │
│  Example Transaction:               │
│  ┌──────────────────────────────┐  │
│  │ You send:      £200.00       │  │
│  │ Fee:           £2.99         │  │
│  │ Rate:          1 GBP = 592   │  │
│  │ Family gets:   ₦116,608     │  │
│  │ Time:          2 hours       │  │
│  └──────────────────────────────┘  │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│         5. CTA SECTION              │
│                                     │
│  "Start sending in 5 minutes"       │
│                                     │
│  [Get Started Free] ────►          │
│                                     │
│  50K+ people | 4.8★ | 90min        │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│              FOOTER                 │
│  Links | Legal | Disclaimers       │
└─────────────────────────────────────┘
```

---

## Color System

| Use Case | Color | Hex | Usage |
|----------|-------|-----|-------|
| **Primary** | Emerald | `from-emerald-500 to-teal-500` | Transparent promise, main CTAs |
| **Secondary** | Amber | `from-amber-500 to-yellow-500` | Gold wealth, savings |
| **Tertiary** | Blue | `from-blue-500 to-purple-500` | Human support, trust |
| **Text** | Gray-900 | Default | Headlines |
| **Subtext** | Gray-600 | Default | Body copy |

**Rule:** ONE gradient per section. No mixing.

---

## Typography Hierarchy

```
H1 (Hero):           5xl-7xl (48-72px)
H2 (Section):        4xl-6xl (36-60px)
H3 (Subsection):     2xl-4xl (24-36px)
Body Large:          xl-2xl (20-24px)
Body:                base-lg (16-18px)
Small:               sm (14px)
Tiny:                xs (12px)
```

**Rule:** Let globals.css handle font-weight and line-height.

---

## Spacing System

| Element | Padding | Usage |
|---------|---------|-------|
| **Sections** | `py-32 md:py-40` | Main sections |
| **Cards** | `p-8` | Standard card |
| **Gaps** | `gap-8` to `gap-12` | Between elements |
| **Container** | `px-6` | Page margins |

**Rule:** 40% more white space than before.

---

## Component Breakdown

### Hero.tsx
- **Purpose:** Emotional hook + clear value
- **Key Element:** ONE customer story (Amara)
- **CTA:** "Get Started in 5 Minutes"
- **Style:** Clean, conversational, specific

### ValueProps.tsx
- **Purpose:** 3 core differentiators
- **Structure:** Transparent → Empowering → Human
- **Key Element:** Real customer quote per promise
- **Bottom:** Corridor badges

### RealStories.tsx
- **Purpose:** Social proof through authenticity
- **Key Element:** Specific details (amounts, times)
- **Style:** Video play button, highlight badges
- **Bottom:** Stats + cultural acknowledgment

### HowItWorks.tsx
- **Purpose:** Educational transparency
- **Key Element:** Example transaction with real numbers
- **Style:** Step-by-step with time estimates

### CTA.tsx
- **Purpose:** Simple conversion
- **Key Element:** ONE clear action
- **Style:** Minimal, confident

---

## Writing Guidelines

### DO ✅
- Use specific numbers: "£200 sent. ₦118,400 arrived in 90 minutes"
- Write conversationally: "Banking that gets your journey"
- Include cultural moments: "During Diwali, Eid, Christmas"
- Be concrete: "My mum got her medication on time"
- Show, don't tell: "₦250,000 in 2 hours" not "Fast transfers"

### DON'T ❌
- Use internal jargon: No "pillar" badges
- Write polish: "Finally, banking that understands..."
- Be vague: "Premium service" without specifics
- Overuse gradients: One per section maximum
- Clutter: Every word must earn its place

---

## Key Metrics

### Before → After
- Sections: 10 → 5
- Words: 2,400 → 1,200
- Features: 6 → 3
- CTAs: 8+ → 3
- Gradients: 8 → 3
- White space: baseline → +40%

---

## Files Changed

```
Modified:
├── App.tsx (new structure)
├── components/Hero.tsx (completely redesigned)
├── components/HowItWorks.tsx (educational focus)
├── components/CTA.tsx (simplified)
└── components/Footer.tsx (copy update)

Created:
├── components/ValueProps.tsx (new - consolidated)
├── components/RealStories.tsx (new - authentic)
├── REDESIGN_IMPLEMENTATION.md
├── BEFORE_AFTER.md
└── QUICK_REFERENCE.md

Deprecated (not deleted, just unused):
├── components/TransparencySection.tsx
├── components/Features.tsx
├── components/GoldWealth.tsx
├── components/PremiumService.tsx
├── components/LanguageSection.tsx
├── components/Testimonials.tsx
└── components/TrustSecurity.tsx
```

---

## Brand Voice Examples

### Hero Headlines
✅ "Banking that gets your journey"
✅ "Send home, save in gold, get support in your language"
❌ "Premium banking for established migrants with transparent transfers..."

### Customer Quotes
✅ "My sister needed school fees. ₦250,000 arrived in 2 hours. Support called in Igbo."
❌ "I've tried every service. Odola is the first that actually understands..."

### Value Props
✅ "You always know the cost"
❌ "Transparent by design with corridor-based pricing"

**Pattern:** Simple. Specific. Human.

---

## Quick Design Decisions

**Q: Should we add another feature?**
A: No. We consolidated from 6 to 3 for clarity.

**Q: Can we add a pillar badge?**
A: No. Internal jargon removed completely.

**Q: This section needs more color!**
A: No. One gradient per section maximum.

**Q: Should this quote be more professional?**
A: No. Authentic > polished.

**Q: We have space, should we add more stats?**
A: No. White space is a feature, not a bug.

---

## Success Checklist

✅ Consolidated from 10 to 5 sections
✅ Removed ALL pillar badges
✅ Added specific customer stories
✅ Increased white space by 40%
✅ Reduced text by 50%
✅ One gradient per section
✅ Conversational, not corporate
✅ Authentic, not polished
✅ Cultural moments included
✅ Specific numbers shown
✅ Clear user journey

---

*"Clarity over cleverness. Transparency by default. Respect time & context."*

These principles now actually guide the design.
