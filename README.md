# Neo CGPA Calculator

A Neo-Brutalist web-based CGPA and SGPA calculator built with HTML, CSS, and vanilla JavaScript.

## Features

- **Normal Mode:** Add or delete semesters and subjects, enter credit hours and letter grades, and view live per-semester **SGPA** alongside your **Current CGPA**.
- **What If Mode:** Simulate future semesters by entering total credits and expected SGPA (`0.00`–`10.00`) to preview your projected **Target CGPA**.
- **Responsive UI:** Works across desktop and mobile viewports with zero external build dependencies.

## Grading Scale

| Grade | Grade Points |
| --- | --- |
| O | 10 |
| A+ | 9 |
| A | 8 |
| B+ | 7 |
| B | 6 |
| C | 5 |
| F | 0 |

## Getting Started

No installation or build step is required:

1. Clone the repository:
   ```bash
   git clone https://github.com/Haseeb-Rahaman/cgpa-calculator.git
   cd cgpa-calculator
   ```
2. Open `index.html` directly in any web browser (or serve the directory with any static file server).

## Project Structure

- `index.html` — Page structure, Normal/What-If mode sections, and HTML `<template>` elements
- `style.css` — Neo-Brutalist styling and responsive layout
- `script.js` — Dynamic DOM management and real-time SGPA/CGPA calculation logic
