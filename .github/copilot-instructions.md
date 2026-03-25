# Copilot Instructions for Visitekaartje Website

This is a simple, static business card website built with Next.js 16 and Tailwind CSS 4.

## Project Philosophy

> Keep it simple. A visitekaartje is not a web application.

This website should be:
- **Fast** - Static, minimal JavaScript
- **Simple** - One page, clear purpose
- **Secure** - No backend, no database, no user input
- **Maintainable** - Easy to update content

## Available Skills

Use these skills for different phases of development:

| Skill | When to Use |
|-------|-------------|
| `website-rebuild` | **MAIN WORKFLOW** - Complete guide from analysis to deployment |
| `website-review` | Analyze current state before changes |
| `modernization-planning` | Plan improvements and features |
| `testing` | Validate before deployment + CI/CD pipeline |
| `implementation` | Write code and components |
| `ux-design` | Colors, typography, layout, responsive testing |
| `security` | Visitor threat models (stupid/knowledgeable/pentester) |
| `nextjs-expert` | Code structure, component reuse, anti-AI-slop |
| `finalize` | **PRE-DEPLOY** - Remove templates, placeholders, TODOs |
| `billenkoek` | Refine skills when they need improvement |

**Start here**: When rebuilding a website, load `website-rebuild` skill first. It orchestrates all other skills through a 6-phase workflow.

Skills are located in `.github/copilot/skills/[skill-name]/SKILL.md`

## Workflow

```
1. Review (website-review)
   └── Understand current state

2. Plan (modernization-planning)
   └── Define what to change

3. Design (ux-design)
   └── Choose colors, typography

4. Implement (implementation)
   └── Write the code

5. Test (testing)
   └── Validate it works

6. Security Check (security)
   └── Ensure it's safe

7. Deploy
   └── Ship it!

Optional: /billenkoek
   └── Refine skills based on experience
```

## Quick Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Lint code
npm run lint

# Type check
npm run typecheck

# Full test (what CI runs)
npm run test:ci

# Pre-deploy check
npm run test:ci
```

## Content Configuration

Edit content in the page file or create a content file:
- Direct: `src/app/page.tsx`
- Separated: `src/content/data.ts`

## Key Files

- `src/app/page.tsx` - Main page content
- `src/app/layout.tsx` - HTML shell, metadata
- `src/app/globals.css` - Global styles

## Security Rules

- No API routes
- No database connections
- No user authentication
- No form backends (use mailto: or external services)
- Minimal dependencies
- Run `npm audit` before deploy

## Code Style

- Use Tailwind classes directly
- Keep components simple
- Mobile-first responsive
- TypeScript for type safety
- No `any` types
