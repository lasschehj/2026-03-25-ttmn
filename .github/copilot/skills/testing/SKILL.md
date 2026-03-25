# Testing Skill

**Purpose**: Ensure website quality through appropriate testing for simple static websites.

## When to Use
- Before deploying any changes
- After implementing new features
- As part of regular maintenance

## Testing Philosophy for Simple Sites

> Keep testing proportional to complexity. A visitekaartje doesn't need the same testing as a web application.

### What to Test

| Always Test | Sometimes Test | Skip for Simple Sites |
|-------------|----------------|----------------------|
| Build succeeds | Accessibility automated | E2E test suites |
| Links work | Performance metrics | Integration tests |
| Mobile renders | Cross-browser | Unit tests (no logic) |
| Content displays | | |

## Essential Test Commands

```bash
# 1. Build test - catches most issues
npm run build

# 2. Lint check
npm run lint

# 3. Type check
npx tsc --noEmit
```

## Manual Testing Checklist

Run through this before every deployment:

### Desktop Browser
- [ ] Page loads without errors
- [ ] All text readable
- [ ] Contact info correct
- [ ] Links work (if any)
- [ ] Images display

### Mobile Browser (or DevTools)
- [ ] Layout adapts properly
- [ ] Text readable without zooming
- [ ] Buttons/links tappable
- [ ] No horizontal scrolling

### Console Check
- [ ] No JavaScript errors
- [ ] No 404 resources
- [ ] No mixed content warnings

## Quick Accessibility Test

Without installing tools, check:

```
1. Zoom to 200% - still usable?
2. Tab through page - focus visible?
3. Color only info? (bad practice)
4. Images have alt text?
```

## Performance Quick Test

In Chrome DevTools > Lighthouse, run:

```
- Performance: Target > 90
- Accessibility: Target > 90
- Best Practices: Target > 90
- SEO: Target > 90
```

For a simple static site, these scores should be easy to achieve.

## When to Add Automated Tests

Add tests only when you have:
- Logic that can break (calculations, conditionals)
- Components reused across pages
- Forms with validation
- Dynamic content loading

For a pure visitekaartje with static content, manual testing is sufficient.

## Test Before Deploy Script

Add to `package.json`:

```json
{
  "scripts": {
    "test:deploy": "npm run lint && npm run build"
  }
}
```

Run before every deployment:
```bash
npm run test:deploy
```

## Browser Testing Matrix

For simple sites, test on:
- [ ] Chrome (latest)
- [ ] Safari (latest) - or iPhone
- [ ] Firefox (latest) - quick check

Skip unless client requires:
- Edge (uses Chromium)
- IE (dead)
- Older versions

---

## G. CI/CD Pipeline Testing

### Pipeline Philosophy

> Tests in the pipeline are the safety net. They catch what humans forget.

### Required Pipeline Tests

These MUST run on every push/PR:

```yaml
# .github/workflows/ci.yml - Required checks
jobs:
  quality:
    steps:
      - run: npm ci                    # Install deps
      - run: npm run lint              # Code quality
      - run: npx tsc --noEmit          # Type checking
      - run: npm run build             # Build succeeds
      - run: npm audit --audit-level=high  # Security
```

### Pipeline Test Categories

| Category | What | When to Add | Priority |
|----------|------|-------------|----------|
| Lint | ESLint rules | Always | 🔴 Required |
| Types | TypeScript | Always | 🔴 Required |
| Build | Next.js build | Always | 🔴 Required |
| Security | npm audit | Always | 🔴 Required |
| Accessibility | axe-core | If automated a11y needed | 🟡 Recommended |
| Visual | Playwright screenshots | If design critical | 🟢 Optional |
| E2E | Playwright navigation | If multi-page/interactive | 🟢 Optional |

### Adding Tests to package.json

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit",
    "test": "npm run lint && npm run typecheck && npm run build",
    "test:ci": "npm run lint && npm run typecheck && npm run build && npm audit --audit-level=high"
  }
}
```

### Optional: Playwright for Visual/E2E Tests

If design consistency matters, add visual regression:

```bash
# Install Playwright
npm install -D @playwright/test
npx playwright install chromium
```

```typescript
// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://localhost:3000',
  },
  webServer: {
    command: 'npm run build && npm run start',
    port: 3000,
    reuseExistingServer: true,
  },
});
```

```typescript
// tests/smoke.spec.ts - Minimal smoke test
import { test, expect } from '@playwright/test';

test('homepage loads', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/./);  // Has any title
  await expect(page.locator('h1')).toBeVisible();  // Has main heading
});

test('responsive: mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');
  // No horizontal scroll
  const body = page.locator('body');
  await expect(body).toHaveCSS('overflow-x', /hidden|visible|auto/);
});
```

### Pipeline Warnings vs Failures

| Check | On Fail |
|-------|---------|
| Lint | ❌ Block merge |
| TypeScript | ❌ Block merge |
| Build | ❌ Block merge |
| npm audit (high/critical) | ❌ Block merge |
| npm audit (moderate) | ⚠️ Warning only |
| Visual regression | ⚠️ Review required |

### Keep Pipeline Fast

Target: < 2 minutes for basic checks

```yaml
# Speed tips
- name: Cache node_modules
  uses: actions/cache@v4
  with:
    path: ~/.npm
    key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}
```

### Pipeline Does NOT Replace

Even with perfect CI/CD, still manually check:
- Visual appearance (screenshots can miss nuance)
- Mobile feel (DevTools ≠ real phone)
- Content accuracy (pipeline can't read)
- UX flow (is it intuitive?)

---

## Test Maintenance

### When Pipeline Fails

1. **Read the error** - Don't just re-run hoping it fixes itself
2. **Reproduce locally** - `npm run test:ci`
3. **Fix the issue** - Not the symptom
4. **Verify fix** - Run full test suite

### When to Update Tests

- Added new feature → Add test coverage
- Fixed bug → Add test to prevent regression
- Changed behavior → Update affected tests
- Removed feature → Remove related tests
