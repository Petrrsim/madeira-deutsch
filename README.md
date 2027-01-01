# InselDeutsch

A personal German refresher for a returning B1 speaker who guides tuk-tuk and jeep tours in Funchal, Madeira. English explanations, useful German, and a little practice every day.

## The app

- **48 lessons in twelve chapters**, from welcoming your first guests to telling a connected story about the island.
- **240 vocabulary entries**, each with an example, an English translation, and noun articles and plurals where applicable.
- **96 practical phrases and 48 guided guest conversations**, with more than 400 reviewed answer alternatives.
- **Eleven tour phrasebooks**: nine based on [TukTuking's routes](https://www.tuktuking.pt/tours): Funchal City and Old Town, Old Town and Farmers Market, Monte Toboggan and Old Town, Botanical Garden, Monte Palace, Câmara de Lobos, Cabo Girão, Garajau and Cristo Rei, and Eira do Serrado and Nuns Valley. Plus two Safari Madeira jeep routes (West and East).
- A choice of daily XP goals, progress levels, milestones, a daily streak, and a spaced review queue.
- Typing, multiple choice, sentence building, a searchable wordbook, saved cards, and CSV vocabulary export.
- A responsive desktop and mobile layout, an iPhone Home Screen icon, and complete offline lessons after the first successful online download.
- Session resume, automatic local saving, and JSON progress export/import.

Everything is text. The app has no audio, microphone, ads, account system, tracking, paid API, runtime dependency, or build step.

## Run locally

Use a recent browser and serve this directory:

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`. ES modules and service workers need an HTTP server; opening `index.html` directly from the file manager is not the supported way to run the full app.

The optional standalone HTML edition, when supplied alongside this package, works as a local desktop preview. Installable and offline web-app features require the hosted edition over HTTPS.

## Publish on GitHub Pages

1. Create a repository named `madeira-deutsch` (or any name you prefer). Public repositories are the straightforward option for free GitHub Pages hosting. If using a private repository, check your GitHub plan's Pages availability.
2. Put **the contents of this directory** at the repository root on the `main` branch. In particular, `index.html` must be at the root rather than inside another `madeira-deutsch` folder. Include `assets`, `data`, `js`, the manifest, service worker, CSS, and `.nojekyll`.
3. In the repository, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select **main** and **/(root)**, then **Save**.
5. Wait for the Pages deployment to finish. Open the exact address shown by GitHub.

No package installation or GitHub Actions workflow is required. All app paths are relative and support a GitHub Pages project subdirectory.

The site and its learning content are public when published through public Pages. Your answers, name preference, and learning history remain in your browser's local storage; the app does not upload them to GitHub. GitHub handles ordinary hosting requests under its own policies.

## On iPhone

1. Open the **published app address in Safari**.
2. Tap **Share** (under **More** in some Safari layouts), then **Add to Home Screen**.
3. Leave **Open as Web App** enabled if that option appears, then tap **Add**.
4. Open the new InselDeutsch icon while online and check **Settings → Your iPhone companion** for the offline-ready message.

You can then practise the downloaded lessons without a connection. External source links still require internet. iOS can remove website storage; keep an occasional exported backup.

On Mac, use the same published address in a current browser. Supported Safari versions also offer **File → Add to Dock**.

## A good daily routine

1. Spend a few minutes on cards due in **Review**.
2. Complete the next lesson in **Learn**. You can study the five words first or go directly to the exercises.
3. Before driving, open **Tour practice** for the route you are guiding. Read the pocket script and practise a guest reply.

There are no locked chapters. Jump to a relevant tour whenever you need it. The course is designed as 48 daily steps, but progress is self-paced.

## Answers and learning progress

This is a **curated course with a finite answer checker**, not a generative AI chat service. Guided replies use an English cue and accept prepared German variants. A natural paraphrase outside those variants may still need comparing with the model answer.

- Capitalisation, repeated spaces and punctuation are ignored.
- German keyboard forms `ae`, `oe`, `ue`, and `ss` are accepted for `ä`, `ö`, `ü`, and `ß`.
- Articles and meaning still matter. A misspelling receives feedback rather than a false mastery award.
- Correct unhinted answers earn 10 XP; correct hinted practice earns 5 XP; a lesson's first completion adds 25 XP. Repair exercises do not award extra XP.
- Recognition exercises earn practice XP but do not advance independent recall.
- Typed recall schedules a card at intervals of 1, 3, 7, 14 and 30 days. Hints and mistakes return it to today's review. Multiple repetitions in the same day do not count as separate days of recall.
- A vocabulary word is marked remembered after three successful independent recall days. These app milestones are not language proficiency certification.
- Streaks and reviews follow the **Atlantic/Madeira** calendar date, including daylight saving time.

## Move between iPhone and Mac

Progress is separate on each browser/device. The Safari Home Screen app may also have separate storage from a normal Safari tab. There is **no automatic cross-device sync**.

Use **Settings → Export progress** on the device you last studied on. Transfer the JSON file with AirDrop, Files, or another method of your choice, and choose **Import backup** on your other device. The import preview asks before replacing that device's progress. It does not merge two histories. Export before clearing website data, changing devices, or resetting the app.

The wordbook's **Export word list** downloads a separate CSV containing the curriculum, suitable for Sheets or Excel. It is not a progress backup.

## Maintaining the app

| File | Purpose |
| --- | --- |
| `index.html` | Entry point, metadata, icon and manifest links |
| `styles.css` | Responsive desktop, phone, standalone and print layouts |
| `js/app.js` | Interface, lesson flow, guided conversations and backups |
| `js/engine.js` | Answer checking, review schedule, streaks and validated state |
| `data/course.js` | Original lessons, vocabulary, scripts and source URLs |
| `sw.js` | Scope-isolated, versioned offline cache |
| `manifest.webmanifest` | Home Screen installation metadata |
| `assets/` | Original app icons |
| `tests/` | Learning-engine and curriculum integration checks |

When changing any cached app file, **bump `VERSION` in `sw.js`**. The app downloads the new complete version and offers an update in Settings. It does not interrupt an active lesson to activate an update. Accepting an update saves the current session first.

Keep card and lesson IDs stable when correcting content. If adding a new static asset or module, add it to the service worker's shell list.

Run the dependency-free checks with a recent Node.js:

```bash
npm test
```

The optional browser smoke test requires Playwright and its supported browser runtime. See the browser test file for prerequisites if it is included. Real-device Safari testing is still the best check for the specific iOS version in use.

## Content sources

Version 1.4 adds two Safari Madeira jeep-tour chapters (lessons 41–48) with West and East guiding scripts. Actual stops, access and sequence may change with conditions.

The 1.3 island-stories expansion adds lessons 29–40 without renumbering the original lessons or cards: local food and drink, weather, biodiversity, levadas, history, development and the Atlantic. Additional bilingual guiding notes are attached to relevant existing tours. Update all devices before studying the new lessons, so older offline app versions do not filter out unfamiliar card IDs during cloud synchronization.

The app's **Settings → Made for your real tours** lists the route and tourism sources. Each tour also links to the operator's original route page. Historical/place facts were checked in December 2026. Example plans and meeting points are language exercises; adapt them to the actual excursion. Verify current access, prices, opening times and operating arrangements with the operator before guiding.

InselDeutsch is a personal learning project and is not an official TukTuking product or a Duolingo affiliate.

## Cloud synchronization

Configured for the user's Other Supabase project. The migration `insel_deutsch_private_progress` creates a dedicated per-user table with RLS and no anonymous access. `js/sync-config.js` contains only the publishable browser key. In Supabase Authentication > URL Configuration, set the Site URL and allow redirect URL `https://petrrsim.github.io/madeira-deutsch/` for account confirmations. Confirm your email, then sign in manually. Sign in on the laptop first to upload existing progress. Sign in on the phone with the same account. Synchronization runs on focus, connectivity restoration, periodic checks and progress changes. The app preserves offline progress; concurrent edits pause synchronization and require choosing a version after backing up the other. In-progress sessions are device-local. Local exports remain available.
