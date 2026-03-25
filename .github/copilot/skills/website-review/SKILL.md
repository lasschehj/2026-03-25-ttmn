# Website Review Skill

**Purpose**: Analyze the current state of a website to identify strengths, weaknesses, and improvement opportunities.

## When to Use
- Before starting any redesign or modernization project
- To audit existing functionality and content
- To establish a baseline for improvements

## Review Checklist

### 1. Technical Foundation
- [ ] Framework version and dependencies up to date?
- [ ] Build configuration optimal?
- [ ] TypeScript properly configured?
- [ ] CSS/styling approach consistent?

### 2. Content Analysis
- [ ] What content exists?
- [ ] Is the message clear within 5 seconds?
- [ ] Contact information easily accessible?
- [ ] Call-to-action present and visible?

### 3. Performance Baseline
- [ ] Page load time acceptable?
- [ ] Images optimized?
- [ ] No unnecessary JavaScript?

### 4. Accessibility Quick Check
- [ ] Semantic HTML used?
- [ ] Color contrast sufficient?
- [ ] Keyboard navigable?
- [ ] Alt text on images?

### 5. Mobile Readiness
- [ ] Responsive design implemented?
- [ ] Touch-friendly elements?
- [ ] Readable text sizes?

## Output Format

When reviewing, produce a brief report:

```markdown
## Current State Summary
- **Framework**: [version]
- **Styling**: [approach]
- **Content**: [description]

## Strengths
- [bullet points]

## Areas for Improvement
- [bullet points]

## Recommended Priority
1. [highest priority item]
2. [second priority]
3. [third priority]
```

## Commands to Run

```bash
# Check dependencies
npm outdated

# Build to verify no errors
npm run build

# Run linting
npm run lint
```

## For Visitekaartje Websites

Focus on the essentials:
- **Who**: Name/company
- **What**: What you do (one sentence)
- **Contact**: How to reach you
- **Optional**: One visual/logo
