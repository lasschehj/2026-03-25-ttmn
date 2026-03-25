# Security Skill

**Purpose**: Ensure the website is secure by following best practices and avoiding common vulnerabilities.

## When to Use
- When implementing any feature
- Before deployment
- When reviewing code
- When adding external dependencies

## Security Philosophy for Static Sites

> The best security is simplicity. What doesn't exist can't be exploited.

---

## Visitor Threat Models

Think about security from different visitor perspectives:

### B. The Stupid Visitor ("Oma met een iPad")
**Who**: Non-technical user who clicks everything, ignores warnings.

**What they might do accidentally:**
- Click broken links → ensure all links work
- Submit forms incorrectly → keep forms minimal or remove
- Mistype URLs → handle 404 gracefully
- Use outdated browsers → test basic fallbacks

**Protect them from:**
- Confusing interfaces → keep it simple
- Mixed content warnings → enforce HTTPS everywhere
- Broken layouts → test responsive design
- External malicious links → minimize external links

### C. The Knowledgeable Visitor ("De nieuwsgierige developer")
**Who**: Technical user who opens DevTools, views source code.

**What they will see:**
- Client-side JavaScript → keep it minimal and clean
- Network requests → no sensitive API calls
- Source code structure → no embarrassing comments
- Console output → no debug logs, no errors

**Checklist:**
- [ ] No secrets in client bundle
- [ ] No `console.log()` statements in production
- [ ] No TODO/FIXME comments with sensitive info
- [ ] No hardcoded credentials or API keys
- [ ] Source maps disabled in production (optional)

```typescript
// next.config.ts - optional source map control
const nextConfig = {
  productionBrowserSourceMaps: false, // Hide source structure
};
```

### D. The Pentester ("De ethische hacker")
**Who**: Security researcher testing for vulnerabilities.

**What they will try:**

| Attack | Static Site Risk | Mitigation |
|--------|------------------|------------|
| SQL Injection | None (no database) | ✅ Inherently safe |
| XSS via forms | Low (no forms) | ✅ Use mailto: links |
| Path traversal | Low | ✅ Static export only |
| CSRF | None (no state) | ✅ Inherently safe |
| Dependency exploits | Medium | Run `npm audit` |
| Header injection | Low | Set security headers |
| Clickjacking | Medium | X-Frame-Options: DENY |

**Pentester Checklist:**
```bash
# What a pentester will check
npm audit                           # Known vulnerabilities
grep -r "password\|secret\|key" .   # Exposed secrets
curl -I https://yoursite.com        # Security headers
```

**Security Headers (add to next.config.ts):**
```typescript
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];
```

---

Static websites are inherently more secure because:
- No server-side code to exploit
- No database to breach
- No authentication to bypass
- No API endpoints to attack

**Keep it static. Keep it safe.**

## What NOT to Add

Unless absolutely necessary, avoid:

| Feature | Risk | Alternative |
|---------|------|-------------|
| User authentication | Credential theft | Link to external service |
| Contact forms | Spam, injection | mailto: link |
| Database connection | SQL injection, data breach | Static content |
| API routes | Various exposures | External API service |
| File uploads | Malware, storage abuse | Email attachments |
| Payment processing | Financial fraud | Link to payment provider |
| User-generated content | XSS, spam | Avoid entirely |

## Essential Security Checklist

### Dependencies
- [ ] Minimal dependencies (fewer = safer)
- [ ] Run `npm audit` - no critical vulnerabilities
- [ ] Update dependencies regularly
- [ ] Never use deprecated packages

```bash
# Check for vulnerabilities
npm audit

# Update dependencies
npm update

# Check for outdated packages
npm outdated
```

### Content Security

- [ ] No secrets in code (API keys, passwords)
- [ ] No sensitive data in client bundle
- [ ] Check `.gitignore` excludes sensitive files

```gitignore
# Must be in .gitignore
.env
.env.local
.env.*.local
*.pem
*.key
```

### Headers (If Configurable)

For hosting platforms that support it:

```typescript
// next.config.ts
const nextConfig = {
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-XSS-Protection', value: '1; mode=block' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    },
  ],
};
```

### HTTPS
- [ ] Always deploy with HTTPS
- [ ] Use hosting platforms that provide SSL (Vercel, Netlify, etc.)
- [ ] Never load resources over HTTP

## Safe Patterns

### External Links
```tsx
// Safe external link - rel attributes prevent tabnabbing
<a 
  href="https://external-site.com" 
  target="_blank" 
  rel="noopener noreferrer"
>
  External Link
</a>
```

### Email Links (Instead of Forms)
```tsx
// Simple, safe, no backend needed
<a href="mailto:hello@example.com">Contact Us</a>

// With subject
<a href="mailto:hello@example.com?subject=Website%20Inquiry">
  Send Email
</a>
```

### Phone Links
```tsx
<a href="tel:+31612345678">+31 6 1234 5678</a>
```

## If You MUST Add Forms

If a contact form is required:

1. **Use a third-party service** (Formspree, Netlify Forms, Basin)
2. **Never build your own backend** for a simple visitekaartje
3. **Validate on the form service side** - client validation is UX, not security

```tsx
// Example with Formspree (no backend code needed)
<form action="https://formspree.io/f/yourcode" method="POST">
  <input type="email" name="email" required />
  <textarea name="message" required></textarea>
  <button type="submit">Send</button>
</form>
```

## Dependency Security

### Before adding ANY package, ask:
1. Is this package actively maintained?
2. Does it have security policies?
3. How many dependencies does it pull in?
4. Can I do this without a package?

### Audit Commands
```bash
# Check vulnerabilities
npm audit

# Fix automatically (when safe)
npm audit fix

# See what would be fixed
npm audit fix --dry-run
```

## Red Flags - Stop and Reconsider

| Situation | Why It's Risky |
|-----------|----------------|
| "We need user accounts" | Authentication is complex |
| "Store data in a database" | Databases need security |
| "Accept file uploads" | Files can be malicious |
| "Run user input as code" | Code injection |
| "Use environment variables" | Secrets management |

For a visitekaartje: **If it needs security, it's probably too complex.**

## Pre-Deployment Security Check

```bash
# 1. Audit dependencies
npm audit

# 2. Check for secrets
git grep -E "(password|secret|key|token)" --cached

# 3. Build succeeds (no errors = no obvious issues)
npm run build

# 4. Review output directory for sensitive files
ls -la out/ 2>/dev/null || ls -la .next/
```

## Security Resources

If you need to go beyond static:
- OWASP Top 10: Common web vulnerabilities
- MDN Web Security: Basic concepts
- npm Security Best Practices: Dependency management
