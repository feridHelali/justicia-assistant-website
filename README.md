> **Reminder — run Claude Code from the workspace folder `D:\16_Lazhar_JudiciaAssistant`** (the parent of this repo),
> not from inside this repo. From there it sees the app, the website and the licensing folder together.

# مساعد القاضي — website

Showcase and download site for **Justicia Assistant / مساعد القاضي**, in Arabic (RTL).
Live at **<https://justicia-assistant.onrender.com>**.

Author of the software: Lazhar LATAOUI. Intellectual property: ALFA COMPUTERS ET CONSULTINGS (RNE 1100616S).

## Guide

### 1. How it fits together

```
D:\16_Lazhar_JudiciaAssistant\          ← run Claude Code here
├── JusticiaAssistant\                  private repo: the WPF application (source of the guide and screenshots)
├── justicia-assistant-website\         this repo (PUBLIC): the site + download releases
└── JusticiaAssistant-licensing\        not a repo: serials, sales register — never copy anything from it here
```

- **Astro**, 100 % static, built to `dist/`. **Render** static site (service `justicia-assistant`) rebuilds and
  deploys on every push to `main` (`npm ci && npm test && npm run build`).
- **Downloads** = GitHub Releases of **this** repo (the app repo is private). File names have **no version number**
  so the site's `releases/latest/download/…` links always point to the newest release.
- **Feedback form** (`/contact/`) posts straight from the browser to **Web3Forms**, which emails it to Alfa
  Computers. Nothing is stored on Render (its disk is ephemeral). The Web3Forms key in `src/config.ts` is public by
  design; the receiving address is managed in the Web3Forms dashboard.
- **Security:** strict hash-based CSP written by Astro into every page, plus HTTP headers set on the Render service.
  No cookies, no trackers, no third-party fonts or scripts. YouTube (youtube-nocookie) loads only after a click.

### 2. Pages

| Path | Content |
|---|---|
| `/` | Hero, features, interactive F2/F3 demo, screenshots, videos, privacy, steps, price, team, roadmap, FAQ |
| `/download/` | Installer, portable ZIP, guide PDF, install steps, SmartScreen note, SHA-256 |
| `/guide/…` | Online user guide (same pages as F1 in the app) |
| `/tools/hearing-date/` | Free next-hearing date calculator (weekends + Tunisian holidays) |
| `/contact/` | Feedback form + WhatsApp / phone / email |
| `/legal/` | Publisher identity (RNE, tax number), licence terms, privacy |

### 3. Commands

```bash
npm ci
npm run dev      # http://localhost:4321
npm test         # logic of the F2/F3 demo and the date tool (node --test)
npm run build    # → dist/
npm run sync     # copy guide pages + screenshots from ../JusticiaAssistant (local only)
```

### 4. Where to change things

Almost everything is in **`src/config.ts`**:

| Block | What |
|---|---|
| `site` | URL, names, author |
| `release` | version, file URLs, sizes, SHA-256 |
| `company` | legal identity (RNE, tax number, business address) |
| `contact` | phone, WhatsApp, email (empty `hours` = hidden) |
| `offer` | price TTC, crossed-out price, discount, included features |
| `feedback` | Web3Forms key and endpoint |
| `videos` | YouTube ids — an empty id shows a «قريباً» placeholder |
| `team` | author and company cards (quote, photo, contacts) |

FAQ: `src/lib/faqs.ts`. Theme colours (same palette as the app): `src/styles/global.css`.

### 5. Publishing a new version of the software

1. In `../JusticiaAssistant`: build the release (see that repo's README, §4).
2. Here: `npm run sync` (refreshes the guide and screenshots), then update `release` in `src/config.ts`
   (version, sizes, SHA-256 from the `.sha256` files).
3. Create the GitHub release with the files **renamed without the version number**:
   ```bash
   gh release create vX.Y.Z JusticiaAssistant-Setup.exe JusticiaAssistant-Portable.zip \
     JusticiaAssistant-Guide.pdf SHA256SUMS.txt --title "مساعد القاضي X.Y.Z" --latest
   ```
4. `git commit` + `git push` → Render redeploys within a minute or two.

### 6. Render

- CLI: `render` (installed in `%LOCALAPPDATA%\Programs\render-cli`; a `~/bin/render` shim makes it work in Git Bash).
  `render login` once, then e.g. `render deploys list srv-dc9hlaui0phs73aodqmg`.
- **HTTP headers** (CSP, HSTS, X-Frame-Options, cache) were set on the service through the Render API.
  `render.yaml` documents them, but editing it does **not** change the live service by itself: update the headers
  in the Render dashboard (or API) too. Keep the external sources in the header CSP and in `astro.config.mjs`
  (`security.csp`) identical — browsers enforce both.

### 7. Rules for this public repo

- Never commit serials, sales data, bank details, private keys or `.env` files.
- Never publish personal data beyond the business contacts already shown (no ID card numbers, home addresses, dates of birth).
- Screenshots must come from the app's demo capture (neutral `C:\Users\Public\JusticiaAssistant-demo` folder,
  fictitious cases) — `npm run sync` refuses guide pages containing the Windows user name or local paths.
- No payment page or payment details until Sprint 12's feasibility study is done
  (`../JusticiaAssistant/design_docs/12_Paiement/sprint.md`).
