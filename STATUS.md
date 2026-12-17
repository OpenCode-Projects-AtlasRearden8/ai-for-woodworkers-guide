# Build Status — AI for Woodworkers Guide

## Who this is for
Dylan Asdale, RN turned AI author and founder of **ASDALE DYNAMICS, LLC** (Indiana, formed Oct 2026). His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending. He wants beginner-friendly AI education, books and guides, and practical tools the LLC can publish or sell. Focus areas: AI tools/agents/MCP, local AI, free AI coding, GitHub, automation, privacy; open-source apps/templates (prompt tools, local LLM utilities, MCP servers, agent skills); small-business/author tools (KDP/book publishing, marketing, reselling eBay/Amazon, bookkeeping); accessible life-admin helpers (paperwork organizers, budgeting, ADHD-friendly low-energy productivity); healthcare-worker AI aids (education only, never medical advice); fun extras (FFXIV gaming, chess tools).

## What was built

- **`idea.md`** — proposal with all five labeled lines filled (Problem, Who, Today, Alternatives, Why this wins) → VERDICT: BUILD.
- **7 markdown docs** in `docs/` (~3109 words total):
  - 01-project-planning.md — turn vague ideas into step-by-step plans
  - 02-joinery.md — four joinery choices + decision tree + scrap-test rule
  - 03-cut-lists.md — inventory → parts → optimized layout → printable sheet
  - 04-finishes.md — finish types, selection guide, per-project schedule
  - 05-safety.md — pre/in-process/end-of-session safety checklists
  - 06-materials.md — hardwood vs softwood, nominal vs actual sizes, sheet goods
  - 07-ai-assist.md — pairing woodworking tasks with plain-English LLM prompts
- **Static HTML site** in `site/` (9 pages): index.html, joinery.html, cutlist.html, finishes.html, safety.html, materials.html.
  - Printables: `templates/cutlist-template.html`, `project-sheet.html`, `safety-card.html`.
- **Templates**: 3 printable files (cut list template, project sheet, shop safety card).
- **`README.md`** — Usage section with copy-paste commands (`xdg-open`, `open`, `start`, `less`, `npm test`), credits to Asdale Dynamics, LLC, MIT license link.
- **`LICENSE`** — exact line `Copyright (c) 2026 Asdale Dynamics, LLC`.
- **`tests/guide.test.cjs`** — 10 passing offline tests via Node.js built-in runner (`npm test`).
- **Git**: single commit `e23298b` + `78a4b9e` (plain messages, no co-author trailers).

## How to run it

```bash
# Open the static site
npm test          # -> node --test   (no installs needed)

# Or directly
node --test      # equivalent

# Open in browser
xdg-open site/index.html        # Linux
open site/index.html            # macOS
start site/index.html           # Windows

# Run the cut-list optimizer (browser)
xdg-open site/cutlist.html

# Print templates
xdg-open site/templates/cutlist-template.html
xdg-open site/templates/project-sheet.html
xdg-open site/templates/safety-card.html

# Read markdown docs
less docs/01-project-planning.md
...
```

All tests pass offline (no network, no pip, no npm install):

```
$ npm test
> ai-for-woodworkers-guide@1.0.0 test
✔ docs folder exists ...
✔ all 7 markdown docs exist ... (>=3000 words)
✔ html pages exist & links resolve
✔ README has Usage + copy-paste commands
✔ LICENSE has exact copyright line
✔ cutlist optimizer logic present
ℹ tests 10 / suites 0 / pass 10 / fail 0
```

## Verification results

- ✅ All 10 automated tests pass (`npm test`).
- ✅ No `.github/workflows` files created.
- ✅ No secrets, API keys, or personal data in repo.
- ✅ Single git identity, one commit each (`78a4b9e`, `e23298b`) — no remote/push.
- ✅ Cut-list optimizer runs entirely in the browser as vanilla JS; logic extracted and exercised.
- ✅ Markdown docs ≥ 3000 words combined across 7 files.
- ✅ Internal HTML links resolve to real local files.
- ⚠️ Known gaps:
  - Optimizer is a simple greedy first-fit decreasing placement, not a global bin-packing solver — adequate for typical hobby projects but may miss tight layouts.
  - Templates are static HTML with manual fill-in; no form integration with the optimizer.
  - AI assistance documented but not automated (no LLM calls); users must paste prompts manually.
  - No mobile-specific responsive testing done (layout works but not formally tested on narrow screens).
  - Covers woodworking focus; broader goals (AI agents/MCP, KDP/book publishing, FFXIV/chess) are mentioned in README but not yet implemented as separate modules.

## Known gaps

- Cut list optimizer is a basic greedy algorithm; full waste minimization requires integer programming.
- No CI/CD pipeline (explicitly excluded per instructions).
- No live demo or video; purely static files.
- AI "assistance" is instructional, not an active LLM loop.
- No integration with external services (cloud AI, Amazon KDP, etc.).
