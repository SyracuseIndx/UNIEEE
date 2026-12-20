# UNIEEE: EEE Year 1 Quest

A revision game and study planner for Year 1 of Electronic and Electrical Engineering at the University of Leeds. It covers nine first-year modules:

| Code | Module | Credits |
|---|---|---|
| ELEC1701 | Introduction to Engineering Mathematics | 20 |
| ELEC1130 | Circuit Analysis and Design | 20 |
| ELEC1201 | Physics of Electronic Devices | 20 |
| ELEC1620 | Digital Electronics and Microcontrollers | 20 |
| ELEC1401 | Introduction to Communication Systems | 20 |
| ELEC1703 | Algorithms and Numerical Mathematics | 10 |
| ELEC1801 | Electronic Design Project | 10 |
| ELEC1301 | Computational Foundations of Artificial Intelligence | 20 |
| ELEC1702 | Engineering Mathematics (shares its topics with ELEC1701) | 10 |

Each module is a "world" of levels (56 in total). Every level has:

- **Notes**: a plain-English explanation (big idea, everyday picture, symbols, step-by-step method, worked example, common mistakes, self-check, English–Portuguese key words), a formula sheet, practice questions, a Cornell-style notes area, and a voiceover that reads each section aloud (uses the device's built-in voices)
- **Lab**: an interactive simulation with sliders
- **Challenge**: five randomised questions with hints and worked solutions

There are also module exams, a Year 1 final exam, a revision plan with dated deadlines (20 Dec 2026 to 18 Apr 2027), and a backup code to move progress between devices.

## Use it

Open `index.html` in any browser. It is a single self-contained file. Progress and notes are saved in that browser's local storage; use **Plan & deadlines → Back up your progress** to copy a code and restore it elsewhere.

To host it online, turn on GitHub Pages for this repository (Settings → Pages → deploy from the `main` branch, root folder).

## Printable notes

The `notes/` folder has the notes as PDFs, one per module plus one combined file.

## Editing

The app is built from the files in `src/`:

- `head.html`: page shell and styles
- `lib.js`: shared helpers (circuit drawing, plots, formatting)
- `w1.js` to `w8.js`: one file per module (`w8.js` holds ELEC1301 and ELEC1702) (levels, labs, question generators)
- `x1.js` to `x3.js`: the detailed explanations shown in the Notes tab and the PDFs
- `app.js`: game logic, plan and deadlines, saving

After editing, run `./build.sh` to regenerate `index.html`.

`tools/` holds the page template used to print the PDF notes.

Topics follow the University of Leeds 2026/27 module catalogue. This is a personal study aid, not an official University resource.
