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

## Iteration 3 (2026-12-13)
- Library 107 → 192 exercises (Bayesian curl, reverse-grip bench/row/pulldown/curls, horizontal machine bench, decline, traps, forearms, brachialis, adductors, more core)
- New muscle groups (traps, forearms, brachialis, adductors) built into all splits; exercise cap per session 45:5 / 60:7 / 75:8 / 90:9; existing plans auto-rebuilt once (v2 migration)
- Auto warm-up sets (W) on first exercise per primary muscle (40/60/80% for compounds, 50% for isolation)
- New workout panel at the bottom of the screen: large rest timer, then log next set (weight/reps steppers + RPE), at end of exercise "Add set" / "Next exercise" (picks first set of next exercise); starts on set 1
- Arm drawn with an outline so it's visible when it crosses the body
- Custom exercises (create/delete), per-exercise notes, "Watch demo videos" (YouTube search link), training reminders as a repeating calendar file (.ics) + training-day banner

## Iteration 4 (2026-12-15)
- New header per user image: green rounded dumbbell mark, italic "LIFT LOG", tagline TRAIN · TRACK · PROGRESS; favicon + PWA icons regenerated
- Lock-screen alerts (Settings toggle): notification when rest starts (with ready time) and when it ends (vibrate, stays until tapped); exact timer even off-screen; SW notificationclick focuses app
- Body weight trend chart with 1M/3M/6M/1Y/All, now/change/average, delete entries
- Samsung Health import from its "Download personal data" CSV export (weight + exercise sessions; choose session types). No live sync possible from a web app; Samsung exports no set data
- Progress → History: month calendar (workout name / Skip / Rest labels), day panel, edit any workout (name, date, minutes, sets, add/remove exercises), log a past workout on a rest day
- Home hero: ‹ › to move between plan days; plan page "Make next"; hero exercise cycles every 5s with fade
- Plan edits persist (hint shown); workout changes are session-only (hint shown)
- Diagram fixes: proper incline, decline, incline fly and leg press figures; tools now match equipment (dumbbells/kettlebell/cable/none)
- Finished workouts store only completed sets

## Iteration 5 (2026-12-15)
- Live PR detection: big congratulations popup with animated trophy + confetti; gold "PR" badge on the exercise card; PRs stored per set
- Implement modes per exercise (dumbbell/kettlebell/cable/machine/band): "2 dumbbells / 2 cable stacks" (weight each, total shown, volume ×2), "Single arm/leg" (reps per side, volume ×2), "One weight"; smart defaults (dual-cable flys, crossovers, Y-raises etc.), preference remembered
- Header logo follows accent colour
- Theme: Auto (follows system) / Dark / Light; 6 dark + 5 light background palettes
- New anatomical heat map (front/back, colour per muscle like reference image) + Recovery mode (Fatigued / Recovering / Ready with hours)
- PR board screen, Save workout as plan day (in workout + summary), Body measurements (7 types, trend chart)

## Iteration 6 (2026-12-22)
- Heat map redrawn: realistic grey anatomical silhouette (front/back) with shaded, glossy colour-coded muscles (closer to user reference)
- Weekly volume targets per muscle (10–20 sets, 8–14 for beginners) with progress bars + minimum marker
- PR share card (1080×1350 PNG via share sheet or download) from PR popup
- Plate loading hint ("Each side: 20 + 1.25") in the set panel for barbell lifts
- Auto deload weeks (Off/4/6/8), start now / skip, home banner; deload sessions don't affect progression

## Iteration 7 (2026-12-22)
- Home header: library & settings buttons removed (library lives in Plan header, settings in tab bar)
- Swipeable month calendar at bottom of Home (5 months back + next month); tap a day → workout summary sheet (stats, exercises, best sets, Details/Edit) or Rest/Upcoming day (log a past workout)
- Muscle detail sheet: tap any muscle on the heat map or legend → weekly sets vs target, 6-week bar chart, recent e1RM progress per exercise, best exercises for your equipment
- Achievements: 25 tiered badges (week streak, workouts, total volume, PRs) on Home + "See all" grid; toast on unlock
- "Equipment busy? Quick alternatives" in workout exercise menu: same muscle slot, your equipment, different kit first; one-tap swap

## Iteration 8 (2026-12-22)
- Yearly recap screen (Progress → Overview, plus home banner in Dec/Jan): total lifted, workouts, hours, training days, sets, PRs, badges, workouts-per-month chart with best month, most trained muscle, favourite exercises, top lifts; year switcher; shareable recap image
- Home: separate resume box removed — hero Start button becomes "Resume" when a workout is in progress
- Home hero: exercise name caption under the animation removed

## Iteration 9 (2026-12-22)
- Monthly goals card on Home (workouts, training days, total lifted, new PRs, lift a weight for a chosen exercise) with progress rings, days left, achieved state; add/remove via sheet
- Drag-down-to-close on all bottom sheets (grab line at top, sticky) and on the PR popup
- Light theme fix for phones in system dark mode: color-scheme "only light" (meta + CSS) stops browser auto-darkening; dark/auto set color-scheme dark

## Backlog
- P1: PWA manifest + service worker for true install/offline from URL
- P1: Supersets / drop sets, RPE logging, per-exercise notes
- P2: Workout reminders, muscle-volume heatmap per week, cloud sync
