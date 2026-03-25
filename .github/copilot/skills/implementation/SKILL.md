# Implementation Skill

**Purpose**: Guide the implementation of website features following best practices for simple, maintainable code.

## When to Use
- When writing new components
- When modifying existing code
- When adding content to the site

## Implementation Principles

### 1. Simplicity First
```
Before adding code, ask:
- Can this be done with HTML/CSS only?
- Is there a simpler approach?
- Will this be easy to change later?
```

### 2. File Structure

For a visitekaartje, keep it flat:

```
src/
├── app/
│   ├── layout.tsx      # Shell, metadata
│   ├── page.tsx        # Main content
│   └── globals.css     # All styles
├── components/         # Only if reused
│   └── Logo.tsx
└── content/            # Optional: separate content
    └── data.ts
```

**Don't** create:
- Nested component folders for single-use components
- Utility folders for one function
- Context providers for static content

### 3. Component Guidelines

**Simple Component (Preferred)**
```tsx
// Inline in page.tsx for single-use
<section className="py-16 text-center">
  <h1 className="text-4xl font-bold">Company Name</h1>
  <p className="mt-4 text-lg text-gray-600">Tagline here</p>
</section>
```

**Extract only when reused**
```tsx
// components/ContactButton.tsx
export function ContactButton() {
  return (
    <a 
      href="mailto:hello@example.com"
      className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg"
    >
      Contact Us
    </a>
  );
}
```

### 4. Styling Rules

Use Tailwind classes directly:
```tsx
// Good
<h1 className="text-4xl font-bold text-gray-900">Title</h1>

// Avoid - overcomplicating
<h1 className={cn(styles.heading, isLarge && styles.large)}>Title</h1>
```

Group related styles logically:
```tsx
// Layout | Typography | Colors | Effects
className="flex items-center gap-4 text-lg font-medium text-gray-700 hover:text-gray-900"
```

### 5. Content Management

For static sites, content in code is fine:

```tsx
// src/content/data.ts
export const siteContent = {
  name: "Company Name",
  tagline: "We do great things",
  email: "hello@example.com",
  phone: "+31 6 1234 5678",
};
```

```tsx
// page.tsx
import { siteContent } from "@/content/data";

export default function Home() {
  return (
    <main>
      <h1>{siteContent.name}</h1>
      <p>{siteContent.tagline}</p>
    </main>
  );
}
```

### 6. Responsive Implementation

Mobile-first approach:
```tsx
// Default styles are mobile, then scale up
className="
  px-4 py-8          // mobile
  md:px-8 md:py-16   // tablet+
  lg:max-w-4xl       // desktop
"
```

### 7. Static Export Configuration

For pure static hosting, add to `next.config.ts`:

```typescript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // Required for static export
  },
};

export default nextConfig;
```

## Code Quality Checklist

Before committing:
- [ ] No `any` types in TypeScript
- [ ] No unused imports
- [ ] No console.log statements
- [ ] Meaningful class names grouped
- [ ] Lint passes: `npm run lint`

## Common Patterns

### Contact Section
```tsx
<section className="py-16 bg-gray-50">
  <div className="max-w-2xl mx-auto px-4 text-center">
    <h2 className="text-2xl font-bold">Get in Touch</h2>
    <p className="mt-4 text-gray-600">We'd love to hear from you</p>
    <a 
      href="mailto:hello@example.com"
      className="mt-6 inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
    >
      Email Us
    </a>
  </div>
</section>
```

### Hero Section
```tsx
<section className="min-h-screen flex items-center justify-center px-4">
  <div className="text-center">
    <h1 className="text-5xl font-bold tracking-tight">Company Name</h1>
    <p className="mt-6 text-xl text-gray-600 max-w-lg mx-auto">
      One sentence explaining what you do and why it matters.
    </p>
  </div>
</section>
```
