# Billenkoek Skill

**Purpose**: Refine and improve skills based on practical experience. When a skill doesn't work well or could be better, use this to capture lessons learned.

## When to Use
- When a skill produced incorrect or suboptimal guidance
- When you discovered a better approach while working
- After completing a task and reflecting on what could improve
- When patterns in the codebase differ from skill recommendations

## The Billenkoek Process

> "Billenkoek" (Dutch: a light spanking) - a reality check that corrects course.

When something needs refinement:

### Step 1: Identify the Issue

```markdown
## Skill Refinement Report

**Skill**: [which skill needs refinement]
**Date**: [when this was discovered]
**Context**: [what you were doing]

### What the skill recommended:
[quote the relevant guidance]

### What actually worked better:
[describe the better approach]

### Why the difference:
[explain why the alternative is better]
```

### Step 2: Create the Refinement

Add a `REFINEMENTS.md` file in the skill folder:

```markdown
# Refinements Log

## [Date] - [Short description]

**Original guidance:**
> [quote]

**Refined to:**
> [new guidance]

**Reason:** [explanation]
```

### Step 3: Update the Skill

Modify the SKILL.md file with the improved guidance, keeping the refinement logged.

## Refinement Checklist

Before refining a skill, verify:

- [ ] The issue occurred multiple times (not a one-off)
- [ ] The improvement is generally applicable
- [ ] The refinement doesn't contradict core principles
- [ ] The refined guidance is clearer than before
- [ ] Examples are updated to match

## Refinement Categories

### Pattern Corrections
When recommended patterns don't work:
```
❌ Skill said: Use pattern A
✅ Better: Use pattern B because [reason]
```

### Missing Context
When skill lacks important information:
```
❌ Skill omitted: Important consideration X
✅ Added: Guidance about X
```

### Outdated Information
When technology has changed:
```
❌ Skill recommended: Deprecated approach
✅ Updated: Modern approach
```

### Wrong Assumptions
When skill assumed wrong context:
```
❌ Skill assumed: All projects have X
✅ Corrected: Account for projects without X
```

## Logging Format

Add to the skill's folder:

```
skills/
  [skill-name]/
    SKILL.md          # Main skill file
    REFINEMENTS.md    # History of refinements
```

### REFINEMENTS.md Template

```markdown
# [Skill Name] Refinements

This file tracks improvements made to the skill based on practical experience.

---

## [YYYY-MM-DD] - [Brief title]

**Trigger**: What caused this refinement?

**Before**:
```
[previous guidance]
```

**After**:
```
[improved guidance]
```

**Impact**: How this improves outcomes

---
```

## Meta: Refining Billenkoek Itself

This skill should also be refined! If the refinement process itself could be better:

1. Use this same process on itself
2. Document in `.github/copilot/skills/billenkoek/REFINEMENTS.md`
3. The billenkoek gets billenkoek'd

## Command to Trigger Refinement

When called with `/billenkoek`:

1. **Ask** which skill needs refinement
2. **Review** the current skill content
3. **Document** what should change
4. **Apply** the refinement
5. **Log** in REFINEMENTS.md

## Example Refinement Session

```
User: /billenkoek the implementation skill

AI: I'll review and refine the implementation skill.

What triggered this refinement?
- The skill didn't cover [specific pattern]

Let me update the skill...

[Reviews SKILL.md]
[Identifies gap]
[Proposes improvement]
[Updates SKILL.md]
[Logs in REFINEMENTS.md]

Done! The implementation skill now includes guidance about [pattern].
```
