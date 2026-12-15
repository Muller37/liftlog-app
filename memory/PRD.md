# Lift Log — PRD

## Original problem statement
Create the best weightlifting app possible. Make it modern, clear and user friendly. Include all common recommended plan types with recommended exercises and make it customisable to include free weights, machines and cables with differing attachments. It should have the ability to ask for details such as training frequency and personal details to develop plans to suit a required outcome such as fat loss, hypertrophy etc. it should be able to record the exercises, sets and reps completed and use the information to facilitate progressive overload to improve strength and muscle size. It should have a recommended rest timer between sets and animated diagrams of the exercises with a brief description of how to complete and equipment needed. Look at other workout apps and incorporate features to make it the best it can possibly be. Include a backup and restore option. Include menus and home screen, settings menu, ability to change colours and theme, app should be called lift log and have a modern logo. Build it in html for now

User choices: single self-contained HTML file with on-device storage; kg default (lbs option); JSON file + copy/paste code backup; dark theme with accent picker + light mode. Extra: include Push/Pull/Legs/Full Body 4-day split; option to skip a session; clear & concise; back button/gesture returns to previous screen; back twice to exit; link to open in browser.

## Architecture
- Single file: /app/frontend/public/liftlog.html (vanilla JS, CSS, inline SVG). Data in localStorage key `liftlog_v1`.
- React App.js just redirects `/` → `/liftlog.html`. No backend used.

## Implemented (2026-12-13)
- Onboarding wizard: profile, experience, goal (6), days/week, session length, equipment + cable attachments, split choice with recommendation
- 11 splits incl. Push·Pull·Legs·Full (4-day), Upper/Lower, PHUL, Full Body ×2/×3, 5×5, PPL ×1/×2, Body part, Arnold, Fat-loss circuits; auto exercise selection by equipment
- 107 exercises with animated stick-figure diagrams, how-to, equipment, muscles; library with search & filters
- Plan editor: rename day, sets/rep range/rest steppers, reorder, swap (same-movement alternatives first), add/remove
- Workout logger: previous column, auto-filled suggested weights, tick sets, add/remove sets, warm-up ramp, swap/add mid-workout, resume later, elapsed timer
- Progressive overload (double progression + auto deload), PR detection (e1RM), summary screen
- Rest timer (auto-start, ±15s, skip, sound, vibrate), keep screen awake
- Skip session; history (view/delete); progress: overview stats, weekly volume, 12-week heatmap, PRs, per-lift e1RM chart, body-weight log, calorie/protein targets
- Plate calculator, 1RM calculator
- Settings: dark/light, 8 accents + custom colour, kg/lb, rest adjustment, toggles, backup file/code, restore file/code, open in browser, download app file, erase data
- History-based navigation: back button/gesture pops screens/sheets; double-back to exit at root

## Iteration 2 (2026-12-13)
- Rest timer fixed (no flicker: DOM built once, only text/progress update); shows "Next: exercise · set"
- Animations: thick torso/limbs, joints, feet, neck, back arm/leg depth, faded end-pose ghost, dotted weight path, better barbell/dumbbell/kettlebell/cable handle; slower 3.2s cycle
- Installable app: liftlog.webmanifest, sw.js (offline cache), PNG icons, Install button
- Supersets (pair with next, no rest between), set types W/D (warm-up/drop), RPE per set feeding overload logic (easy → double jump, max effort → hold)
- Weekly muscle map (front/back) on home + progress

## Backlog
- P1: PWA manifest + service worker for true install/offline from URL
- P1: Supersets / drop sets, RPE logging, per-exercise notes
- P2: Workout reminders, muscle-volume heatmap per week, cloud sync
