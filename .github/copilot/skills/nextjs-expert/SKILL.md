# NextJS Expert Skill

**Purpose**: Review code structure, component architecture, and ensure quality without AI-generated slop.

## When to Use
- When reviewing code structure
- When deciding to create/extract components
- When checking for code quality issues
- After AI generates code (always review!)

---

## E. The NextJS Expert Review

### Code Structure Principles

**For a visitekaartje, the ideal structure is FLAT:**

```
src/
├── app/
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Single page content
│   ├── globals.css        # All styles
│   └── not-found.tsx      # 404 page (optional)
├── components/            # ONLY if components are reused 2+ times
│   ├── Button.tsx         # Reusable button
│   └── Logo.tsx           # Reusable logo
└── lib/                   # ONLY if you have shared utilities
    └── constants.ts       # Site-wide constants
```

**Red Flags - Overengineered Structure:**
```
❌ src/components/ui/buttons/primary/PrimaryButton.tsx
❌ src/components/layout/sections/hero/HeroSection.tsx
❌ src/hooks/useWindowSize.ts (for a static page?)
❌ src/contexts/ThemeContext.tsx (for one page?)
❌ src/utils/helpers/string/capitalize.ts
```

---

## Component Reuse Rules

### When to Extract a Component

| Condition | Extract? | Reason |
|-----------|----------|--------|
| Used once | ❌ No | Inline it |
| Used 2+ times | ✅ Yes | Avoid duplication |
| Complex with props | ⚠️ Maybe | Only if it reduces complexity |
| "Might need later" | ❌ No | YAGNI - You Aren't Gonna Need It |

### Good Component Extraction
```tsx
// ✅ GOOD: Reused in multiple places
// components/ContactLink.tsx
export function ContactLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a 
      href={href}
      className="text-blue-600 hover:text-blue-700 underline"
    >
      {children}
    </a>
  );
}

// Used in page.tsx multiple times
<ContactLink href="mailto:info@example.com">Email us</ContactLink>
<ContactLink href="tel:+31612345678">Call us</ContactLink>
```

### Bad Component Extraction
```tsx
// ❌ BAD: Used only once, adds complexity
// components/HeroSection.tsx
export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center">
      <h1>Welcome</h1>
    </section>
  );
}

// Just inline it in page.tsx instead!
```

---

## AI-Slop Detection

### Signs of AI-Generated Low-Quality Code

| Pattern | Why It's Bad | Fix |
|---------|-------------|-----|
| Over-abstraction | Creates complexity for simplicity | Inline simple code |
| Unnecessary hooks | State for static content | Remove state |
| Wrapper components | `<Container><Wrapper><Box>` | Flatten |
| Excessive comments | Explaining obvious code | Remove |
| Unused imports | Cruft left behind | Clean up |
| TypeScript `any` | Lazy typing | Add proper types |
| Inconsistent naming | `handleClick`, `onButtonPress`, `clickHandler` | Pick one pattern |
| Prop drilling setup | For data that doesn't change | Hardcode or import |

### AI-Slop Examples

```tsx
// ❌ AI-SLOP: Over-engineered for static content
interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  backgroundColor?: string;
  textColor?: string;
  alignment?: 'left' | 'center' | 'right';
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  ctaText,
  ctaLink,
  backgroundColor = 'white',
  textColor = 'black',
  alignment = 'center',
}) => {
  // ... lots of conditional logic
};

// ✅ GOOD: Simple, direct, readable
export default function Home() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <h1 className="text-5xl font-bold">Company Name</h1>
        <p className="mt-4 text-xl text-gray-600">We do great things</p>
        <a href="mailto:hello@example.com" className="mt-8 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg">
          Contact Us
        </a>
      </div>
    </section>
  );
}
```

---

## Code Review Checklist

### Structure Review
- [ ] No unnecessary folders (utils/, helpers/, hooks/ for a simple site)
- [ ] No single-use components extracted to files
- [ ] Flat file structure in src/app/
- [ ] No unused files or components

### Component Review
- [ ] Each component file is used 2+ times OR is complex enough to warrant extraction
- [ ] No prop drilling for static data
- [ ] No state management for static content
- [ ] No context providers for data that doesn't change

### Code Quality
- [ ] No `any` types
- [ ] No `// eslint-disable` comments
- [ ] No commented-out code
- [ ] No console.log statements
- [ ] Consistent naming conventions
- [ ] Tailwind classes grouped logically (layout | typography | colors | effects)

### AI-Slop Check
- [ ] No over-abstraction (can this be simpler?)
- [ ] No unnecessary flexibility (does this really need 10 props?)
- [ ] No generic naming (`Component`, `Container`, `Wrapper`)
- [ ] No "just in case" code

---

## NextJS Best Practices for Static Sites

### Use Static Export
```typescript
// next.config.ts
const nextConfig = {
  output: 'export',  // Pure static HTML
  images: { unoptimized: true },  // No image optimization server
};
```

### Metadata Done Right
```tsx
// app/layout.tsx
export const metadata: Metadata = {
  title: 'Company Name',
  description: 'One sentence about what you do',
  // Add these for a complete visitekaartje
  openGraph: {
    title: 'Company Name',
    description: 'One sentence about what you do',
    type: 'website',
  },
};
```

### Avoid Server Components Complexity
For static sites, keep it simple:
```tsx
// ✅ Simple: No 'use client', no async, no data fetching
export default function Home() {
  return <main>Static content</main>;
}

// ❌ Overcomplicated: Server actions for static content?
export default async function Home() {
  const data = await fetchSomeData();
  return <main>{data.content}</main>;
}
```

---

## Quick Self-Review Questions

Before committing, ask:

1. **Is there a component used only once?** → Inline it
2. **Is there state that never changes?** → Remove useState
3. **Is there a folder with one file?** → Flatten structure
4. **Does this prop need to be configurable?** → Probably not, hardcode it
5. **Would a junior developer understand this?** → If no, simplify
6. **Is this code solving a problem I actually have?** → If no, delete it
