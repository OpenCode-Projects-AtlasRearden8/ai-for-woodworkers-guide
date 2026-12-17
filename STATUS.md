# Build Status

## What was built

- **7 substantive markdown docs** (3109 words total) in `docs/`:
  - 01-project-planning.md (611 words)
  - 02-joinery.md (455 words)
  - 03-cut-lists.md (491 words)
  - 04-finishes.md (400 words)
  - 05-safety.md (319 words)
  - 06-materials.md (482 words)
  - 07-ai-assist.md (351 words)
- **Static HTML site** in `site/` (9 pages):
  - index.html — home page with navigation
  - joinery.html — joinery guide
  - cutlist.html — offline cut-list optimizer (vanilla JS, greedy first-fit decreasing)
  - finishes.html — finish selector with schedule generator
  - safety.html — safety checklists
  - materials.html — lumber sizing and material matching guide
  - templates/cutlist-template.html — printable cut list template
  - templates/project-sheet.html — printable one-page project sheet
  - templates/safety-card.html — printable shop safety reminder card
- **README.md** with Usage section and copy-paste commands
- **LICENSE** (MIT) with exact copyright line: `Copyright (c) 2026 Asdale Dynamics, LLC`
- **tests/guide.test.cjs** — 10 passing offline tests (Node.js built-in test runner)
- **idea.md** — initial proposal with VERDICT: BUILD
- **package.json** — test script configuration

## How to run it

```bash
# Open the static site
xdg-open site/index.html

# Run the cut list optimizer
xdg-open site/cutlist.html

# Print templates
xdg-open site/templates/cutlist-template.html
xdg-open site/templates/project-sheet.html
xdg-open site/templates/safety-card.html

# Read markdown docs
less docs/01-project-planning.md

# Run tests
node --test tests/guide.test.cjs
```

## Verification results

- All 10 tests pass (docs exist, word counts >= 3000, no stubs/TODOs, HTML pages exist, internal links resolve, README has Usage with commands, LICENSE has exact copyright, cutlist logic present)
- No `.github/workflows` files
- No secrets or API keys in repo
- No personal data
- Git initialized and committed (single commit: `78a4b9e`)

## Known gaps

- Cut list optimizer is a simple greedy algorithm (first-fit decreasing), not a full bin-packing solver; good for typical hobby projects but may not find global optimum.
- No CSS framework — plain CSS only; visual polish could be improved.
- Templates are static HTML with manual fill-in; no form integration with the optimizer.
- AI assistance is documented but not automated (no LLM calls); all AI "assistance" is manual copy-paste from the guide.
- No mobile-specific testing done; site works but layout may be tight on very small screens.
- No CI/CD pipeline (explicitly not required per instructions).