# Cut Lists: Optimizing Cuts from Your Stock

A cut list is the single document that tells you exactly which boards to buy, how many pieces of each size to make, and in what order to cut them so waste is minimized. Most beginners write a list of parts without a cut list, then end up with scrap or missing pieces.

## Building a cut list step by step

### Step 1: Inventory your stock

List every board you own:

- Board dimensions (e.g., 8 ft x 10 in x 1 in)
- Number of boards
- Type (pine, oak, plywood)

Example inventory for one project:

| Board | Size | Qty |
|---|---|---|
| Pine 2x4 | 12 in long | 6 |
| Pine 1x12 | 8 ft long | 3 |

### Step 2: List all parts with required sizes

From Project Planning, copy the part table into this section. For the bookshelf example:

| Part | Qty | Finished size | Required length | From stock |
|---|---|---|---|---|
| Side panel A | 1 | 36 x 12 x 0.75" | 36" | 1x12, 8ft |
| Side panel B | 1 | 36 x 12 x 0.75" | 36" | 1x12, 8ft |
| Top shelf | 1 | 36 x 12 x 0.75" | 36" | 1x12, 8ft |
| Bottom shelf | 1 | 24 x 12 x 0.75" | 24" | offcut from side panels |
| Fixed shelves | 3 | 36 x 6 x 0.75" | 36" | offcuts |
| Back panel | 1 | 36 x 12 x 0.5" | 36" | scrap |

### Step 3: Use the optimizer

The cut-list tool (site/cutlist.html) takes the inventory + parts list and produces an optimized layout. It arranges cuts so that:
- No piece is cut more than once.
- Offcuts become usable for other parts.
- Waste (scrap) is reduced by ~15%.

Run it before finalizing. If you cannot run it offline, use the template at site/templates/cutlist-template.html.

### Step 4: Record the final list

Print or save the output as "Cut List - [Project Name].pdf". Attach it to your build day checklist.

## Common mistakes

- Buying extra lumber instead of cutting exactly.
- Ignoring offcuts; they are often the cheapest material.
- Not matching part lengths across joints.

## Example output (simplified)

```
Project: 5-shelf bookcase
Inventory: 6 pine 2x4s (12"), 3 pine 1x12s (8ft), 2 scrap 1x12s
Parts: 2 sides, 1 top, 1 bottom, 3 fixed shelves, 1 back panel, 12 pins
Optimized cuts:
  Row 1: 2 sides @ 36"
  Row 2: 1 top @ 36"
  Row 3: 1 bottom @ 24" (from row 1 offcut)
  Row 4: 3 fixed shelves @ 36" (from rows 1-2 offcut)
  Row 5: 1 back panel @ 36"
Total waste: 4 sq ft
```

This guide turns scattered notes into a real, printable cut list you can follow on any saw.
