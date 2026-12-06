# Caretline Typing Lab

Open `index.html` in a browser. No server, install or backend is needed.
`python3 build.py` bundles everything into `dist/typing-trainer.html`.

| File | Contents |
|---|---|
| `js/core.js` | storage, per-key statistics, audio, word list |
| `js/keyboard.js` | on-screen keyboard, finger guides, heatmap |
| `js/fx.js` | combo counter, heat gauge, tiers, hit-marker |
| `js/typer.js` | word-stream typing engine and caret |
| `js/practice.js` | Classic Test (with results chart) and Adaptive Practice |
| `js/code.js` | Code Typer: snippets, highlighter, minimap |
| `js/syllabus.js` | Academy curriculum data: `CL.syl[lang].S = [[chapter, difficulty, [[title, intel, code, output, preview]]]]` |
| `js/academy.js` | Academy UI: syllabus explorer + filter, intel banner, Try It panel, XP ranks, symbol stats |
| `js/rain.js` | Word Rain |
| `js/layout.js` | Layout panel: interface, text and keyboard zoom; keyboard, explorer and output-pane placement; drag splitters |
| `js/app.js` | mode switching, input capture, sizing |

## Rules the app uses
- **Academy:** a module counts as cleared only when typed with zero uncorrected errors. Each module unlocks after the previous one. Progress and per-symbol accuracy save in `localStorage` (`caretline.acad2`, `caretline.syms`).
- **Key confidence:** speed against the target WPM, weighted by rolling accuracy and sample count. Full confidence needs the target speed, 95% accuracy and 10 or more presses.
- **Unlocking:** Adaptive starts with E N I A R L and adds one letter per lesson once every unlocked letter has reached full confidence.
- **WPM:** correctly typed characters / 5 / minutes. **Consistency:** 100% minus the variation in raw per-second speed.
- **Layout:** finger guides and key positions assume US QWERTY.
- **Layout:** the Layout button (top right) sets zoom and placement for every mode. Settings save in `localStorage`; Reset layout restores defaults. Interface zoom uses CSS `zoom`, so it needs a current Chrome, Edge, Safari or Firefox 126+.
- **Drag & size:** the Drag & size button in the top bar lets you move nearly every block (nav, buttons, stats, options, key meters, results, explorer, output pane, keyboard, editor, typing box, rain field) by its tab. Corner grips resize the editor, explorer, output pane, results and rain field, and zoom everything else. Double-click a tab to reset that panel, and Esc to finish.
