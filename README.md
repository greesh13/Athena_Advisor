# Athena Advisor

Enterprise Financial Advisor AI Platform — client demo.

> **SYNTHETIC — DEMO ONLY.** All data, metrics, news headlines, and AI responses are illustrative. Not investment advice. Not for regulatory filings.

---

## Screenshots

**Home — advisor grid with data-classification badges**
![Home](docs/screenshots/01-home.png)

**Advisor hub — KPI strip and quarterly trend (Liquidity)**
![Advisor hub](docs/screenshots/02-advisor-hub.png)

**Ask the Advisor — period query resolving to real quarterly data**
![Q4 chat](docs/screenshots/03-quarterly-q4-chat.png)

**RBAC enforcement — entitlement denial modal**
![Entitlement denial](docs/screenshots/04-entitlement-denial.png)

**Audit trail — append-only allow/deny log**
![Audit trail](docs/screenshots/05-audit-trail.png)

> Regenerate with `node scripts/capture-screenshots.mjs` while `npm run dev` is running.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5174
```

---

## Deploy

### Netlify (recommended — includes serverless AI proxy)

1. Push repo to GitHub.
2. Connect repo in [app.netlify.com](https://app.netlify.com).
3. Netlify auto-detects `netlify.toml` — build command `npm run build`, publish `dist`.
4. In Netlify UI → Site settings → Environment variables, add `ANTHROPIC_API_KEY` to enable live Claude responses. If omitted, the app falls back to templated offline responses automatically.
5. One-command deploy from CLI:

```bash
npm install -g netlify-cli
netlify login
npm run deploy:netlify
```

### Vercel

```bash
npm install -g vercel
vercel login
npm run deploy:vercel
```

### GitHub Pages

```bash
npm run deploy:gh-pages
```

> GitHub Pages does not support serverless functions. The Claude API proxy will be unavailable; the app runs fully in offline/templated mode.

---

## Architecture

```
src/
  context/RBACContext.jsx     — RBAC state, audit log, denial modal
  data/advisors.js            — All 10 advisor configs (KPIs, news, articles, links)
  components/
    TopBar.jsx                — ATHENA. wordmark, nav, entitlement selector
    LeftRail.jsx              — Advisor categories with tier/lock badges
    DenialModal.jsx           — RBAC denial popup (dismissible, not in feed)
    AdvisorChat.jsx           — Chat interface with PII masking + Claude proxy
    ClassificationBadge.jsx   — PUBLIC / INTERNAL / CONFIDENTIAL / RESTRICTED
  pages/
    Home.jsx                  — Advisor grid
    AdvisorHub.jsx            — Full content hub (KPIs, news, learn, links, chat)
    AuditTrail.jsx            — Append-only access log
    NewsPage.jsx              — Aggregated news across all advisors
    LearnPage.jsx             — Filterable article library
    Governance.jsx            — Controls framework and production readiness notes
  utils/pii.js                — PII masking (accounts, SSN, email, phone)
netlify/functions/
  advisor-proxy.js            — Claude API proxy (API key never in browser)
```

---

## RBAC tiers

| Tier | Advisors accessible |
|------|-------------------|
| Junior | Portfolio Analytics, Compliance |
| Senior | + Credit Risk, Wealth Management |
| VP | + Trade Surveillance, AML/KYC, Liquidity |
| MD | + Regulatory Reporting, Treasury, Market Risk |
| C-Suite | All advisors + cross-domain synthesis |

Default session: **C-Suite** (full access). Switch down via the entitlement selector (top-right) to demo restrictions.

**Production note:** Client-side RBAC is for demo UX only. Production must enforce server-side via IAM/SSO (Okta, Microsoft Entra ID).

---

## Data classification

| Level | Color | Advisors |
|-------|-------|---------|
| INTERNAL | Blue | Portfolio Analytics, Compliance |
| CONFIDENTIAL | Yellow | Credit Risk, Wealth Management, Liquidity |
| RESTRICTED | Red | Market Risk, AML/KYC, Trade Surveillance, Treasury, Regulatory Reporting |

---

## Guardrails

- **PII masking** — account numbers, SSNs, emails, phones masked client-side before any AI call or log entry.
- **Audit trail** — every navigation and query logged with timestamp, role, advisor, action, allow/deny, query hash.
- **Compliance disclaimer** — every AI response carries an explicit synthetic-data disclaimer.
- **No fabricated citations** — model instructed to say "I don't know" rather than invent rule numbers.
- **API key security** — key stored server-side in Netlify/Vercel environment variables, never in the bundle.

**Production hardening required before any real deployment:**
- Server-side RBAC via IAM/SSO
- Immutable WORM audit storage
- Real data feed integration
- Secrets management (AWS Secrets Manager / HashiCorp Vault)
- Penetration testing and SAST/DAST pipeline integration
