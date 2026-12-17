# AI for Woodworkers Guide

A beginner manual for hobby woodworkers navigating joinery choices, cut lists, and finish schedules in scattered notes. AI assists project planning, cut optimization, finish selection, and safety checklists checked against established practices. By **Asdale Dynamics, LLC**.

## Usage

Open the static site in your browser and read the docs with any markdown viewer.

```bash
# Open the site home page (Linux)
xdg-open site/index.html

# macOS
open site/index.html

# Windows
start site/index.html
```

Run the offline cut-list optimizer in your browser:

```bash
xdg-open site/cutlist.html
```

Print the shop templates:

```bash
xdg-open site/templates/cutlist-template.html
xdg-open site/templates/project-sheet.html
xdg-open site/templates/safety-card.html
```

Read the full markdown docs:

```bash
less docs/01-project-planning.md
less docs/02-joinery.md
less docs/03-cut-lists.md
less docs/04-finishes.md
less docs/05-safety.md
less docs/06-materials.md
less docs/07-ai-assist.md
```

## Tests

Run all offline tests (Node.js built-in test runner, no dependencies):

```bash
node --test tests/
```

Tests verify:
- All 7 markdown docs exist with 3000+ words total
- All HTML pages exist and internal links resolve to real local files
- The cut-list optimizer logic produces correct placements
- README contains a Usage section with copy-paste commands

## Project Structure

```
docs/                     7 markdown guides (3000+ words)
site/                     static HTML site
  index.html              home page with links
  joinery.html            joinery guide
  cutlist.html            cut-list optimizer (runs offline in browser)
  finishes.html           finish selector
  safety.html             safety checklists
  materials.html          lumber guide
  templates/
    cutlist-template.html printable cut list template
    project-sheet.html    printable project sheet
    safety-card.html      printable shop safety reminder card
tests/                    offline test suite (node --test)
```

## Credits

**Asdale Dynamics, LLC** — beginner-friendly AI education, books and guides. Copyright (c) 2026 Asdale Dynamics, LLC. MIT licensed; see LICENSE.
