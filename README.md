# Angular Upgrade Showcase — AngularJS 1.8 → Angular 21

A small, original "support tickets" app written twice: once in **AngularJS 1.8** (`legacy/`) and once in **Angular 21** (`modern/`) with standalone components, signals, built-in control flow and OnPush. Purpose: show clients exactly how a legacy module is translated, piece by piece.

**Status (2026-12-13):** `modern/` builds (`ng build`, 207 kB initial, 57 kB transferred) and passes 7 unit tests (`ng test`, Vitest). `legacy/` is reference code and is not part of the build.

## Run
```
cd modern
npm install
npx ng serve      # http://localhost:4200
npx ng test --watch=false
```
Open `legacy/index.html` in a browser to compare behaviour.

See **MIGRATION.md** for the mapping and decisions.

> Original code written for this portfolio — not taken from any employer or client project.
