# Tab icons

One family for the studio and its tools: a navy tile with the tool's own mark in mist, slate and gold.

- Studio home: the Close the Loop C mark, redrawn heavier so it reads at 16 px.
- Viable System Explorer (`pan0sp/VSM`): Beer's column (gold metasystem square over stacked operations, environments to the left), since Dec 2 2026; also its studio switch icon.
- Business Model (`pan0sp/FBC`): the canvas-contexts mark from its header, in the studio's colours.

Each tool serves `favicon.svg`, `favicon.ico` (16, 32 and 48 px) and `apple-touch-icon.png` (180 px) next to its page.

To redraw them, edit `gen.js`, then from this folder:

```
node gen.js && node render.js && for k in studio vsm model; do node ico.js $k.ico $k-16.png $k-32.png $k-48.png; done
```

and copy `<k>.svg`, `<k>.ico` and `<k>-apple-touch-icon.png` to each tool as `favicon.svg`, `favicon.ico` and `apple-touch-icon.png`. Outputs are not kept here.
