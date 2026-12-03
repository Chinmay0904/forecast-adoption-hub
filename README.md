# Forecast Adoption Hub

**Building trust, alignment and adoption for smarter textile demand forecasting.**

Forecast Adoption Hub is a light-themed stakeholder engagement command centre for a 12-week demand
forecasting adoption programme at a Coimbatore textile manufacturer. It is a fully static React
application: every page, chart, tracker rule and export runs in the browser, with no backend,
database or external API.

> **Illustrative data notice.** All stakeholder scores, sentiment histories, feedback records,
> attendance references and tracking values in this project are realistic planning assumptions and
> demonstration data. They are **not** interview findings, verified company results, forecast
> accuracy figures or financial achievements. Targets are always displayed as targets, never as
> completed achievements.

---

## Business scenario

A Coimbatore-based textile manufacturer is introducing a demand forecasting model that changes how
production, procurement and sales plan their work. The implementation is meeting resistance —
particularly from production planners who fear losing decision-making authority.

The programme needs a structured engagement strategy: identify concerns, manage resistance,
communicate benefits, collect feedback and monitor stakeholder sentiment over 12 weeks. This
application is the command centre for that work.

## Objectives

1. Make all eight stakeholder groups, their influence, interest and attitudes visible.
2. Turn stakeholder analysis into concrete engagement plans with owners and cadences.
3. Provide a complete 12-week communication calendar and ready-to-use messages.
4. Close the loop from feedback collection to action and resolution.
5. Give the project team a working sentiment tracker with automatic intervention rules.
6. Keep reporting honest: targets and demonstration values stay clearly separated.
7. Operate entirely in the browser and deploy publicly on GitHub Pages.

---

## Main features

### 1. Executive overview (`/`)

- Six KPI cards showing **targets separately from actual or unmeasured values**.
- Live sentiment overview for all eight groups, with latest score, trend and desired attitude.
- Interactive influence–interest matrix with clickable points and a detail panel.
- Engagement priorities, upcoming calendar activities, critical risks and intervention signals.
- Every number that can be derived is calculated from the shared application data, so edits on
  other pages update the overview immediately.

### 2. Stakeholder map (`/stakeholders`)

- All eight groups with influence, interest, current and desired attitudes.
- Search plus priority, current-attitude and desired-attitude filters, with a proper empty state.
- Detailed profile modal: concerns, benefits, engagement objective, key message, channels,
  frequency, owner, feedback mechanism, desired outcome, priority rationale and sentiment history.
- Editable assessment fields with validation; deep-linkable via `#/stakeholders?focus=planners`.

### 3. Engagement strategy (`/strategy`)

- Prioritisation matrix (manage closely, keep satisfied and involved, keep informed and consult,
  maintain relationship) with the reasoning for each stance.
- Individual engagement plan for every group.
- Communication matrix: key message, channel, frequency and owner for all eight groups.
- Adaptive communication guidance for executives, operational teams, technical teams and shop floor.

### 4. 12-week calendar (`/calendar`)

- All twelve engagement activities with channel, owner, stakeholders and expected outcome.
- Week, stakeholder and status filters; timeline and week-grid views.
- Activity detail modal with a working status editor: Planned, In Progress, Completed, Delayed.
- Status changes feed the overview dashboard and completion metrics.

### 5. Message library (`/messages`)

- Five full messages for Board, Production Planners, Shop-floor Staff, Sales & Procurement and the
  yarn supplier.
- Audience filters and **working copy buttons** built on the Clipboard API with a legacy fallback.
- Bilingual shop-floor message: Tamil original, English meaning, and separate copy buttons for each.
- In-browser message editing with validation and local persistence.

### 6. Feedback centre (`/feedback`)

- Five feedback mechanisms, including the fortnightly pulse questions.
- Eight-step feedback-to-action workflow, six categories with response owners, and a
  “You said — we did” section.
- Working local feedback form with validation, owner assignment, status workflow
  (Open → In Progress → Resolved) and a filterable log.

### 7. Escalation playbook (`/escalation`)

- Three-level escalation hierarchy with triggers, owners and response times.
- Specialist routes for workforce, technical, supplier and financial concerns.
- Three full scenarios with situation, impact, numbered response steps, escalation path,
  communication principles and an interactive resolution checklist.

### 8. Engagement tracking (`/tracking`)

- Seven fortnightly checkpoints from Baseline (Week 0) to Final Assessment (Week 12).
- Working sentiment sheet: add or edit assessments, require notes depending on severity, and view
  full history per stakeholder.
- **Four automatic intervention rules**:
  1. Backward movement of at least one point → Declining, intervention recommended.
  2. Score at or below 2 → Critical resistance, review and escalation.
  3. A two-point drop → Significant decline with explanation required.
  4. Score meets or exceeds the desired attitude → Target achieved, continue monitoring.
- Stable intervention IDs prevent duplicate records on re-render or when the same checkpoint is
  re-saved.
- Intervention register with editable owner and status.
- KPIs, overall trend, individual stakeholder trend, intervention status and stakeholder risk views.
- CSV exports (assessments and sentiment history), JSON export of the full engagement record, and a
  confirmed reset that restores the original demonstration data.

### 9. Project justification (`/justification`)

- Six prioritisation criteria and a written justification for each group’s priority.
- Conflict resolution matrix with owners.
- Eight governance principles.
- Success metrics table with targets, measurement method and explicit status
  (`Not Yet Measured` or `Demonstration Value`).

---

## Eight stakeholder groups

| Stakeholder | Influence | Interest | Current attitude | Desired attitude | Priority |
|---|---:|---:|---|---|---|
| Board | 5 | 4 | Neutral | Supportive | High |
| Plant Heads | 5 | 5 | Concerned | Supportive | High |
| Production Planners | 4 | 5 | Resistant | Neutral | High |
| Sales Team | 3 | 4 | Supportive | Champion | Medium |
| Procurement Team | 4 | 5 | Concerned | Supportive | High |
| IT Team | 4 | 3 | Supportive | Champion | Medium |
| Finance Team | 4 | 3 | Neutral | Supportive | Medium |
| Key Yarn Supplier | 3 | 3 | Concerned | Neutral | Medium |

---

## Technology stack

| Layer | Technology |
|---|---|
| UI | React 18 + TypeScript (strict) |
| Build | Vite 6 |
| Styling | Tailwind CSS 3 with a light-only design system |
| Icons | Lucide React |
| Charts | Recharts |
| Routing | React Router with **HashRouter** for GitHub Pages safety |
| Persistence | Browser LocalStorage |
| Fonts | Inter Variable, bundled locally via Fontsource |
| Deployment | GitHub Actions → GitHub Pages |

No backend, database, authentication, analytics or external API is used. After assets load, the
application makes no network requests.

---

## Screenshots

### Executive overview

![Executive overview with KPI cards, sentiment list and influence–interest matrix](docs/screenshots/overview.png)

### Engagement tracking

![Sentiment tracking sheet, charts and intervention register](docs/screenshots/tracking.png)

### Stakeholder map

![Stakeholder map with filters and matrix](docs/screenshots/stakeholders.png)

---

## Installation

Requires Node.js 20 or later.

```bash
npm install
```

## Development

```bash
npm run dev
```

Vite serves the app at `http://localhost:5173/`. All pages are reachable directly through the hash
routes, for example `http://localhost:5173/#/tracking`.

Other commands:

```bash
npm run typecheck   # TypeScript, no emit
npm run build       # typecheck + production build into dist/
npm run preview     # serve the production build locally
```

## Build for a sub-path

GitHub project pages are served from `https://<user>.github.io/<repository>/`, so the asset base
must match the repository name:

```bash
BASE_PATH=/forecast-adoption-hub/ npm run build
```

On PowerShell:

```powershell
$env:BASE_PATH="/forecast-adoption-hub/"; npm run build
```

In Git Bash on Windows, Git rewrites values that look like POSIX paths. Exclude the variable from
conversion:

```bash
MSYS2_ENV_CONV_EXCL=BASE_PATH BASE_PATH=/forecast-adoption-hub/ npm run build
```

Use `BASE_PATH=/` (the default) for a user/organisation root page or a custom domain. The GitHub
Actions workflow runs on Linux, so no conversion workaround is needed there.

---

## GitHub Pages deployment

The repository includes `.github/workflows/deploy.yml`, which builds and deploys on every push to
`main` (and can be run manually).

1. Push the repository to GitHub with the default branch named `main`.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The push triggers the workflow, which installs dependencies with `npm ci`, builds with
   `BASE_PATH=/${{ github.event.repository.name }}/`, uploads `dist/` and deploys it. If the
   workflow did not run on the first push, open **Actions → Deploy to GitHub Pages → Run workflow**.
4. The published URL appears in the workflow run and under **Settings → Pages**.

GitHub Pages for a **private** repository requires a paid GitHub plan. Make the repository public
(Settings → General → Danger Zone → Change visibility) so anyone can open the site.

Routing uses hash URLs (`#/tracking`), so refreshing a nested route or opening it directly works on
GitHub Pages without a 404 rewrite rule.

If the default branch is not `main`, update `on.push.branches` in the workflow. For a custom domain
or user site, change the `BASE_PATH` value in the workflow to `/`.

### Manual deployment alternative

```bash
BASE_PATH=/<repository-name>/ npm run build
npx gh-pages -d dist
```

(`gh-pages` is not installed by default; the Actions workflow is the recommended route.)

**Live deployment:** _add the public GitHub Pages URL here after publishing._

---

## Static architecture

```text
src/
├── components/
│   ├── charts/          Recharts wrappers and shared chart theme
│   ├── common/          Badge, Button, Card, Field, Modal, EmptyState, Toast
│   ├── dashboard/       KPI card, influence–interest matrix
│   ├── layout/          Sidebar, Header, AppLayout, navigation config
│   └── stakeholders/    Full stakeholder profile and edit form
├── data/
│   ├── stakeholders.ts  Eight groups, concerns, benefits, engagement plans
│   ├── calendar.ts      Twelve calendar activities
│   ├── messages.ts      Five messages including Tamil + English
│   ├── initialTracking.ts  Seeded sentiment histories and interventions
│   ├── feedback.ts      Mechanisms, workflow, categories, sample feedback
│   ├── scenarios.ts     Escalation hierarchy and three scenarios
│   ├── strategy.ts      Prioritisation, communication matrix, styles
│   ├── justification.ts Criteria, conflicts, governance, success metrics
│   ├── project.ts       Project constants and the illustrative-data notice
│   └── risks.ts         Engagement risk log
├── hooks/
│   └── useLocalStorage.ts   Safe persistence with schema validation
├── pages/               Nine route pages + NotFound
├── store/
│   └── engagementStore.tsx  Shared state, normalisation, actions, rule creation
├── types/index.ts       Domain interfaces
└── utils/
    ├── sentiment.ts     Attitude scale, summaries, trends, averages
    ├── interventions.ts Checkpoints, rules, stable IDs, due dates
    ├── selectors.ts     Dashboard metrics, risk rows, export rows
    ├── export.ts        CSV/JSON generation and clipboard
    └── cn.ts
```

Business logic lives in `utils/` and the shared store, not in page components. Initial data is
separated from presentation and is strongly typed. Pages derive their numbers from one `AppData`
record.

### Data model

`Stakeholder`, `SentimentEntry`, `Intervention`, `CommunicationActivity`, `CommunicationMessage`,
`Feedback` and the aggregate `AppData` are defined in `src/types/index.ts`.

### LocalStorage

- Storage key: `forecast-adoption-hub:data:v1`.
- Changes save immediately and survive a refresh in the same browser.
- Stored data is validated and reconciled against the canonical stakeholder, calendar and message
  definitions. Corrupt records are dropped; invalid data is replaced with demonstration data and a
  warning is shown on the tracking page.
- If storage is blocked or full, the app continues to work and shows that changes will not persist.
- Reset asks for confirmation and restores the original demonstration data.
- Data is **browser-specific and device-specific**. It is not synced, not shared with other visitors
  and not visible to the project team. Export CSV/JSON before clearing browser data.
- Clipboard copy requires browser permission and a secure context (HTTPS or localhost). If it is
  unavailable, the interface reports the failure rather than claiming success.

### Illustrative-data separation

- Targets are defined independently from actual values.
- KPIs that have no measurement source show **Not yet measured**.
- Derived demo values are labelled **Demo value** and explained.
- Seeded sentiment histories and feedback records carry an illustrative/demo label.
- No forecast accuracy, savings or attendance figures are invented.

---

## Verification performed

- `npx tsc --noEmit` passes with strict mode.
- `npm run build` completes (`tsc --noEmit && vite build`).
- All nine routes plus the 404 route render.
- Adding a Board assessment at Checkpoint 3 with score 2 automatically raised the
  significant-decline and critical-resistance interventions, and the dashboard recalculated.
- Re-saving the same checkpoint did not duplicate interventions; the existing assessment was updated.
- Saving a score of 2 without reasons was blocked with an explicit validation message.
- Reloading the page restored the saved score and intervention count from LocalStorage.
- Calendar status changes persisted and updated completion metrics.
- Feedback validation, submission, automatic owner assignment and status change worked.
- Stakeholder profile deep link, edit validation and saved assessment worked.
- CSV and JSON exports produced downloads; reset restored the seeded data.
- Desktop and 390 px layouts were checked for horizontal overflow (none after the grid fix).

Not verified automatically: clipboard success in a real user gesture (the automated browser refused
clipboard permission, and the failure path was verified instead), and deployment to a live GitHub
Pages URL.

---

## Future enhancements

- Connect the pulse survey and feedback form to a real survey or backend service.
- Add role-based views for sponsor, change manager and planner.
- Integrate forecast accuracy and override data from the planning system.
- Add calendar reminders and email digests for owners.
- Provide PDF/executive-pack export and scheduled reporting.
- Extend Tamil and multilingual support across all messages and forms.
- Add a formal accessibility audit and automated end-to-end tests.
- Add a proper backend and multi-user sync if the tracker leaves demonstration use.

---

## Disclaimer

This is a portfolio and planning demonstration project. It contains no confidential company data and
makes no claim about the real performance of any forecasting model, supplier relationship or
workforce outcome. All names of roles and processes are generic planning constructs. Before using the
tracker for a real programme, replace the demonstration data and agree measurement sources with the
responsible business owners.
