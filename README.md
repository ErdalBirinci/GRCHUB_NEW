# GRCHub

**From first principles to GRC Master in 24 weeks.**

GRCHub is a fully English, gamified learning platform for Governance, Risk & Compliance
(GRC). It takes a complete beginner to professional level over a 6-month programme of
lessons, playable story-mode labs, checkpoint quizzes and arcade mini-games — wrapped in
XP, streaks, badges, ranks, sound and certificates — plus a curated library of 51 public
GRC documents and a complete admin console for running the platform.

> **Demo build** — everything persists in `localStorage` (with a swap-in HTTP adapter for a
> real backend), payments are simulated and nothing is charged. Reset the dataset any time
> from the learner Profile or the admin Settings page.

## Quick start

```bash
npm install
npm run dev      # → http://localhost:5173 (Vite picks the next free port)
npm run build    # production build → dist/
npm run preview  # serve the production build
npm run test     # unit tests (Vitest)
```

### Demo accounts

| Role    | Email               | Password    | Shortcut                          |
| ------- | ------------------- | ----------- | --------------------------------- |
| Learner | `demo@grchub.io`    | `demo1234`  | `http://localhost:5173/?demo=learner` |
| Admin   | `admin@grchub.io`   | `admin1234` | `http://localhost:5173/?demo=admin`   |

The `?demo=` query parameter auto-signs-in the matching demo account (development
convenience only — guarded by `import.meta.env.DEV`). Handy QA parameters:
`?theme=dark` forces the dark theme, and labs accept `#/app/practice/lab/<id>?stage=play&ch=3`
to deep-link straight into a chapter.

## The programme

**6 levels · 36 lessons · 24 weeks** (one month per level), each level = 6 lessons +
1 checkpoint quiz (12 questions, 75 % to pass). Passing a level awards its **badge**, a
numbered **certificate** (credential id, publicly verifiable) and 300 XP.

| # | Level                   | Weeks  | Rank you earn           |
| - | ----------------------- | ------ | ----------------------- |
| 1 | GRC Foundations         | 1–4    | GRC Explorer            |
| 2 | Risk Management         | 5–8    | Risk Scout              |
| 3 | Compliance Intelligence | 9–12   | Compliance Practitioner |
| 4 | Governance & Controls   | 13–16  | Control Specialist      |
| 5 | Audit & Assurance       | 17–20  | Assurance Strategist    |
| 6 | GRC Leadership          | 21–24  | GRC Master              |

New learners can take the **placement test** (6 questions, ~2 minutes) which recommends the
level to start at — no XP at stake, retakeable, stored on-device.

Alongside the lessons: **18 story-mode labs** (3 per level — each is a playable mission:
cinematic briefing → character dialogue → decision & mini-game chapters (classify, match,
sequence, document inspection) → written final report → scored debrief with stars, hearts
and a model answer), **12 arcade mini-games** (2 per level, e.g. Heat-Map Hero, Obligation
Blitz), **6 checkpoint quizzes** (72 questions with per-answer explanations and a per-topic
results breakdown), quick checkpoints inside every lesson, and a **51-document GRC
Library** of curated public standards, regulations and guides.

Lessons are visually rich — every lesson mixes prose with diagram blocks (process flows,
comparison columns, stat strips, matrices, timelines, pyramids, callouts and quotes) and
a sticky reading-progress bar.

## Feature map

**Learner app** (`#/app`)

- **Journey** — current-level hero, 24-week map, stats, latest badges, leaderboard preview, activity feed
- **Learn** — curriculum browser + lesson reader (objectives, icon-led sections, rich visual blocks, reading progress, quick checkpoint, key takeaways, glossary, next-lesson nav)
- **Practice** — checkpoint quizzes (per-question rail, explanations, topic breakdown), story-mode labs with per-level cover art and character art, mini-game arcade
- **Library** — 51 curated public GRC documents: original summaries + takeaways, official source links, category/level/free filters, 5 guided study paths, +15 XP per document studied
- **Badges** — 12 badges, four rarity tiers, filterable shelf + detail modal
- **Certificates** — printable certificates with credential ids, verify + copy-link actions
- **Leaderboard** — podium + full XP table (you are highlighted)
- **Profile** — account, membership & billing history, level progress, activity, appearance (light/dark) and sound-effects toggles, demo reset

**Story missions** (the labs)

- Mission briefing with contacts, objectives and final deliverable
- Chapter track HUD: one icon tile per chapter showing its type (story / decision / classify / match / sequence / inspection / report), hearts, floating score popups
- **Autosave checkpoints** — leave mid-mission and the briefing offers "Resume" at the exact chapter
- Wrong calls cost a heart: screen-edge pulse, shake, sound; clearing a chapter bursts confetti
- Synthesized sound effects throughout (WebAudio, no audio files) with a global toggle
- Screen-reader `aria-live` narration of progress ("Wrong call. 2 hearts left.")

**Public pages**

- **Landing** — hero, interactive "Try a mission" demo (play the first chapters without signup), curriculum, rewards, pricing
- **Credential verification** — `#/verify/<ID>` confirms any issued certificate publicly (holder, rank, score, date, print)

**Admin console** (`#/admin`, role `admin` only)

- **Overview** — MRR, active subs, churn, completion, certificates; revenue/signups/activity charts, level funnel
- **Users** — 186 seeded accounts; search, filter, sort, CSV export, full detail drawer — suspend, cancel, comp, grant XP, reset progress
- **Subscriptions** — plans, invoices, churn risk
- **Content** — a working mini-CMS: edit lessons (title/summary/XP), quiz questions (prompt, options, correct answer, explanation) and labs (title/deliverable/XP/scenario) with search, "Edited" badges and per-item *Restore original*; edits persist via the content-override layer
- **Certificates** — every issued credential, verification ids
- **Gamification** — XP rules, badges, ranks, daily quests
- **Announcements** — publish/pin banners shown on learner dashboards
- **Settings** — pricing, brand copy, maintenance mode, leaderboard/daily-quest switches, demo-data reset

## Tech

- **React 19 + Vite 6 + TypeScript** (strict), route-level **code splitting** (`React.lazy`)
- **Tailwind CSS v4** — design tokens in `src/index.css` (navy + flame orange, Apple-style surfaces) with a full **dark theme** (class-based token remap) and print styles
- **Motion** (`motion/react`) + **lucide-react** + **canvas-confetti**
- **react-router-dom** (`HashRouter` — works from any static host) + branded 404 + app-level error boundary
- **PWA-ready**: web manifest, generated icons, production-only service worker (stale-while-revalidate), SEO/OG/JSON-LD metadata
- **Accessibility**: skip-to-content link, `aria-current` navigation, `aria-live` game feedback, visible focus rings, `prefers-reduced-motion` honoured everywhere
- **Persistence adapter** (`src/store/persistence.ts`) — localStorage by default; set `VITE_API_URL` (+ optional `VITE_API_TOKEN`) to hydrate/put/delete against a real state API with zero store changes
- Hand-rolled SVG charts (no chart library)
- No backend: `src/store/StoreContext.tsx` seeds ~186 deterministic accounts (mulberry32, fixed seed)
  into the persistence adapter

## Project structure

```
src/
  App.tsx              # lazy routes, auth guards, error boundary, 404
  main.tsx             # entry, preferences boot, MotionConfig(reducedMotion="user")
  index.css            # tokens, dark theme, components, game-feel + a11y/print rules
  types.ts             # domain model (LessonVisual, LabStory scenes, LibraryDoc…)
  data/                # curriculum, quizzes, labs, games, badges, library, seed, stories/
  store/               # StoreContext (state, XP, badges, certificates) + persistence adapter
  lib/                 # helpers (audio SFX engine, preferences, format, cn)
  components/          # UI kit + ContentBlocks + mission/ (story engine: StoryMission + scenes)
  views/               # learner app (Landing, Auth, Home, Learn, Practice, Verify, Placement…)
  admin/               # admin console (Overview, Users, Billing, Content CMS…)
tests/                 # Vitest unit tests (store rules, story data integrity)
```

## Accessibility notes

- `MotionConfig reducedMotion="user"` — OS reduced-motion preference is honoured; confetti
  respects it too (`disableForReducedMotion`)
- Content reveals use CSS animations (not JS observers), so nothing is ever left
  invisible in background tabs, prints or automated captures
- Skip-to-content link, labelled icon buttons, `aria-current` nav state, `aria-live`
  feedback in games and missions, visible `:focus-visible` rings app-wide
- Print styles strip chrome and force-reveal content (certificates print cleanly — even
  from dark mode)
