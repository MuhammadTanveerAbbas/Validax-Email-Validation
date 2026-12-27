<a id="top"></a>

<div align="center">

<img src="assets/images/Email-icon.png" alt="Validax logo" width="80" height="80">

<h1>Validax</h1>

<p><strong>Check email syntax, DNS, reputation and mailboxes before you trust an address</strong></p>

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css&logoColor=white" alt="CSS">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Node.js-18%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js 18 or newer">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/MuhammadTanveerAbbas/Validax-Email-Validation?style=flat-square" alt="License"></a>
</p>

<p>
  <a href="https://validax.netlify.app/"><img src="https://img.shields.io/badge/Live_app-6d5ef5?style=for-the-badge&logo=netlify&logoColor=white" alt="Live app"></a>
</p>

<a href="https://validax.netlify.app/"><img src="docs/images/og.png" alt="Validax: Check email syntax, DNS, reputation and mailboxes" width="100%"></a>

<p>
  <a href="#features"><img src="https://api.iconify.design/lucide/sparkles.svg?color=%236d5ef5" width="14" height="14" alt=""> Features</a> ·
  <a href="#setup"><img src="https://api.iconify.design/lucide/rocket.svg?color=%236d5ef5" width="14" height="14" alt=""> Setup</a> ·
  <a href="#architecture"><img src="https://api.iconify.design/lucide/network.svg?color=%236d5ef5" width="14" height="14" alt=""> Architecture</a> ·
  <a href="#structure"><img src="https://api.iconify.design/lucide/folder-tree.svg?color=%236d5ef5" width="14" height="14" alt=""> Structure</a> ·
  <a href="#case-study"><img src="https://api.iconify.design/lucide/book-open.svg?color=%236d5ef5" width="14" height="14" alt=""> Case study</a> ·
  <a href="#learnings"><img src="https://api.iconify.design/lucide/lightbulb.svg?color=%236d5ef5" width="14" height="14" alt=""> Learnings</a> ·
  <a href="#community"><img src="https://api.iconify.design/lucide/users.svg?color=%236d5ef5" width="14" height="14" alt=""> Community</a>
</p>

</div>

<a id="overview"></a>

## <img src="https://api.iconify.design/lucide/info.svg?color=%236d5ef5" width="22" height="22" alt=""> Overview

**Problem:** A form gets an email address and has no cheap way to know if it can receive mail. A plain regex accepts typos, throwaway inboxes and role accounts, and a real SMTP check costs money and needs a secret key.

**Solution:** Validax takes one email address, runs local rules, DNS MX and keyless reputation lookups in the browser, and returns a scored report with a verdict and a typo suggestion. The optional SMTP mailbox check goes through the Node proxy, so the paid API key never reaches the browser.

> [!NOTE]
> Status: active development. Last verified on 2026-12-23 at version 2.0.0.

<a id="features"></a>

## <img src="https://api.iconify.design/lucide/sparkles.svg?color=%236d5ef5" width="22" height="22" alt=""> Features

| Feature | What you can do | What you get |
|---|---|---|
| <img src="https://api.iconify.design/lucide/spell-check.svg?color=%236d5ef5" width="14" height="14" alt=""> **Local rules** | Type an address | Syntax, length, role account, built-in disposable list and typo suggestion with no network call |
| <img src="https://api.iconify.design/lucide/globe.svg?color=%236d5ef5" width="14" height="14" alt=""> **DNS records** | Run a check | MX lookup over Google DNS with Cloudflare as fallback, plus an A record fallback |
| <img src="https://api.iconify.design/lucide/shield-check.svg?color=%236d5ef5" width="14" height="14" alt=""> **Reputation** | Run a check | Disify first, UserCheck as fallback: disposable, role, alias, MX and domain age signals |
| <img src="https://api.iconify.design/lucide/mail-check.svg?color=%236d5ef5" width="14" height="14" alt=""> **Deep SMTP check** | Tick "Deep mailbox check" | Mailbox acceptance, catch-all warning and bounce risk through the server proxy |
| <img src="https://api.iconify.design/lucide/gauge.svg?color=%236d5ef5" width="14" height="14" alt=""> **Scored report** | Run a check | 0 to 100 confidence score, valid, risky or invalid verdict, copyable JSON |
| <img src="https://api.iconify.design/lucide/database.svg?color=%236d5ef5" width="14" height="14" alt=""> **Local cache** | Repeat an address | 24 hour cache and in-flight de-duplication, so repeats cost no request and no credit |
| <img src="https://api.iconify.design/lucide/lock.svg?color=%236d5ef5" width="14" height="14" alt=""> **Abuse guards** | Send many requests | Browser courtesy limits plus server per-IP, daily, monthly and concurrency caps |
| <img src="https://api.iconify.design/lucide/server.svg?color=%236d5ef5" width="14" height="14" alt=""> **Hardened server** | Serve the site | CSP, nosniff, frame deny, path traversal guard, 16 KB body limit and request timeouts |
| <img src="https://api.iconify.design/lucide/compass.svg?color=%236d5ef5" width="14" height="14" alt=""> **Friendly 404** | Open a missing page | A styled not found page with a way back, while unknown API paths still return JSON |

<a id="setup"></a>

## <img src="https://api.iconify.design/lucide/rocket.svg?color=%236d5ef5" width="22" height="22" alt=""> Setup

**You need:** Node.js 18 or newer, npm (any recent version), and an [emailvalidation.io](https://emailvalidation.io/) account only if you want the deep SMTP check.

```bash
git clone https://github.com/MuhammadTanveerAbbas/Validax-Email-Validation.git
cd Validax-Email-Validation
cp .env.example .env
```

There are no runtime dependencies, so there is nothing to `npm install`.

Fill in `.env`:

| Variable | Required | Where to get it | Browser safe |
|---|---|---|---|
| `EMAIL_VALIDATION_API_KEY` | Yes for deep checks | https://emailvalidation.io/ | No |
| `PORT` | No | Defaults to `3000` | No |
| `TRUST_PROXY` | No | Set `1` only behind your own reverse proxy | No |
| `FORCE_HSTS` | No | Set `1` only when HTTPS is guaranteed | No |
| `DEEP_DAILY_CAP` | No | Defaults to `10` | No |
| `DEEP_MONTHLY_CAP` | No | Defaults to `90`, keep it under your plan quota | No |
| `MAX_CONCURRENT_CHECKS` | No | Defaults to `4` | No |

> [!WARNING]
> Never commit `.env` or expose the emailvalidation.io key to the browser. `.env` is ignored by Git.

Start the app:

```bash
npm start
```

Open http://localhost:3000. You should see the Validax page, and a pasted address should return a verdict and a score. Free checks work without any key. The deep checkbox needs `EMAIL_VALIDATION_API_KEY` and the running server.

<details>
<summary><strong>All commands</strong></summary>

| Command | What it does |
|---|---|
| `npm start` | Starts the Node server and serves the static site |
| `npm run check` | Syntax checks `server.js` and every browser script |
| `npm test` | Runs the `node:test` suite: helpers, rate limits and live static routes |

There is no build step. The page is plain HTML, CSS and JavaScript, served as files.

</details>

<details>
<summary><strong>Troubleshooting</strong></summary>

| Problem | Cause | Fix |
|---|---|---|
| `Deep mailbox check is not configured on this server.` | `EMAIL_VALIDATION_API_KEY` is missing from `.env` | Add the key and restart `npm start` |
| `Deep check needs the included server.` | You opened the static Netlify deploy, which has no `/api/verify` | Run `server.js`, or host the proxy separately |
| `Too many deep checks. Try again later.` | A per-IP, daily or monthly cap was reached | Wait for `Retry-After`, or raise the caps in `.env` |
| `EADDRINUSE: address already in use` | Port 3000 is taken | Run `PORT=3001 npm start` |

</details>

<a id="usage"></a>

## <img src="https://api.iconify.design/lucide/mouse-pointer-click.svg?color=%236d5ef5" width="22" height="22" alt=""> Usage

1. Open the app and paste an address, or click one of the example chips.
2. Leave "Deep mailbox check" off for free syntax, DNS and reputation checks. Tick it for the SMTP probe.
3. Read the verdict, score, per-check details and sources, then copy the JSON if you need it in another tool.

<a id="architecture"></a>

## <img src="https://api.iconify.design/lucide/network.svg?color=%236d5ef5" width="22" height="22" alt=""> Architecture

```mermaid
flowchart LR
    U["User"] --> P["index.html + javascript/"]
    P --> D["DNS over HTTPS: Google, Cloudflare"]
    P --> R["Reputation: Disify, UserCheck"]
    P -->|"POST /api/verify"| S["server.js"]
    S -->|"paid SMTP check"| E["emailvalidation.io"]
    P --> C[("localStorage cache")]
```

| Area | Tool and version | Role |
|---|---|---|
| Framework | None | Static HTML served by a small Node process, no bundler |
| Language | JavaScript | Validation engine, page UI and the server |
| Runtime | Node.js 18+ | HTTP server, API proxy and tests |
| Data | localStorage | 24 hour report cache and courtesy counters, no database |
| Services | Google and Cloudflare DNS over HTTPS | MX records, with an A record fallback |
| Services | Disify, UserCheck | Keyless reputation data, the check still works without them |
| Services | emailvalidation.io | Paid SMTP probe, the deep option is disabled without it |

**Security:** `server.js` reads the API key from the environment and sends it only from server to emailvalidation.io. The browser receives trimmed JSON fields, never the key. The server also rejects cross-origin POSTs, caps request bodies at 16 KB, rate limits the paid endpoint per IP and globally, and resolves static paths under the project root only.

<details>
<summary><strong>API reference</strong></summary>

`POST /api/verify`: runs one deep mailbox check. JSON body only.

```json
{ "email": "you@example.com" }
```

```json
{
  "ok": true,
  "state": "deliverable",
  "smtp_check": true,
  "format_valid": true,
  "mx_found": true,
  "catch_all": false,
  "disposable": false,
  "role": false,
  "score": 0.95,
  "reason": null,
  "sub_status": null,
  "explanation": null,
  "did_you_mean": null
}
```

`GET /api/health`: configuration and limit summary.

```json
{
  "ok": true,
  "service": "validax",
  "deepCheckConfigured": true,
  "deepDailyCap": 10,
  "deepMonthlyCap": 90,
  "maxConcurrentChecks": 4
}
```

| Status | Meaning | Fix |
|---|---|---|
| 200 | Check completed | Nothing |
| 400 | Missing or invalid email | Send `{ "email": "name@domain.tld" }` |
| 403 | Cross-origin request | Call it from the same origin |
| 405 | Wrong method | Use `POST` |
| 413 | Body over 16 KB | Send a smaller body |
| 415 | Not JSON | Set `Content-Type: application/json` |
| 429 | Rate limit reached | Wait for `Retry-After` |
| 502 | The mailbox service failed or timed out | Try again later |
| 503 | No API key on the server | Set `EMAIL_VALIDATION_API_KEY` |

</details>

<a id="structure"></a>

## <img src="https://api.iconify.design/lucide/folder-tree.svg?color=%236d5ef5" width="22" height="22" alt=""> Structure

```text
Validax-Email-Validation/
    assets/
        images/
            Email-icon.png     app logo, 256 px
            favicon-32.png      small favicon
            favicon-180.png     Apple touch icon
            favicon-512.png     manifest and large favicon
            logo.svg            logo export with an embedded PNG (unused)
            og-image.png        1200x630 social card
            og-image.svg        source for the social card
    css/
        global.css              layout, components and responsive rules
    docs/
        images/
            og.png              social card used by this README
    javascript/
        config.js               public endpoints, limits and cache settings
        global.js               page UI, rendering and safe text output
        validation.js           validation engine: local, DNS, reputation, deep
    tests/
        server.test.js          smoke tests for server helpers and routes
    .env.example                required variable names
    .gitignore                  ignores .env and node_modules
    404.html                    styled not found page
    index.html                  the single page app
    LICENSE                     MIT license
    llms.txt                    short machine readable project summary
    package.json                scripts, engines and metadata
    README.md                   this file
    robots.txt                  crawler rules and sitemap location
    server.js                   static server, API proxy, security headers
    site.webmanifest            web app manifest
    sitemap.xml                 public pages
```

### <img src="https://api.iconify.design/lucide/file-code.svg?color=%236d5ef5" width="18" height="18" alt=""> Key files

| File | What it does | Why it exists | How it connects |
|---|---|---|---|
| `server.js` | Serves files, sets security headers, proxies `/api/verify`, applies rate limits | Keep the paid key off the browser and cap abuse | Reads `.env`, calls emailvalidation.io, used by `npm start` and the tests |
| `javascript/validation.js` | Runs local rules, DoH MX lookup, reputation lookup, deep probe, scoring and caching | One engine for every check | Reads `CONFIG`, calls the APIs, exports `window.Validax` |
| `javascript/config.js` | Holds public endpoints, DNS resolvers, lookup APIs and courtesy limits | No secrets, easy to swap providers | Loaded first, consumed by `validation.js` |
| `javascript/global.js` | Wires the form, renders results as text nodes, handles copy and re-check | Keeps DOM code out of the engine | Calls `window.Validax.validate` |
| `index.html` | The page, its forms, API cards, metadata and JSON-LD | Single public page | Loads the stylesheet, Font Awesome and the three scripts |
| `tests/server.test.js` | Tests `isEmail`, `safeFilePath`, CSP, rate limit helpers and real routes | Prove the security basics keep working | Imports `server.js`, started by `npm test` |

<a id="tech-stack"></a>

## <img src="https://api.iconify.design/lucide/layers.svg?color=%236d5ef5" width="22" height="22" alt=""> Tech stack

| Tool | Role |
|---|---|
| <img src="https://api.iconify.design/simple-icons/html5.svg?color=%236d5ef5" width="18" height="18" alt=""> **HTML5** | Page markup and metadata |
| <img src="https://api.iconify.design/simple-icons/css.svg?color=%236d5ef5" width="18" height="18" alt=""> **CSS** | One stylesheet with the responsive layout |
| <img src="https://api.iconify.design/simple-icons/javascript.svg?color=%236d5ef5" width="18" height="18" alt=""> **JavaScript** | Validation engine and UI, no framework |
| <img src="https://api.iconify.design/simple-icons/nodedotjs.svg?color=%236d5ef5" width="18" height="18" alt=""> **Node.js** | HTTP server, API proxy and tests |
| <img src="https://api.iconify.design/simple-icons/netlify.svg?color=%236d5ef5" width="18" height="18" alt=""> **Netlify** | Public static hosting at validax.netlify.app |

<a id="how-it-works"></a>

## <img src="https://api.iconify.design/lucide/workflow.svg?color=%236d5ef5" width="22" height="22" alt=""> How it works

1. **Local rules:** `index.html` collects the address, and `validation.js` runs `checkSyntax` and `localChecks` before any network call, so obvious typos cost nothing.
2. **DNS and reputation:** `lookupMx` asks Google DNS over HTTPS, falls back to Cloudflare and then to an A record. In parallel, `lookupReputation` tries Disify first and UserCheck second.
3. **Deep check:** only when ticked, `deepProbe` posts to `/api/verify`. `server.js` validates the body, applies the per-IP, daily, monthly and concurrency caps, calls emailvalidation.io with the key, and returns only trimmed fields. On failure the free results stay and the mailbox check is marked unknown.
4. **Scoring:** `finalize` subtracts fixed weights per failed or warned check and picks valid, risky or invalid. The finished report is cached for 24 hours in localStorage.

<a id="case-study"></a>

## <img src="https://api.iconify.design/lucide/book-open.svg?color=%236d5ef5" width="22" height="22" alt=""> Case study

**Context:** An open source (MIT) email validation tool by Muhammad Tanveer Abbas, published on GitHub and deployed on Netlify.

**Problem:** A regex alone accepts typos, disposable inboxes and role accounts, while a real SMTP probe needs a paid key that must not ship to the browser.

**Constraints:** Free API tiers (emailvalidation.io gives 100 credits per month), no framework, no database, static hosting plus a tiny Node process.

**Approach:** A layered validator that runs the cheapest checks first, a server proxy that owns the paid key, and an in-memory limiter that protects the monthly quota.

| Decision | Chosen | Alternative | Reason | Cost of this choice |
|---|---|---|---|---|
| Checks | Layered, cheapest first | One paid API for everything | Free signals filter obvious cases before credits are spent | More client code and several providers to maintain |
| Key handling | Node proxy holds the key | Key in the browser | The paid key never reaches the client | Deep checks need the server running |
| Storage | localStorage cache | Server database | No accounts or database needed | Cache is per browser and can be cleared |
| Limits | Per-IP plus global caps | Client-side limits only | Quota stays protected even with many IPs | In-memory counters reset on restart |
| UI | Plain HTML, CSS and JS | A framework | No build step and no dependencies | Manual DOM wiring |

**Outcome:** What now works: the browser runs local, DNS and reputation checks, and the server caps the paid SMTP probe per IP, per day, per month and by concurrency. The repository contains no measured user numbers, so none are claimed here.

<a id="learnings"></a>

## <img src="https://api.iconify.design/lucide/lightbulb.svg?color=%236d5ef5" width="22" height="22" alt=""> Learnings

| Challenge | What I learned | What I would change |
|---|---|---|
| Running out of API quota | How things really work behind the scenes: every provider has its own limits, timeouts and failure modes, and the paid call must be capped on the server, not only in the browser | Keep the daily and monthly caps low and watch `/api/health` |
| Choosing an email API | Understand the different alternatives before committing: keyless reputation APIs, DNS resolvers and a paid SMTP probe each cover a different layer | Document the trade-offs next to `config.js` |
| Making the layout responsive | Responsive design is many small breakpoints and touch targets, not one media query | Keep checking 360, 768, 1024 and 1440 widths |

<a id="deployment"></a>

## <img src="https://api.iconify.design/lucide/cloud-upload.svg?color=%236d5ef5" width="22" height="22" alt=""> Deployment

The public site is static on Netlify at https://validax.netlify.app/. The deep check needs `server.js` on a host that runs Node.js 18 or newer, with the variables from Setup.

Then check:

1. [ ] Free checks return a verdict for a real address.
2. [ ] `/api/health` shows `deepCheckConfigured: true` when the key is set.
3. [ ] A fourth deep check within a minute from one IP returns `429` with `Retry-After`.
4. [ ] Errors appear in the server log.

<a id="limitations"></a>

## <img src="https://api.iconify.design/lucide/triangle-alert.svg?color=%236d5ef5" width="22" height="22" alt=""> Limitations

1. The public Netlify deploy is static only, so `/api/verify` returns 404 there and the deep SMTP check is unavailable.
2. The deep check depends on the emailvalidation.io key and monthly quota. When the quota is gone, deep checks fail while free checks keep working.
3. Rate limit counters live in memory in one server process. They reset on restart and are not shared between instances, so a reverse proxy or shared store is needed for multiple instances.
4. The built-in disposable list is a fixed seed. Unknown throwaway domains rely on the reputation APIs.
5. There is no contact form or email sending in the page, and no accounts or saved history. Reports live in localStorage only.

<a id="contributing"></a>

## <img src="https://api.iconify.design/lucide/git-pull-request.svg?color=%236d5ef5" width="22" height="22" alt=""> Contributing

Make one focused change per pull request and run `npm run check` and `npm test` first. Report security issues privately to muhammadtanveerabbas.dev@gmail.com.

<a id="license"></a>

## <img src="https://api.iconify.design/lucide/scale.svg?color=%236d5ef5" width="22" height="22" alt=""> License

Released under the MIT license. See [LICENSE](LICENSE).

<a id="community"></a>

## <img src="https://api.iconify.design/lucide/users.svg?color=%236d5ef5" width="22" height="22" alt=""> Community

<a href="https://github.com/MuhammadTanveerAbbas/Validax-Email-Validation"><img src="https://api.iconify.design/lucide/star.svg?color=%236d5ef5" width="14" height="14" alt=""> Star the repo</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/Validax-Email-Validation/issues"><img src="https://api.iconify.design/lucide/message-circle.svg?color=%236d5ef5" width="14" height="14" alt=""> Feature requests</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/Validax-Email-Validation/releases"><img src="https://api.iconify.design/lucide/rocket.svg?color=%236d5ef5" width="14" height="14" alt=""> Releases</a> ·
<a href="https://muhammadtanveerabbas.vercel.app"><img src="https://api.iconify.design/lucide/globe.svg?color=%236d5ef5" width="14" height="14" alt=""> Website</a> ·
<a href="https://tanveer-resume.netlify.app"><img src="https://api.iconify.design/lucide/file-text.svg?color=%236d5ef5" width="14" height="14" alt=""> Resume</a> ·
<a href="https://github.com/MuhammadTanveerAbbas"><img src="https://api.iconify.design/mdi/github.svg?color=%236d5ef5" width="14" height="14" alt=""> GitHub</a> ·
<a href="https://x.com/m_tanveerabbas"><img src="https://api.iconify.design/simple-icons/x.svg?color=%236d5ef5" width="14" height="14" alt=""> X</a> ·
<a href="https://linkedin.com/in/muhammadtanveerabbas"><img src="https://api.iconify.design/mdi/linkedin.svg?color=%236d5ef5" width="14" height="14" alt=""> LinkedIn</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/Validax-Email-Validation/pulls"><img src="https://api.iconify.design/lucide/code.svg?color=%236d5ef5" width="14" height="14" alt=""> Contribute</a>
