# Chicken Square App

A dark-themed, local, client-side web application for backyard chicken owners to triage symptoms and learn about common flock issues.

## Setup Instructions

Since this app is built purely with Vanilla JavaScript, HTML, and CSS, **no additional software or build tools** are required to run it.

1. Open this directory in your file explorer.
2. Locate the file named `index.html`.
3. **Double-click** `index.html` to open it in your default web browser (such as Google Chrome, Safari, or Firefox).
4. The application will start immediately. 

*Note: The application uses LocalStorage to keep track of your history. This data stays entirely on your local machine and browser.*

## Features
- **Symptom Checker**: A 2-step wizard analyzing bird type, age, symptoms, and duration.
- **Triage Engine**: Evaluates inputs to rank the concern as Emergency, Urgent, Monitor, or Routine.
- **Supportive Care Guidelines**: Provides immediate steps for stabilizing the chicken before vet care. 
- **Library/Education**: Easy-read cards regarding Common Concerns, Brooder Basics, Flock Safety, and Normal versus Abnormal signs.
- **History**: Keeps track of prior checks you've run for easy access to past results.
- **Printable Reports**: Generates clean, printer-friendly summary pages of your triage results to bring to a veterinarian.

## Modifying Logic
To add or adjust symptoms, triage rules, or educational content, open `data.js` in a text editor. All logic and text are clearly marked in JSON-like structures that can be customized without needing to write complex code.

### Triage Logic
The core triage engine can be found in `data.js` under `evaluateTriage(selections)`. Simply add or adjust conditional logic (`if (selections...)`) to trigger Emergency or Urgent alerts as you see fit based on new symptoms.

*App by Dakota Boehmer*
