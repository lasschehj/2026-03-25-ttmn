# Modernization Planning Skill

**Purpose**: Create actionable plans for website improvements that maintain simplicity and avoid unnecessary complexity.

## When to Use
- After completing a website review
- When planning feature additions
- Before any significant changes

## Core Principle: Visitekaartje Philosophy

> "Een visitekaartje is niet een boek" - A business card is not a book.

**Keep it simple:**
- One page is often enough
- Minimal navigation
- Fast loading
- Easy to update

## Planning Framework

### Step 1: Define the Goal
Ask these questions:
1. Who is the target visitor?
2. What should they do after visiting? (call, email, remember)
3. What is the one thing they must understand?

### Step 2: Content Inventory
List what you NEED (not what you might want):

| Must Have | Nice to Have | Remove |
|-----------|--------------|--------|
| Name/Logo | Testimonials | Complex animations |
| One-liner description | Photo | Multiple pages |
| Contact info | Social links | Heavy frameworks |
| Call-to-action | | |

### Step 3: Technical Decisions

For a simple visitekaartje, stick to:
- **Framework**: Next.js static export
- **Styling**: Tailwind CSS only
- **Interactions**: CSS where possible, minimal JS
- **Forms**: Static mailto: or simple service
- **Analytics**: Simple or none

**Avoid unless truly needed:**
- Database connections
- User authentication
- Complex state management
- Heavy dependencies

### Step 4: Create Implementation Phases

```markdown
## Phase 1: Foundation (Day 1)
- [ ] Content finalized
- [ ] Color palette chosen
- [ ] Typography selected

## Phase 2: Structure (Day 1-2)
- [ ] Layout implemented
- [ ] Responsive design working
- [ ] Content placed

## Phase 3: Polish (Day 2-3)
- [ ] Final styling
- [ ] Performance check
- [ ] Accessibility check

## Phase 4: Launch (Day 3)
- [ ] Build succeeds
- [ ] Manual testing
- [ ] Deploy
```

## Plan Document Template

```markdown
# Modernization Plan: [Website Name]

## Vision
[One sentence describing the end result]

## Changes Summary
| Current | Proposed | Why |
|---------|----------|-----|
| | | |

## Technical Approach
- Approach: Static export (no server)
- Dependencies: [list, keep minimal]
- New patterns: [if any]

## Timeline
- Start: [date]
- Target: [date]
- Phases: [number]

## Success Criteria
- [ ] Loads in < 2 seconds
- [ ] Works on mobile
- [ ] Clear call-to-action
- [ ] Contact info visible
```

## Red Flags in Planning

Stop and reconsider if you're adding:
- More than 5 npm packages
- Client-side state management
- API routes for a static site
- Complex build configurations
- "We might need this later" features
