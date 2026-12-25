# Design Quality Assurance & Refinement Engine

## 1. Adaptive Evaluation Rubric
Adjust weights to match the actual discipline:

| Criterion | General Default | UI/UX / Dashboard | Poster / Ad | Brand / Logo |
| :--- | :---: | :---: | :---: | :---: |
| Request & Goal Fit | 20% | 20% | 20% | 20% |
| Visual Hierarchy & Craft | 20% | 15% | 25% | 25% |
| Style Authenticity (non-cliché) | 15% | 10% | 15% | 20% |
| Typography & Legibility | 15% | 15% | 20% | 15% |
| Technical Quality & Usability | 15% | 25% | 5% | 10% |
| Cultural & Audience Fit | 10% | 10% | 10% | 5% |
| Originality / Distinction | 5% | 5% | 5% | 5% |

## 2. Defect Ledger Format
Log real, verifiable issues only:
- **Issue**: Concrete description (e.g., "Muted caption `#A1A1AA` on `#FAFAFA` has ~2.5:1 contrast, failing WCAG AA").
- **Location**: Exact file/section/component.
- **Severity**: `Critical` | `High` | `Medium` | `Low`.
- **User Impact**: Readability, trust, usability, or broken alignment.
- **Root Cause & Fix**: Specific change made.
- **Re-check Status**: `Fixed & Verified` | `Fixed (Visual Unverified)` | `Blocked by Tool Limit`.

## 3. Refinement Loop
1. Inspect the actual output with real available tools (compiler, lint, DOM check, browser screenshot if available).
2. Prioritize `Critical` and `High` defects first.
3. Apply targeted fixes (avoid churning working parts).
4. Re-run real checks.
5. **Stop Criteria**: Stop once Critical/High issues are resolved and remaining items are minor or blocked by tool limits. Do NOT loop endlessly or claim visual inspection was run if no browser/image viewer is available.
