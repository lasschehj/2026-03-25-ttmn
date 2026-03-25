# Website Rebuild Workflow Skill

**Purpose**: Guide the complete process of analyzing an existing website and rebuilding it as a modern, beautiful visitekaartje.

## When to Use
- Starting a new website rebuild project
- Modernizing an outdated website
- Creating a visitekaartje from scratch
- When you need step-by-step guidance through the full development cycle

---

## The Complete Workflow

```
┌─────────────────────────────────────────────────────────────────┐
│                    WEBSITE REBUILD WORKFLOW                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Phase 1: DISCOVER                                               │
│  ├── 1.1 Capture current website                                │
│  ├── 1.2 Extract content & structure                            │
│  └── 1.3 Identify what works / what doesn't                     │
│                                                                  │
│  Phase 2: PLAN                                                   │
│  ├── 2.1 Define the vision                                      │
│  ├── 2.2 Choose design direction                                │
│  └── 2.3 Create implementation plan                             │
│                                                                  │
│  Phase 3: DESIGN                                                 │
│  ├── 3.1 Select colors & typography                             │
│  ├── 3.2 Define layout structure                                │
│  └── 3.3 Plan responsive breakpoints                            │
│                                                                  │
│  Phase 4: BUILD                                                  │
│  ├── 4.1 Set up content data                                    │
│  ├── 4.2 Implement sections                                     │
│  └── 4.3 Add polish & interactions                              │
│                                                                  │
│  Phase 5: VALIDATE                                               │
│  ├── 5.1 Visual review                                          │
│  ├── 5.2 Responsive testing                                     │
│  ├── 5.3 Security check                                         │
│  └── 5.4 Code quality review                                    │
│                                                                  │
│  Phase 6: SHIP                                                   │
│  ├── 6.1 Final build                                            │
│  ├── 6.2 Deploy                                                 │
│  └── 6.3 Verify live site                                       │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Phase 1: DISCOVER

### 1.1 Capture Current Website

**If you have a live URL:**
```
Ask the user for the website URL, then:
1. Use browser tools to capture screenshot
2. View the page source/structure
3. Note all visible content sections
```

**If working from files:**
```
1. Read all files in src/app/
2. Identify current content
3. Note current styling approach
```

**Capture Template:**
```markdown
## Current Website Analysis

**URL/Location**: [url or local path]
**Last Updated**: [date if known]
**Technology**: [framework, styling]

### Content Inventory
| Section | Content | Keep? |
|---------|---------|-------|
| Header | [logo, nav] | Y/N |
| Hero | [headline, tagline] | Y/N |
| About | [description] | Y/N |
| Services | [list] | Y/N |
| Contact | [email, phone] | Y/N |
| Footer | [copyright, links] | Y/N |

### Visual Observations
- Colors: [current palette]
- Typography: [fonts used]
- Layout: [description]
- Imagery: [photos, icons]
```

### 1.2 Extract Content

Pull out the actual text content that will be reused:

```typescript
// Create: src/content/site-data.ts
export const siteData = {
  // Identity
  name: "",           // Company/person name
  tagline: "",        // One-liner description
  description: "",    // Longer about text
  
  // Contact
  email: "",
  phone: "",
  address: "",
  
  // Social (optional)
  linkedin: "",
  twitter: "",
  
  // Content sections
  services: [],       // If applicable
  testimonials: [],   // If applicable
};
```

### 1.3 Identify What Works / What Doesn't

**Questions to answer:**

| Aspect | Current State | Verdict |
|--------|---------------|---------|
| First impression | [describe] | ✅ Keep / 🔄 Change |
| Message clarity | [is it clear?] | ✅ Keep / 🔄 Change |
| Visual appeal | [modern/dated?] | ✅ Keep / 🔄 Change |
| Mobile experience | [works/broken?] | ✅ Keep / 🔄 Change |
| Load speed | [fast/slow?] | ✅ Keep / 🔄 Change |
| Contact ease | [easy/hard?] | ✅ Keep / 🔄 Change |

---

## Phase 2: PLAN

### 2.1 Define the Vision

Answer these questions with the user:

```markdown
## Vision Statement

**In one sentence, what should visitors think/feel/do?**
> [e.g., "Immediately understand we're a modern accounting firm and want to contact us"]

**Who is the primary visitor?**
> [e.g., "Small business owners looking for bookkeeping help"]

**What's the ONE action they should take?**
> [e.g., "Send an email inquiry"]

**What's the personality/tone?**
> [ ] Professional & serious
> [ ] Friendly & approachable  
> [ ] Creative & bold
> [ ] Minimal & elegant
> [ ] Technical & precise
```

### 2.2 Choose Design Direction

Based on the vision, select a direction:

| Style | Best For | Colors | Typography |
|-------|----------|--------|------------|
| **Corporate** | B2B, finance, law | Blue, Gray | System fonts, clean |
| **Creative** | Design, art, media | Bold colors | Display fonts |
| **Minimal** | Tech, consulting | Black, White | Sans-serif |
| **Warm** | Healthcare, food, coaching | Green, Orange | Rounded fonts |
| **Premium** | Luxury, high-end | Gold, Black | Serif fonts |

### 2.3 Create Implementation Plan

```markdown
## Implementation Plan

### Must Have (MVP)
- [ ] Hero with name + tagline
- [ ] Clear call-to-action
- [ ] Contact information
- [ ] Mobile responsive

### Nice to Have
- [ ] About section
- [ ] Service list
- [ ] Testimonial

### Out of Scope (Keep Simple!)
- [ ] Blog
- [ ] Login
- [ ] Complex animations
```

---

## Phase 3: DESIGN

> **Load skill**: `.github/copilot/skills/ux-design/SKILL.md`

### 3.1 Select Colors & Typography

**Quick Color Selection:**
```css
/* Define your palette */
:root {
  --color-primary: #____;     /* Main brand color */
  --color-text: #111827;       /* Dark gray for text */
  --color-text-muted: #6b7280; /* Medium gray */
  --color-background: #ffffff; /* White */
  --color-surface: #f9fafb;    /* Light gray for sections */
}
```

**Tailwind equivalents:**
```tsx
// Primary action
className="bg-blue-600 hover:bg-blue-700 text-white"

// Text
className="text-gray-900"  // Headings
className="text-gray-600"  // Body
```

### 3.2 Define Layout Structure

**Standard Visitekaartje Layout:**
```
┌──────────────────────────────────────┐
│            HERO SECTION              │
│   ┌────────────────────────────┐     │
│   │      [Logo/Name]           │     │
│   │    "Tagline goes here"     │     │
│   │                            │     │
│   │   [ Contact Us Button ]    │     │
│   └────────────────────────────┘     │
├──────────────────────────────────────┤
│         ABOUT (optional)             │
│   Brief description of who you       │
│   are and what you do.               │
├──────────────────────────────────────┤
│         CONTACT SECTION              │
│   Email: hello@example.com           │
│   Phone: +31 6 1234 5678             │
├──────────────────────────────────────┤
│              FOOTER                  │
│   © 2024 Company Name                │
└──────────────────────────────────────┘
```

### 3.3 Plan Responsive Breakpoints

```tsx
// Mobile-first approach
className="
  px-4 py-16           // Mobile
  md:px-8 md:py-24     // Tablet (768px+)
  lg:px-16             // Desktop (1024px+)
"
```

---

## Phase 4: BUILD

> **Load skills**: 
> - `.github/copilot/skills/implementation/SKILL.md`
> - `.github/copilot/skills/nextjs-expert/SKILL.md`

### 4.1 Set Up Content Data

```typescript
// src/content/site-data.ts
export const siteData = {
  name: "Company Name",
  tagline: "We make great things happen",
  description: "A brief paragraph about who you are and what you do. Keep it concise and engaging.",
  
  contact: {
    email: "hello@example.com",
    phone: "+31 6 1234 5678",
  },
  
  cta: {
    text: "Get in Touch",
    href: "mailto:hello@example.com",
  },
};
```

### 4.2 Implement Sections

**Hero Section:**
```tsx
<section className="min-h-screen flex items-center justify-center px-4 py-16">
  <div className="text-center max-w-2xl">
    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
      {siteData.name}
    </h1>
    <p className="mt-6 text-xl text-gray-600">
      {siteData.tagline}
    </p>
    <a 
      href={siteData.cta.href}
      className="mt-8 inline-block px-8 py-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
    >
      {siteData.cta.text}
    </a>
  </div>
</section>
```

**Contact Section:**
```tsx
<section className="py-16 bg-gray-50">
  <div className="max-w-2xl mx-auto px-4 text-center">
    <h2 className="text-2xl font-bold text-gray-900">Contact</h2>
    <div className="mt-6 space-y-2 text-gray-600">
      <p>
        <a href={`mailto:${siteData.contact.email}`} className="hover:text-blue-600">
          {siteData.contact.email}
        </a>
      </p>
      <p>
        <a href={`tel:${siteData.contact.phone.replace(/\s/g, '')}`} className="hover:text-blue-600">
          {siteData.contact.phone}
        </a>
      </p>
    </div>
  </div>
</section>
```

**Footer:**
```tsx
<footer className="py-8 text-center text-gray-500 text-sm">
  © {new Date().getFullYear()} {siteData.name}
</footer>
```

### 4.3 Add Polish

Subtle enhancements only:
```tsx
// Smooth scroll behavior (in globals.css)
html { scroll-behavior: smooth; }

// Hover transitions
className="transition-colors duration-200"

// Focus states for accessibility
className="focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
```

---

## Phase 5: VALIDATE

> **Load skills**:
> - `.github/copilot/skills/testing/SKILL.md`
> - `.github/copilot/skills/security/SKILL.md`
> - `.github/copilot/skills/ux-design/SKILL.md` (responsive section)

### 5.1 Visual Review Checklist

```markdown
## Visual Review

- [ ] First impression is professional
- [ ] Hierarchy is clear (what's most important?)
- [ ] Colors are consistent
- [ ] Whitespace is balanced
- [ ] Text is readable
- [ ] Images/logo crisp (not pixelated)
```

### 5.2 Responsive Testing

```markdown
## Responsive Check

### Mobile (375px)
- [ ] Single column layout
- [ ] Text readable without zoom
- [ ] Touch targets 44px+
- [ ] No horizontal scroll

### Tablet (768px)
- [ ] Layout adapts
- [ ] Spacing proportional

### Desktop (1440px)
- [ ] Content has max-width
- [ ] Not too stretched
```

### 5.3 Security Check

```markdown
## Security Check

- [ ] No hardcoded secrets
- [ ] External links have rel="noopener noreferrer"
- [ ] npm audit clean (no high/critical)
- [ ] No console.log statements
- [ ] HTTPS will be used
```

### 5.4 Code Quality Review

```markdown
## Code Quality

- [ ] No TypeScript errors: `npm run typecheck`
- [ ] Build succeeds: `npm run build`
- [ ] No unused imports
- [ ] No AI-slop (over-engineered code)
- [ ] Components only extracted if reused 2+ times
```

---

## Phase 6: SHIP

### 6.1 Final Build

```bash
# Run full test suite
npm run test

# If all passes, create production build
npm run build
```

### 6.2 Deploy

**Recommended platforms for static sites:**
- **Vercel**: `vercel` (auto-deploys from GitHub)
- **Netlify**: `netlify deploy --prod`
- **GitHub Pages**: Push to `gh-pages` branch

### 6.3 Verify Live Site

```markdown
## Post-Deploy Checklist

- [ ] Site loads at production URL
- [ ] HTTPS working (no mixed content)
- [ ] All links work
- [ ] Contact info clickable
- [ ] Mobile view tested on real device
- [ ] Shared with client/user for approval
```

---

## Quick Commands Reference

```bash
# Development
npm run dev              # Start dev server

# Quality checks
npm run typecheck        # TypeScript
npm run build            # Build test
npm run test             # Full test suite
npm run test:ci          # CI test (includes audit)

# Visual testing (if configured)
npm run test:visual      # Screenshot tests
```

---

## Related Skills

This workflow uses these skills at different phases:

| Phase | Skill | Purpose |
|-------|-------|---------|
| 1. Discover | `website-review` | Analyze current site |
| 2. Plan | `modernization-planning` | Create roadmap |
| 3. Design | `ux-design` | Colors, typography, layout |
| 4. Build | `implementation` | Code patterns |
| 4. Build | `nextjs-expert` | Structure, anti-AI-slop |
| 5. Validate | `testing` | Quality assurance |
| 5. Validate | `security` | Threat models |
| Any | `billenkoek` | Refine skills |

---

## Example Conversation Flow

```
User: "Let's rebuild example.com"

Agent: I'll guide you through the rebuild. Let me start with Phase 1: Discover.

[Loads website-review skill]
[Captures current site content]
[Creates content inventory]

Agent: Here's what I found. Moving to Phase 2: Plan.
What's the main goal for visitors?

User: "They should contact us for a quote"

Agent: Perfect. I'll design around that CTA.

[Loads ux-design skill]
[Proposes color scheme and layout]

Agent: Here's the design direction. Ready to build?

[Loads implementation + nextjs-expert skills]
[Implements the site]

Agent: Built! Running Phase 5 validation...

[Runs tests, checks security]

Agent: All checks pass. Ready to deploy?
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Can't capture external site | Ask user to paste content or provide screenshots |
| Design feels generic | Go back to Phase 2, ask more about personality |
| Too complex | Remove features, return to visitekaartje basics |
| Tests failing | Fix issues before proceeding |
| User unsatisfied | Use `/billenkoek` to refine approach |
