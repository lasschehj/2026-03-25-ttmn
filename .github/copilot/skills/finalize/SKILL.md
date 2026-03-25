---
name: finalize
description: 'Final production readiness check. Use when: deploying to production, finishing a project, releasing a website. Ensures no template placeholders, TODO comments, example.com URLs, or generic content remains. Validates all content is production-ready.'
---

# Finalize Skill

**Purpose**: Ensure a website is production-ready with no template artifacts, placeholder content, or unfinished elements.

## When to Use
- Before deploying to production
- After completing all implementation
- When marking a project as "done"
- Before handing off to a client

## Pre-Deployment Checklist

### 1. Search for Template Artifacts

Run these searches across the codebase:

```
Placeholder URLs:
- example.com
- your-domain.com
- localhost (in production URLs)
- placeholder.com

Generic Content:
- "Lorem ipsum"
- "Your Company"
- "Company Name"
- "[Your"
- "{{" or "}}"
- "<insert"

Unfinished Work:
- TODO
- FIXME
- XXX
- HACK
- WIP
- "Coming soon"
- "Under construction"
```

### 2. Validate SEO Files

Check these files have real values:

| File | Check For |
|------|-----------|
| `robots.txt` | Real domain in Sitemap URL |
| `sitemap.xml` | Real domain in all `<loc>` tags, current `<lastmod>` dates |
| `layout.tsx` | Real title, description, Open Graph data |
| `manifest.json` | Real app name (if exists) |

### 3. Verify Assets

- [ ] Favicon exists (`public/favicon.ico`)
- [ ] Open Graph image exists (if referenced)
- [ ] All images have real content (not placeholders)
- [ ] All links work (no 404s)

### 4. Environment Configuration

- [ ] No hardcoded development URLs
- [ ] No exposed API keys or secrets
- [ ] Production environment variables documented

### 5. Content Review

- [ ] All text is final (no drafts)
- [ ] Contact information is correct
- [ ] Legal pages present if required (privacy, terms)
- [ ] Copyright year is current

## Procedure

1. **Run automated search** for all placeholder patterns listed above
2. **Review each finding** - fix or document why it should remain
3. **Check SEO files** manually
4. **Verify build passes**: `npm run build`
5. **Run accessibility check**: `npm run test:a11y` (if available)
6. **Final visual review** at all breakpoints

## Common Issues

| Issue | Solution |
|-------|----------|
| `example.com` in sitemap | Replace with actual domain |
| TODO in comments | Complete task or remove |
| Generic meta description | Write specific description |
| Missing favicon | Add real favicon |
| Placeholder images | Replace with actual images |

## Output

After finalization, confirm:
- ✅ Zero placeholder content found
- ✅ All SEO files updated
- ✅ Build succeeds
- ✅ Ready for production deployment
