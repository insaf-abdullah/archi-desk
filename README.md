# Archi Desk

A private, offline-first workspace for architecture students: projects and phases, critiques and the corrections that come out of them, deadlines, skills practice, focus time, reading, goals and habits, and a record of the work at the end.

No account. No server. Everything is stored in your own browser.

**Live:** https://insaf-abdullah.github.io/archi-desk/

---

## What it is

Archi Desk is a single-page app that runs entirely on the device it is opened on. There is no backend, no sign-up, and no analytics. The first screen asks for a name, academic level, year and term dates, then hands you the desk.

The interface is English with an Arabic switch. Switching to العربية flips the whole layout to right-to-left and translates the navigation, the shared actions and the body copy of Home, Projects, Tasks, Calendar and Critiques. The remaining modules are still English inside; see **Known limitations**.

## Install it like an app

1. Open the live link on your phone or laptop.
2. **iPhone / iPad (Safari):** Share → *Add to Home Screen*.
3. **Android (Chrome):** menu → *Install app* (or *Add to Home screen*).
4. **Desktop (Chrome or Edge):** the install icon in the address bar.

After the first load the app works offline: a service worker keeps the shell and code cached, and your records never leave the device.

## Your data lives in this browser only

This is the honest part, so it comes before anything else.

- Records are stored in **IndexedDB**, in the browser you are using, on this device.
- **Clearing site data, clearing your browser's cache or storage, using private/incognito mode, or "clearing history" with site data included will erase everything.** So will uninstalling the browser.
- Data does not follow you to another browser, another device or another person's phone.
- There is no cloud copy and no account to recover from. **The backup file is the only copy you can keep.**

So: use **Backup & data → Back up my data** regularly, and keep the JSON file somewhere real (Drive, iCloud, email to yourself). Restoring it on another device brings everything back. *Merge* keeps what is there and adds what is missing; *Replace* overwrites records with the same id.

## What is inside

| Area | What it does |
| --- | --- |
| Home | Today, the next deadline, today's tasks, focus and streak counts, a one-tap start to the day |
| Projects | Projects with typed phase templates (residential, commercial, cultural, educational, urban, landscape, interior, research, competition), progress, board, timeline, notes, portfolio documentation |
| Tasks | Everything open, by today, next 7 days, overdue, all open, completed; per-task due date, estimate, category, priority, project |
| Calendar | Month, week, day and agenda views of events, submissions, task deadlines and project deadlines, each tagged by kind |
| Focus timer | Focus, short break, long break and stopwatch blocks, optionally linked to a project or task; only finished or stopped blocks are logged |
| Critiques | Reviews with what worked, what did not and your reflection; each review produces corrections with priority and follow-up; lessons learned |
| Skills | Skills by category with practice logging and a self-set level |
| Reading | Titles, status and notes for what you read |
| Theory | Topics and progress for history and technology courses |
| Language | Daily practice minutes, not lessons |
| Goals & habits | Monthly goals counted in units you log, and daily or weekly habits with streaks |
| Portfolio | Documentation per project: brief, concept, process, final, reflection |
| Progress | The month in numbers, counted from your records only, with no scores or comparisons |
| Archive | Finished and archived projects with their record |
| Submissions | Hand-ins with checklists and status |
| Backup & data | JSON backup and restore, CSV exports, storage usage, delete-all |
| Settings | Name, level, degree, university, year, term, week start, theme, language |

## How it is built

- **No framework, no build step, no dependencies.** Plain ES modules, HTML and CSS served straight from the repository.
- `index.html` — shell, boot state, inline critical CSS
- `app/app.js` — router, render loop, theme, navigation
- `app/store.js` — in-memory dataset with write-through, settings, string table (English + Arabic)
- `app/db.js` — IndexedDB open/migrate, CRUD, export, validation
- `app/model.js` — derived data: progress, deadlines, urgency, streaks
- `app/ui.js`, `app/forms.js`, `app/parts.js` — components, form builder, shared markup
- `app/timer.js` — focus timer state machine
- `app/i18n-ar.js` — Arabic body copy for the five translated modules
- `app/views/*.js` — one module per screen
- `sw.js` — offline cache; network-first with a cache-busting fetch so a deploy reaches the app on the next load
- `.github/workflows/pages.yml` — publishes to GitHub Pages on every push to `main`

Typography uses the system serif and sans stacks rather than webfonts, so the app has no network dependency at all. Palette: warm ivory, charcoal ink, sand and muted olive.

## Running it locally

Because it is a static app, any static server works:

```bash
git clone https://github.com/insaf-abdullah/archi-desk.git
cd archi-desk
python3 -m http.server 8080
# open http://localhost:8080
```

Opening `index.html` straight from the filesystem will not work: ES modules and the service worker need an origin.

## Testing report

Tested on the deployed build at https://insaf-abdullah.github.io/archi-desk/ in a 390×844 phone viewport, in the cloud browser, driving the real interface.

- **Routes rendering without console errors (17):** home, projects, tasks, calendar, focus, submissions, critiques, reading, theory, skills, language, goals, portfolio, progress, archive, backup, settings.
- **Flows exercised end to end:** onboarding (name, level, year, term dates) → dashboard; create a project from an 8-phase template; add a task with a due date; complete it; record a critique and a correction; add a skill and log 45 minutes of practice; run the focus timer and stop it; add a goal and advance it; add a habit and mark it; export a JSON backup and restore it with Merge; switch to Arabic and back.
- **Fixed during testing:** the boot overlay stayed on top of the app and swallowed every tap; view event handlers were re-bound on each render, so one tap could write several records (four focus sessions, thirteen habit logs); new projects were saved without a status, so they disappeared from the Active filter and showed `NaN%` progress; the calendar ignored task due dates.

## Known limitations

- **Storage is per browser and can be lost.** See the section above. Back up.
- **Arabic is partial.** Navigation, shared actions and the body copy of Home, Projects, Tasks, Calendar and Critiques are translated; Reading, Theory, Skills, Language, Goals, Portfolio, Progress, Archive, Submissions, Focus, Backup and Settings are English inside (their labels and layout are RTL-ready, the copy is not translated yet).
- **No sync.** Two devices mean two separate datasets, joined only by exporting and importing a backup.
- **Dates are local to the device** and are not synced to any timezone service.
- **No file storage.** Portfolio documentation stores text, not images; images stay in your browser or in your own files.
- **No print or PDF export** beyond the CSV exports in Backup & data.

## Free to run

Everything here uses free tiers: GitHub Pages for hosting, a public repository, and no paid services, domains or subscriptions.
