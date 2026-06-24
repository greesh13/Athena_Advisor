// SYNTHETIC — DEMO ONLY
// _meta: { classification: 'INTERNAL', synthetic: true, generated: '2026-06-24' }

export const ADVISORS = [
  {
    id: 'portfolio-analytics',
    label: 'Portfolio Analytics',
    description: 'Attribution, factor exposure, and tracking error analysis.',
    tier: 'JUNIOR',
    classification: 'INTERNAL',
    kpis: [
      { label: 'AUM Under Analysis', value: '$4.2B', delta: '+2.1%', trend: 'up' },
      { label: 'Tracking Error (Ann.)', value: '1.84%', delta: '-0.12%', trend: 'down' },
      { label: 'Active Share', value: '68.3%', delta: '+1.5%', trend: 'up' },
      { label: 'Information Ratio', value: '0.74', delta: '+0.06', trend: 'up' },
      { label: 'Sharpe Ratio (1Y)', value: '1.21', delta: '-0.04', trend: 'down' },
    ],
    news: [
      { headline: 'Factor crowding rises as quant funds pile into momentum', source: 'Risk.net', date: '2026-06-20', summary: 'Concentration in momentum factors has reached a five-year high, raising reversal risk for systematic strategies.' },
      { headline: 'MSCI expands climate factor suite for institutional portfolios', source: 'MSCI Research', date: '2026-06-18', summary: 'New climate-adjusted factor exposures now available across MSCI Barra factor models.' },
      { headline: 'Portable alpha strategies regain traction post-rate-hike cycle', source: 'Institutional Investor', date: '2026-06-15', summary: 'With rates stabilizing, overlay structures are attracting fresh allocations from pension funds.' },
      { headline: 'SEC proposes enhanced liquidity bucketing for open-end fund reporting', source: 'SEC Release', date: '2026-06-10', summary: 'Proposed rules would require more granular daily disclosure of liquidity classification.' },
    ],
    articles: [
      { title: 'Performance Attribution — Brinson–Hood–Beebower Decomposition', summary: 'BHB splits active return into allocation effect (over/underweighting sectors vs benchmark) and selection effect (stock picking within sectors). A negative interaction term means both decisions were made in the wrong direction simultaneously. Residual is currency and other effects.', readTime: '6 min', difficulty: 'Core' },
      { title: 'Factor Exposure Analysis and Crowding Risk', summary: 'Multi-factor models (Fama-French, MSCI Barra, Axioma) decompose portfolio returns into systematic factor betas (market, size, value, momentum, quality, low-vol) plus idiosyncratic alpha. Crowding occurs when many managers share identical factor tilts, amplifying drawdowns on unwind.', readTime: '8 min', difficulty: 'Advanced' },
      { title: 'Tracking Error — Ex-Ante vs Ex-Post', summary: 'Ex-ante TE is model-predicted forward-looking risk, used in mandate construction. Ex-post TE is realized annualized standard deviation of excess returns. A rising gap between the two signals model mis-specification or regime change.', readTime: '5 min', difficulty: 'Core' },
      { title: 'Information Ratio and the Fundamental Law', summary: 'IR = IC * sqrt(Breadth). The Fundamental Law of Active Management (Grinold) states that adding more independent bets improves IR even with modest skill. Practical limit: IC degrades at high breadth due to signal dilution and transaction costs.', readTime: '7 min', difficulty: 'Advanced' },
      { title: 'Risk Budgeting and Contribution to Tracking Error', summary: 'CTEW decomposes total tracking error into each position\'s marginal contribution, enabling the PM to identify concentrated bets. Risk parity assigns weights so each position contributes equally to portfolio risk.', readTime: '6 min', difficulty: 'Core' },
      { title: 'Smart Beta vs Active Management — Where the Line Blurs', summary: 'Rules-based factor strategies (smart beta) capture systematic premia at low cost. Pure active management targets idiosyncratic alpha. Many modern mandates blend both, making attribution essential to separate skill from factor harvesting.', readTime: '5 min', difficulty: 'Intro' },
    ],
    quickLinks: [
      { label: 'MSCI Barra Factor Models', url: 'https://www.msci.com/factor-investing' },
      { label: 'CFA Institute — Performance Measurement', url: 'https://www.cfainstitute.org/en/membership/professional-development/refresher-readings/performance-evaluation' },
      { label: 'SEC Fund Reporting Rules', url: 'https://www.sec.gov/rules-regulations/2022/08/investment-company-act' },
      { label: 'GIPS Standards (CFA Institute)', url: 'https://www.gipsstandards.org/' },
    ],
  },
  {
    id: 'credit-risk',
    label: 'Credit Risk',
    description: 'PD/LGD/EAD modeling, IFRS 9/CECL staging, and counterparty CVA.',
    tier: 'SENIOR',
    classification: 'CONFIDENTIAL',
    kpis: [
      { label: 'Portfolio Expected Loss', value: '$128M', delta: '+$4.2M', trend: 'up' },
      { label: 'Avg PD (Corp Book)', value: '1.42%', delta: '+0.18%', trend: 'up' },
      { label: 'Stage 2 Migration Rate', value: '8.3%', delta: '+0.6%', trend: 'up' },
      { label: 'CVA (Derivative Book)', value: '$23.1M', delta: '-$1.8M', trend: 'down' },
      { label: 'NPL Ratio', value: '2.1%', delta: '+0.2%', trend: 'up' },
    ],
    news: [
      { headline: 'EBA consults on updated PD estimation for low-default portfolios', source: 'EBA Publications', date: '2026-06-22', summary: 'Proposed changes address long-run average default rate calibration for portfolios with fewer than 20 defaults in 10 years.' },
      { headline: 'FASB clarifies CECL transition guidance for acquired portfolios', source: 'FASB Update', date: '2026-06-17', summary: 'New staff guidance addresses day-one loss recognition on purchased credit-deteriorated assets under ASC 326.' },
      { headline: 'SA-CCR adoption drives counterparty capital increases at G-SIBs', source: 'BIS Quarterly Review', date: '2026-06-12', summary: 'Analysis shows average 18% increase in counterparty credit risk RWA post SA-CCR versus CEM baseline.' },
      { headline: 'Rating migration matrices show elevated BBB-to-sub-investment grade risk', source: 'Moody\'s Research', date: '2026-06-08', summary: 'Trailing-12-month data indicates stress in leveraged-finance cohort with 4.2% fallen angel rate.' },
    ],
    articles: [
      { title: 'PD, LGD, EAD — The Three Pillars of Credit Risk', summary: 'Probability of Default (PD) is calibrated to a 12-month horizon under IRB; Loss Given Default (LGD) accounts for collateral, seniority, and recovery rates; Exposure at Default (EAD) includes drawn balances plus credit conversion factors on undrawn commitments. Expected Loss = PD x LGD x EAD.', readTime: '7 min', difficulty: 'Core' },
      { title: 'IFRS 9 Staging and Expected Credit Loss Provisioning', summary: 'IFRS 9 three-stage model: Stage 1 = 12-month ECL; Stage 2 = lifetime ECL (significant increase in credit risk since origination); Stage 3 = credit-impaired. Key judgment is defining SICR triggers — typically PD doubling, 30-days past due backstop, or watchlist entry. Forward-looking macro overlays are required.', readTime: '9 min', difficulty: 'Advanced' },
      { title: 'CECL vs IFRS 9 — Key Differences for US Banks', summary: 'CECL (ASC 326) requires lifetime ECL from origination day one, with no staging construct. This creates higher Day 1 loss recognition versus IFRS 9 Stage 1. CECL also requires vintage disclosures and allows probability-weighted forecasting via DCF or loss-rate methods.', readTime: '8 min', difficulty: 'Advanced' },
      { title: 'Counterparty Credit Risk and CVA', summary: 'CVA (Credit Valuation Adjustment) is the market value of counterparty default risk embedded in OTC derivatives. DVA is the mirror — own credit risk seen by the counterparty. SA-CCR (Basel III) replaced the Current Exposure Method for regulatory capital in most jurisdictions by 2023.', readTime: '8 min', difficulty: 'Advanced' },
      { title: 'Rating Migration Analysis', summary: 'A transition matrix records probability of moving from grade X to grade Y over a horizon. Eigenvalue decomposition extracts stable long-run rating distributions. Cyclical adjustment is needed to separate through-the-cycle from point-in-time estimates.', readTime: '6 min', difficulty: 'Core' },
      { title: 'Stress Testing the Credit Portfolio — DFAST and CCAR', summary: 'Fed CCAR/DFAST scenarios (Baseline, Adverse, Severely Adverse) require banks to project net charge-offs, provisions, and capital ratios over a 9-quarter horizon. Internal models must link macro variables (unemployment, GDP, HPI) to PD and LGD via satellite models.', readTime: '7 min', difficulty: 'Advanced' },
    ],
    quickLinks: [
      { label: 'BIS — Basel Credit Risk Standards', url: 'https://www.bis.org/bcbs/publ/d424.htm' },
      { label: 'FASB ASC 326 (CECL)', url: 'https://www.fasb.org/page/PageContent?pageId=/standards/asc326.html' },
      { label: 'EBA Credit Risk Guidelines', url: 'https://www.eba.europa.eu/regulation-and-policy/credit-risk' },
      { label: 'Moody\'s Rating Methodology', url: 'https://www.moodys.com/ratings-process/Ratings-Definitions/002002' },
    ],
  },
  {
    id: 'market-risk',
    label: 'Market Risk',
    description: 'VaR, stressed VaR, FRTB sensitivities, and backtesting.',
    tier: 'MD',
    classification: 'RESTRICTED',
    kpis: [
      { label: '1-Day 99% VaR', value: '$47.3M', delta: '+$3.1M', trend: 'up' },
      { label: 'Stressed VaR (10-Day)', value: '$214M', delta: '-$8.2M', trend: 'down' },
      { label: 'Backtesting Exceptions (250d)', value: '4', delta: '+1', trend: 'up' },
      { label: 'FRTB IMA Capital (Est.)', value: '$312M', delta: '+$14M', trend: 'up' },
      { label: 'DV01 (Rates)', value: '$2.4M', delta: '+$0.1M', trend: 'up' },
    ],
    news: [
      { headline: 'BCBS finalizes FRTB implementation timeline for non-G-SIB jurisdictions', source: 'BCBS Publication', date: '2026-06-21', summary: 'BIS confirms January 2027 as the last permissible go-live date for FRTB standardized approach in remaining jurisdictions.' },
      { headline: 'Fed updates stressed VaR scenario to incorporate 2023–2025 rate volatility', source: 'Federal Reserve', date: '2026-06-16', summary: 'New stress period candidate includes the March 2023 regional banking crisis and the 2024 EM currency stress episode.' },
      { headline: 'ISDA publishes FRTB sensitivity cluster mapping guidance', source: 'ISDA Research', date: '2026-06-11', summary: 'Clarification on risk-factor clustering for the sensitivity-based method reduces interpretation divergence across banks.' },
      { headline: 'Options market makers report gamma concentration risk ahead of quarter-end', source: 'Risk.net', date: '2026-06-05', summary: 'Vanna and volga exposures at multi-year highs as structured product volumes surge.' },
    ],
    articles: [
      { title: 'Value at Risk — Methodology Comparison', summary: 'Historical simulation replays actual P&L scenarios; parametric VaR assumes normal distribution (underestimates fat tails); Monte Carlo generates correlated shocks. All three must be backtested against actual daily P&L under Basel rules. Green/amber/red zone: 0-4 / 5-9 / 10+ exceptions in 250 trading days.', readTime: '8 min', difficulty: 'Core' },
      { title: 'FRTB — The Shift from VaR to Expected Shortfall', summary: 'FRTB (BCBS d457) replaces VaR with Expected Shortfall at 97.5% confidence, capturing tail risk better. IMA requires P&L attribution tests and risk-factor eligibility tests per desk. SA under FRTB is a sensitivity-based method (delta, vega, curvature) plus residual risk add-on.', readTime: '10 min', difficulty: 'Advanced' },
      { title: 'Greeks in Market Risk Management', summary: 'Delta measures first-order price sensitivity. Gamma is the rate of change of delta (convexity risk). Vega is sensitivity to implied volatility. Rho is sensitivity to interest rates. In FRTB SA, vega must be reported per instrument/tenor/strike bucket.', readTime: '7 min', difficulty: 'Core' },
      { title: 'Stress Testing Beyond VaR', summary: 'Stressed VaR uses a continuous 12-month window of significant financial stress (e.g. 2008, 2020). Scenario analysis supplements VaR with narrative shocks (pandemic, rate spike, geopolitical). Reverse stress testing identifies scenarios that would cause regulatory insolvency.', readTime: '7 min', difficulty: 'Advanced' },
      { title: 'Backtesting and Model Validation', summary: 'Backtesting compares 1-day VaR against actual P&L. Basel traffic-light: >10 exceptions in 250 days triggers internal model disqualification. Model validators assess sensitivity analysis, P&L explain, and stress scenario coverage independently of the front office.', readTime: '6 min', difficulty: 'Core' },
    ],
    quickLinks: [
      { label: 'BCBS FRTB Standard (d457)', url: 'https://www.bis.org/bcbs/publ/d457.htm' },
      { label: 'ISDA FRTB Resources', url: 'https://www.isda.org/category/margin-capital/frtb/' },
      { label: 'BIS Market Risk Overview', url: 'https://www.bis.org/bcbs/risk.htm' },
      { label: 'Federal Reserve Market Risk Rule', url: 'https://www.federalreserve.gov/supervisionreg/topics/market_risk.htm' },
    ],
  },
  {
    id: 'aml-kyc',
    label: 'AML / KYC',
    description: 'Transaction monitoring, SAR filing, and sanctions screening.',
    tier: 'VP',
    classification: 'RESTRICTED',
    kpis: [
      { label: 'Monitored Transactions (30d)', value: '1.24M', delta: '+3.2%', trend: 'up' },
      { label: 'SAR Candidates (Pending)', value: '47', delta: '-8', trend: 'down' },
      { label: 'Sanctions Screening Hits', value: '12', delta: '+2', trend: 'up' },
      { label: 'High-Risk Client Count', value: '318', delta: '+14', trend: 'up' },
      { label: 'False-Positive Rate (TM)', value: '31.4%', delta: '-1.8%', trend: 'down' },
      { label: 'EDD Reviews Overdue', value: '9', delta: '+3', trend: 'up' },
    ],
    news: [
      { headline: 'FinCEN updates SAR filing thresholds for MSBs and banks', source: 'FinCEN Advisory', date: '2026-06-19', summary: 'New guidance clarifies when structuring below $10,000 triggers mandatory SAR filing — cumulative aggregation rule now explicitly includes intra-day patterns.' },
      { headline: 'EU AMLA begins operational supervisory assessments', source: 'EU AMLA Press', date: '2026-06-14', summary: 'The new EU Anti-Money Laundering Authority has issued its first supervisory questionnaire to 40 obliged entities.' },
      { headline: 'FATF plenary updates grey list — three jurisdictions added, one removed', source: 'FATF Plenary Outcomes', date: '2026-06-09', summary: 'Enhanced due diligence requirements now apply to transactions with newly listed jurisdictions.' },
      { headline: 'OCC issues guidance on AI use in transaction monitoring systems', source: 'OCC Bulletin', date: '2026-06-03', summary: 'Supervisory expectations for model risk management when ML replaces rules-based alert generation.' },
    ],
    articles: [
      { title: 'The Five Pillars of an AML Program', summary: 'US BSA-compliant AML programs must include: (1) internal policies/procedures; (2) a designated compliance officer; (3) ongoing employee training; (4) independent testing/audit; and (5) a customer due diligence program (the "fifth pillar" added by FinCEN in 2016). FATF\'s 40 Recommendations structure the global equivalent.', readTime: '6 min', difficulty: 'Core' },
      { title: 'KYC vs AML — Why Regulators Distinguish Them', summary: 'KYC is a subset of AML. KYC covers customer identification (CIP), beneficial ownership verification, and risk classification at onboarding. AML extends to ongoing monitoring, reporting (SARs/STRs), and program governance across the client lifecycle. Conflating them creates gaps in ongoing monitoring obligations.', readTime: '5 min', difficulty: 'Intro' },
      { title: 'How Transaction Monitoring Works — Rules vs ML', summary: 'Rule-based TMS fire alerts on deterministic thresholds (e.g. structuring near $10k, rapid movement, geographic mismatch). ML-based systems use anomaly detection and peer-group clustering to identify behavioral deviation. Hybrid approaches reduce false positives — industry average ~30% — while meeting defensibility requirements. SAR-to-alert ratios of 2-5% are typical.', readTime: '8 min', difficulty: 'Advanced' },
      { title: 'Sanctions and PEP Screening', summary: 'Obliged entities must screen customers and transactions against OFAC SDN, EU consolidated list, UN Security Council list, and jurisdiction-specific lists. PEP screening covers senior political figures and their associates. Screening must occur at onboarding AND transaction-level. Fuzzy-matching thresholds must balance hit rate vs false-positive volume.', readTime: '7 min', difficulty: 'Core' },
      { title: 'Writing a Defensible Suspicious Activity Report', summary: 'A SAR must describe WHO, WHAT, WHEN, WHERE, WHY in plain language without tipping off the subject. The 5W narrative is the most scrutinized element in exam reviews. SAR quality matters: FinCEN has issued guidance that low-quality SARs with boilerplate language may not satisfy BSA obligations. Retain supporting documentation for 5 years.', readTime: '7 min', difficulty: 'Core' },
      { title: 'Reducing False-Positive Rates in TM Systems', summary: 'Industry average false-positive rate is ~30%; some legacy implementations exceed 90%. Tuning approaches: scenario back-testing, alert-to-SAR funnel analysis, dynamic threshold adjustment, customer risk scoring integration. NIST and FSSCC guidance covers model governance for TM systems. Regulators increasingly expect documented tuning rationale.', readTime: '8 min', difficulty: 'Advanced' },
    ],
    quickLinks: [
      { label: 'FinCEN (US FIU)', url: 'https://www.fincen.gov/' },
      { label: 'FATF 40 Recommendations', url: 'https://www.fatf-gafi.org/en/topics/fatf-recommendations.html' },
      { label: 'EU AMLA', url: 'https://www.amla.europa.eu/' },
      { label: 'OFAC Sanctions Lists', url: 'https://ofac.treasury.gov/sanctions-list-service' },
      { label: 'OCC BSA/AML Resource Page', url: 'https://www.occ.gov/topics/supervision-and-examination/bsa/index-bsa.html' },
    ],
  },
  {
    id: 'liquidity',
    label: 'Liquidity',
    description: 'LCR, NSFR, HQLA classification, and contingency funding.',
    tier: 'VP',
    classification: 'CONFIDENTIAL',
    kpis: [
      { label: 'LCR (30-Day)', value: '121.4%', delta: '-2.1%', trend: 'down' },
      { label: 'NSFR (1-Year)', value: '108.7%', delta: '+0.4%', trend: 'up' },
      { label: 'HQLA Buffer', value: '$18.3B', delta: '+$0.2B', trend: 'up' },
      { label: 'Net Cash Outflow (30d)', value: '$15.1B', delta: '+$0.6B', trend: 'up' },
      { label: 'Contingency Capacity', value: '$6.2B', delta: '-$0.1B', trend: 'down' },
    ],
    news: [
      { headline: 'Fed proposes enhanced LCR disclosure requirements for Category II banks', source: 'Federal Reserve', date: '2026-06-20', summary: 'Proposed daily public disclosure of LCR components, including HQLA composition and inflow/outflow breakdown.' },
      { headline: 'BIS publishes post-SVB liquidity framework review', source: 'BIS Working Papers', date: '2026-06-15', summary: 'Analysis concludes Basel III LCR would not have prevented SVB failure due to tailoring exemptions and deposit run velocity.' },
      { headline: 'ECB tightens NSFR monitoring for bank branches with cross-border operations', source: 'ECB Supervisory Newsletter', date: '2026-06-10', summary: 'Single Supervisory Mechanism updates guidance on intra-group funding stability assumptions in NSFR.' },
      { headline: 'Intraday liquidity stress simulations added to EBA supervisory handbook', source: 'EBA Publications', date: '2026-06-04', summary: 'New guidance covers real-time gross settlement monitoring expectations for systemically important payment banks.' },
    ],
    articles: [
      { title: 'LCR Explained — Formula, Components, and the 100% Minimum', summary: 'LCR = HQLA / Net Cash Outflows over a 30-day stress scenario. Basel III minimum is 100%; most large banks operate at 120%+. The stress scenario assumes 25-75% runoff on retail deposits (depending on insurance) and 100% runoff on wholesale unsecured funding. Monitored daily, reported approximately monthly to supervisors.', readTime: '7 min', difficulty: 'Core' },
      { title: 'HQLA Tiers — What Qualifies and What Doesn\'t', summary: 'Level 1: cash, central bank reserves, 0% risk-weight sovereigns — no haircut, no cap. Level 2A: covered bonds, non-0% sovereigns — 15% haircut, capped at 40% of HQLA. Level 2B: RMBS, corporate bonds, equities — 25-50% haircut, capped at 15% of HQLA. Assets must be unencumbered, liquid in private markets, and not pledged as collateral.', readTime: '8 min', difficulty: 'Core' },
      { title: 'NSFR and Structural Funding Risk', summary: 'NSFR = Available Stable Funding / Required Stable Funding, minimum 100%, over a 1-year horizon. ASF factors assign higher weights to stable funding (retail deposits, long-term debt). RSF factors assign weights to assets based on their liquidity need. Primary management lever is extending liability duration or replacing short-term wholesale with long-term issuance.', readTime: '7 min', difficulty: 'Core' },
      { title: 'Runoff Rates and the 75% Inflow Cap', summary: 'Basel III applies behavioral runoff rates to liability categories: insured retail deposits 3-10%, uninsured retail 10-20%, operational wholesale 25%, non-operational wholesale 100%, secured funding 0-25% depending on collateral quality. Inflows are capped at 75% of outflows, ensuring the bank always holds a net liquidity buffer even if large receivables are expected.', readTime: '8 min', difficulty: 'Advanced' },
      { title: 'Contingency Funding Plans', summary: 'A CFP documents the bank\'s strategy for surviving a liquidity stress event. It must include early warning indicators (EWIs), escalation triggers, and pre-positioned liquidity sources (repo lines, FHLB access, central bank standing facilities). Regulators expect CFPs to be tested annually via tabletop exercises. SVB lacked access to contingency funding on the day of its failure.', readTime: '6 min', difficulty: 'Core' },
      { title: 'Intraday Liquidity — The Gap the Ratios Miss', summary: 'LCR and NSFR measure end-of-day positions but not intraday timing mismatches in payment systems (Fedwire, CHIPS, TARGET2). BCBS monitoring tools for intraday liquidity were introduced in 2013 but are not binding minimum ratios. Intraday credit lines and gridlock resolution mechanisms are the primary management tools.', readTime: '6 min', difficulty: 'Advanced' },
    ],
    quickLinks: [
      { label: 'BIS Basel III Liquidity Framework', url: 'https://www.bis.org/bcbs/liquidity.htm' },
      { label: 'Federal Reserve Liquidity Coverage Rule', url: 'https://www.federalreserve.gov/supervisionreg/topics/liquidity_risk.htm' },
      { label: 'EBA Liquidity Standards', url: 'https://www.eba.europa.eu/regulation-and-policy/liquidity-risk' },
      { label: 'BIS Intraday Liquidity Monitoring', url: 'https://www.bis.org/publ/bcbs248.htm' },
    ],
  },
  {
    id: 'regulatory-reporting',
    label: 'Regulatory Reporting',
    description: 'Basel III, CCAR/DFAST, FRTB, and data quality governance.',
    tier: 'MD',
    classification: 'RESTRICTED',
    kpis: [
      { label: 'CET1 Ratio', value: '13.4%', delta: '+0.3%', trend: 'up' },
      { label: 'Total Capital Ratio', value: '16.1%', delta: '+0.2%', trend: 'up' },
      { label: 'RWA (Total)', value: '$284B', delta: '+$3.2B', trend: 'up' },
      { label: 'CCAR Submission Status', value: 'FILED', delta: '', trend: 'neutral' },
      { label: 'Data Quality Exceptions', value: '18', delta: '-4', trend: 'down' },
    ],
    news: [
      { headline: 'Basel III endgame final rule effective date confirmed — US implementation', source: 'Federal Reserve', date: '2026-06-22', summary: 'Agencies confirm phased implementation beginning July 2026 with full compliance required by 2030 for Category I/II banks.' },
      { headline: 'CCAR 2026 results published — all 31 banks above minimums', source: 'Federal Reserve Press', date: '2026-06-20', summary: 'Stress capital buffer requirements range from 2.5% to 4.8% under the severely adverse scenario.' },
      { headline: 'EBA launches 2026 EU-wide stress test methodology consultation', source: 'EBA Stress Test', date: '2026-06-12', summary: 'Proposed macro scenarios include a 6.5% EU GDP contraction and 50bps sovereign spread widening.' },
      { headline: 'BCBS report flags cross-jurisdictional Pillar 3 disclosure inconsistencies', source: 'BCBS Review', date: '2026-06-06', summary: 'Analysis of 30 G-SIBs finds material divergence in RWA density reporting across business lines.' },
    ],
    articles: [
      { title: 'Basel III Capital Framework — CET1, AT1, and Tier 2', summary: 'Common Equity Tier 1 (CET1) is the highest quality capital: common shares, retained earnings, minus regulatory deductions (goodwill, DTAs, etc.). AT1 absorbs losses on a going-concern basis (CoCos). Tier 2 provides gone-concern absorption. Minimum ratios: 4.5% CET1, 6% Tier 1, 8% Total Capital plus combined buffers (2.5% conservation + up to 2.5% countercyclical + G-SIB surcharge).', readTime: '8 min', difficulty: 'Core' },
      { title: 'CCAR and DFAST — Stress Testing Requirements', summary: 'CCAR (Comprehensive Capital Analysis and Review) governs capital distribution (dividends, buybacks) for large US banks. DFAST is the public disclosure component. Banks project 9 quarters of revenues, losses, and capital under Fed scenarios. The stress capital buffer (SCB = max CET1 decline + 2.5%) is binding on dividends.', readTime: '9 min', difficulty: 'Advanced' },
      { title: 'FRTB — Impact on Regulatory Capital Reporting', summary: 'FRTB replaces the current market risk framework. IMA desks face P&L attribution and risk-factor eligibility tests; failure rolls back to the more punitive SA. SA introduces a standardized sensitivities-based approach with residual risk add-ons. Most banks expect 30-70% IMA capital increase versus the current VaR framework.', readTime: '9 min', difficulty: 'Advanced' },
      { title: 'Risk Data Aggregation — BCBS 239 Requirements', summary: 'BCBS 239 requires G-SIBs to aggregate risk data accurately within one business day (intraday for stress scenarios). Principles cover data architecture, IT infrastructure, accuracy, completeness, timeliness, and adaptability. Supervisors have cited BCBS 239 non-compliance consistently since 2016; a clean report remains elusive for most large banks.', readTime: '7 min', difficulty: 'Core' },
      { title: 'Pillar 3 Disclosure and Comparability', summary: 'Pillar 3 templates (tables and tables) are prescribed by BCBS. Key disclosures: RWA by risk type, capital ratios, leverage, liquidity, remuneration, and model information for IMA banks. The 2024 BCBS comparative analysis found that RWAD (RWA density) varies 2x across banks with similar business models — driving pressure for output floors.', readTime: '6 min', difficulty: 'Core' },
    ],
    quickLinks: [
      { label: 'BCBS Basel III Full Text', url: 'https://www.bis.org/bcbs/publ/d424.htm' },
      { label: 'Federal Reserve CCAR/DFAST', url: 'https://www.federalreserve.gov/supervisionreg/ccar.htm' },
      { label: 'EBA Pillar 3 Standards', url: 'https://www.eba.europa.eu/regulation-and-policy/pillar-3-disclosures' },
      { label: 'BCBS 239 Principles', url: 'https://www.bis.org/publ/bcbs239.htm' },
    ],
  },
  {
    id: 'treasury',
    label: 'Treasury',
    description: 'IRRBB, capital planning, funds transfer pricing, and balance-sheet management.',
    tier: 'MD',
    classification: 'RESTRICTED',
    kpis: [
      { label: 'NII Sensitivity (+100bp)', value: '+$142M', delta: '+$8M', trend: 'up' },
      { label: 'EVE Sensitivity (+200bp)', value: '-$318M', delta: '-$22M', trend: 'down' },
      { label: 'Avg FTP Spread (Corp)', value: '148 bps', delta: '+6 bps', trend: 'up' },
      { label: 'Capital Surplus vs Buffer', value: '$2.1B', delta: '-$0.1B', trend: 'down' },
      { label: 'Duration of Equity', value: '3.8 yr', delta: '+0.2 yr', trend: 'up' },
    ],
    news: [
      { headline: 'ECB publishes final IRRBB supervisory outlier test thresholds for 2026', source: 'ECB Banking Supervision', date: '2026-06-21', summary: 'Revised SOT triggers at -15% EVE change (previously -20%) signal tighter expectations on ALM books.' },
      { headline: 'Fed confirms rate path: one cut expected Q4 2026, two in 2027', source: 'Federal Reserve Statement', date: '2026-06-18', summary: 'Treasury teams reassessing fixed-rate asset strategies as rate normalization extends past 2027 base case.' },
      { headline: 'IRRBB model risk guidance updated by EBA — behavioral modeling scrutiny increases', source: 'EBA Guidelines', date: '2026-06-10', summary: 'New guidance covers prepayment model assumptions, non-maturity deposit stability assumptions, and basis risk measurement.' },
      { headline: 'Capital planning reforms — Basel III output floor impacts FTP structures', source: 'Risk.net', date: '2026-06-04', summary: 'Output floor implementation raises RWA for low-IRB portfolios, forcing FTP recalibration for mortgage and SME books.' },
    ],
    articles: [
      { title: 'IRRBB — Interest Rate Risk in the Banking Book', summary: 'IRRBB captures sensitivity of NII and economic value of equity (EVE) to rate changes in the banking book (loans, deposits, HTM securities). Basel standards (BCBS d368) require 6 standardized rate shock scenarios. The supervisory outlier test flags banks where EVE falls >15% of Tier 1 capital under a +/-200bp parallel shock.', readTime: '8 min', difficulty: 'Core' },
      { title: 'Funds Transfer Pricing — Allocating the Cost of Funds', summary: 'FTP charges business lines for the funding cost of their assets (lending) and credits them for the funding value of their liabilities (deposits). A pool FTP uses a single blended rate; a matched-maturity FTP uses the swap curve for each tenor. FTP directly determines loan profitability and deposit product economics.', readTime: '7 min', difficulty: 'Core' },
      { title: 'Non-Maturity Deposits — The Most Judgmental Assumption in ALM', summary: 'Demand deposits and savings accounts have no contractual maturity but behave stably in practice. Banks model them with a "replicating portfolio" — a blend of short-to-medium tenors that mimics the observed rate sensitivity of the deposit balance. Regulatory guidance (BCBS d368, EBA GL/2022/14) limits maximum maturity assumptions to 5 years average / 10 years max.', readTime: '8 min', difficulty: 'Advanced' },
      { title: 'Capital Planning Under Stress', summary: 'The capital plan must demonstrate that the bank maintains minimum ratios through both baseline and stress scenarios over a 3-5 year horizon. Key inputs: budget P&L, CCAR stress results, macroeconomic projections, and strategic initiatives. The stress capital buffer links CCAR results directly to binding regulatory capital minimums.', readTime: '7 min', difficulty: 'Advanced' },
      { title: 'Balance Sheet Management — Asset-Liability Committee', summary: 'The ALCO governs NII, EVE, liquidity, and capital objectives simultaneously. Key trade-offs: extending asset duration raises NII in a rising rate environment but increases EVE sensitivity; holding more HQLA reduces NII. ALCO decisions are documented as policies (limits, hedge strategies) reviewed at minimum quarterly.', readTime: '6 min', difficulty: 'Core' },
    ],
    quickLinks: [
      { label: 'BCBS IRRBB Standards (d368)', url: 'https://www.bis.org/bcbs/publ/d368.htm' },
      { label: 'EBA IRRBB Guidelines', url: 'https://www.eba.europa.eu/regulation-and-policy/interest-rate-risk' },
      { label: 'Federal Reserve Capital Planning', url: 'https://www.federalreserve.gov/supervisionreg/topics/large-bank-capital-requirements.htm' },
      { label: 'BIS Balance Sheet Management', url: 'https://www.bis.org/publ/work652.htm' },
    ],
  },
  {
    id: 'trade-surveillance',
    label: 'Trade Surveillance',
    description: 'Spoofing, layering, wash trades, and MAR compliance.',
    tier: 'VP',
    classification: 'RESTRICTED',
    kpis: [
      { label: 'Alerts Generated (30d)', value: '1,842', delta: '+64', trend: 'up' },
      { label: 'True Positive Rate', value: '6.8%', delta: '+0.4%', trend: 'up' },
      { label: 'Escalations to Compliance', value: '31', delta: '-5', trend: 'down' },
      { label: 'Regulatory Inquiries Open', value: '3', delta: '0', trend: 'neutral' },
      { label: 'Avg Alert Investigation Time', value: '4.2 hr', delta: '-0.3 hr', trend: 'down' },
    ],
    news: [
      { headline: 'ESMA publishes updated MAR guidelines on algorithmic trading surveillance', source: 'ESMA Publication', date: '2026-06-20', summary: 'Updated Q&A clarifies spoofing detection obligations for HFT firms operating across multiple EU venues.' },
      { headline: 'CFTC charges three firms with wash trading across crypto and futures markets', source: 'CFTC Press Release', date: '2026-06-15', summary: 'First enforcement action applying CFTC wash trading rules to digital asset derivatives post-FTX regulatory framework.' },
      { headline: 'SEC issues risk alert on layering detection gaps in equity surveillance programs', source: 'SEC OCIE Alert', date: '2026-06-09', summary: 'Examination findings show 40% of reviewed broker-dealers lack cross-venue order book reconstruction capability.' },
      { headline: 'FCA fines bank GBP 28M for inadequate market abuse controls', source: 'FCA Final Notice', date: '2026-06-03', summary: 'Systems lacked ability to identify spoofing patterns across correlated instruments in rates and swaps.' },
    ],
    articles: [
      { title: 'Spoofing and Layering — How They Work and How to Detect Them', summary: 'Spoofing involves placing large visible orders with intent to cancel before execution to move prices. Layering is placing multiple orders at different price levels to create a false impression of depth. Both violate MAR (EU), the Dodd-Frank Act, and CFTC regulations. Detection requires order-to-trade ratio analysis, cancel-to-fill ratios, and price impact modeling.', readTime: '7 min', difficulty: 'Core' },
      { title: 'Wash Trading — Detection in Equities and Derivatives', summary: 'Wash trading is simultaneously buying and selling the same instrument to create artificial volume. In equities, it can be detected via common beneficial ownership or offsetting order patterns. In derivatives, matched principal trades between affiliates are a common indicator. CFTC has the broadest wash trading prohibitions; MAR covers EU financial instruments.', readTime: '6 min', difficulty: 'Core' },
      { title: 'MAR — EU Market Abuse Regulation Framework', summary: 'MAR (596/2014) prohibits insider dealing, market manipulation, and unlawful disclosure of inside information across all EU trading venues. It requires issuers to maintain insider lists, implement market soundings procedures, and notify transactions by persons discharging managerial responsibilities (PDMRs). Investment firms must have detection systems proportionate to their trading activity.', readTime: '8 min', difficulty: 'Advanced' },
      { title: 'Alert Tuning and Reducing False Positives in Trade Surveillance', summary: 'Trade surveillance false-positive rates of 90%+ are common in rules-based systems. Tuning methodology: segment alerts by instrument/strategy/venue, back-test parameters against confirmed true positives, apply graduated thresholds, and document rationale for regulators. ML models using order book reconstruction can improve TPR significantly but require rigorous model governance.', readTime: '8 min', difficulty: 'Advanced' },
      { title: 'Cross-Asset Surveillance — The Cross-Instrument Problem', summary: 'Manipulators often execute in one instrument to move prices in a correlated instrument (e.g. spoofing bond futures to benefit in the cash bond). Cross-asset surveillance requires simultaneous monitoring of correlated instruments, which most legacy systems do not support. ESMA\'s 2025 MAR guidelines explicitly address cross-venue and cross-asset scenarios.', readTime: '7 min', difficulty: 'Advanced' },
    ],
    quickLinks: [
      { label: 'ESMA MAR Guidelines', url: 'https://www.esma.europa.eu/regulation/trading/market-abuse' },
      { label: 'CFTC Anti-Manipulation', url: 'https://www.cftc.gov/LawRegulation/CommodityExchangeAct/index.htm' },
      { label: 'FCA Market Abuse', url: 'https://www.fca.org.uk/markets/market-abuse' },
      { label: 'SEC Spoofing Enforcement', url: 'https://www.sec.gov/litigation/litreleases/spoofing' },
    ],
  },
  {
    id: 'wealth-management',
    label: 'Wealth Management',
    description: 'Suitability, rebalancing, and KYC for advice mandates.',
    tier: 'SENIOR',
    classification: 'CONFIDENTIAL',
    kpis: [
      { label: 'AUM (Discretionary)', value: '$2.8B', delta: '+$0.1B', trend: 'up' },
      { label: 'Suitability Reviews Due', value: '42', delta: '-8', trend: 'down' },
      { label: 'Portfolio Drift (Avg)', value: '3.2%', delta: '+0.4%', trend: 'up' },
      { label: 'Client Complaints (30d)', value: '3', delta: '-1', trend: 'down' },
    ],
    news: [
      { headline: 'SEC Reg BI examinations: suitability documentation still top deficiency', source: 'SEC OCIE', date: '2026-06-18', summary: 'Examination findings show inadequate documentation of best-interest analysis in 38% of reviewed RIA firms.' },
      { headline: 'FCA Consumer Duty outcomes assessment deadline passes — FCA to publish findings', source: 'FCA', date: '2026-06-14', summary: 'Wealth managers must demonstrate client outcomes across 4 duties: products, price, consumer understanding, support.' },
      { headline: 'ESG suitability requirements come into force under MiFID II amendment', source: 'ESMA MiFID II Update', date: '2026-06-07', summary: 'Advisors must now ask about sustainability preferences and document the match to product ESG characteristics.' },
      { headline: 'Ultra-high-net-worth migration to family offices accelerates', source: 'Wealth Management Review', date: '2026-06-02', summary: 'Bespoke family office structures increasingly preferred by clients with AUM above $50M for tax and succession planning.' },
    ],
    articles: [
      { title: 'Suitability and Best Interest — Reg BI vs MiFID II', summary: 'US Reg BI (2020) requires broker-dealers to act in the client\'s best interest at time of recommendation, document the analysis, and avoid conflicts. EU MiFID II suitability requires matching product risk/complexity to client knowledge, experience, financial situation, and objectives. Both require annual review and documented rationale.', readTime: '7 min', difficulty: 'Core' },
      { title: 'Portfolio Rebalancing — Strategic and Tactical Approaches', summary: 'Calendar rebalancing (monthly/quarterly) is simple but ignores drift magnitude. Threshold rebalancing triggers when an asset class drifts beyond a band (e.g. +/-5%). Tolerance-band rebalancing minimizes unnecessary turnover. Tax-aware rebalancing uses tax-loss harvesting to offset gains. Drift >5% from strategic allocation typically triggers mandatory review in discretionary mandates.', readTime: '6 min', difficulty: 'Core' },
      { title: 'KYC for Wealth Advice — Beyond Identity Verification', summary: 'KYC in wealth management extends beyond AML-KYC to include investment profile: risk tolerance, time horizon, liquidity needs, tax situation, and ESG preferences. MiFID II explicitly requires ESG preference documentation from August 2022. The investment profile must be refreshed when material life events occur and at minimum annually.', readTime: '6 min', difficulty: 'Core' },
      { title: 'Alternative Investments in Wealth Portfolios', summary: 'Alternatives (private equity, hedge funds, real assets, private credit) improve diversification but add illiquidity, fee, and transparency risk. MiFID II complex product rules and US accredited investor definitions limit distribution. Suitability analysis must document the client\'s ability to hold illiquid assets and withstand the full loss.', readTime: '7 min', difficulty: 'Advanced' },
    ],
    quickLinks: [
      { label: 'SEC Regulation Best Interest', url: 'https://www.sec.gov/regulation-best-interest' },
      { label: 'FCA Consumer Duty', url: 'https://www.fca.org.uk/firms/consumer-duty' },
      { label: 'ESMA MiFID II Suitability', url: 'https://www.esma.europa.eu/regulation/mifid-ii' },
      { label: 'FINRA Suitability Rules', url: 'https://www.finra.org/rules-guidance/rulebooks/finra-rules/2111' },
    ],
  },
  {
    id: 'compliance',
    label: 'Compliance',
    description: 'Conduct risk, conflicts of interest, and regulatory change management.',
    tier: 'JUNIOR',
    classification: 'INTERNAL',
    kpis: [
      { label: 'Open Regulatory Obligations', value: '147', delta: '+8', trend: 'up' },
      { label: 'Policy Exceptions Pending', value: '12', delta: '-3', trend: 'down' },
      { label: 'Training Completion Rate', value: '94.2%', delta: '+1.1%', trend: 'up' },
      { label: 'Conduct Incidents (90d)', value: '7', delta: '-2', trend: 'down' },
    ],
    news: [
      { headline: 'FCA Dear CEO letter on cultural and conduct risk in wholesale banking', source: 'FCA Supervisory', date: '2026-06-19', summary: 'Expectations raised for senior manager accountability, especially in fixed income and FX trading conduct.' },
      { headline: 'DOJ continues FCPA enforcement at record pace — 12 actions YTD 2026', source: 'DOJ Press Release', date: '2026-06-13', summary: 'Foreign Corrupt Practices Act actions focus on financial intermediaries and third-party payment channels.' },
      { headline: 'Regulatory change volume at 5-year high — compliance teams under strain', source: 'Thomson Reuters Reg Report', date: '2026-06-08', summary: 'Average regulated financial institution tracked 217 regulatory changes per day globally in Q1 2026.' },
      { headline: 'SMCR senior manager certification renewal cycle begins', source: 'FCA SMCR Update', date: '2026-06-02', summary: 'Firms must re-certify all Senior Management Functions by September 2026 under enhanced FCA assessment framework.' },
    ],
    articles: [
      { title: 'Conduct Risk — What It Is and Why It Matters', summary: 'Conduct risk is the risk that employee behavior leads to poor customer outcomes, market integrity issues, or regulatory censure. It encompasses mis-selling, benchmark manipulation, conflicts of interest, and financial crime facilitation. The FCA and PRA have increasingly linked conduct failures to senior manager accountability under SMCR.', readTime: '5 min', difficulty: 'Intro' },
      { title: 'Conflicts of Interest — Identification and Management', summary: 'MiFID II requires firms to identify, prevent, manage, and disclose conflicts of interest. Common conflicts: proprietary trading vs client execution, investment banking vs research, intra-group lending vs best execution. Management measures include information barriers (Chinese walls), remuneration policies, and disclosure to clients where conflicts cannot be managed.', readTime: '7 min', difficulty: 'Core' },
      { title: 'Regulatory Change Management — From Alert to Implementation', summary: 'A robust RCM process: horizon scanning (via regulatory alerts, consultations, industry associations), impact assessment, gap analysis, implementation planning, evidence of compliance, and audit trail. With 200+ changes per day globally, automated regulatory intelligence tools are increasingly necessary. The SMF16 (SMCR) role typically owns the RCM program.', readTime: '7 min', difficulty: 'Core' },
      { title: 'SMCR — Senior Managers and Certification Regime', summary: 'SMCR (UK) replaced the Approved Persons Regime. Senior Manager Functions (SMFs) require FCA/PRA pre-approval and carry a Duty of Responsibility: SM is accountable if they fail to take reasonable steps to prevent breaches in their area. Certification Functions are certified annually by the firm (not the regulator). Conduct Rules apply to all staff.', readTime: '7 min', difficulty: 'Advanced' },
      { title: 'Three Lines of Defense — Model for Compliance Architecture', summary: 'First line: business units own risk and controls. Second line: risk and compliance functions set policy, monitor, and challenge. Third line: internal audit independently assures. Regulator expectation is clear separation of roles and escalation paths. In practice, under-resourced compliance functions often blur lines 1 and 2.', readTime: '5 min', difficulty: 'Core' },
    ],
    quickLinks: [
      { label: 'FCA Conduct Rules', url: 'https://www.fca.org.uk/firms/senior-managers-certification-regime' },
      { label: 'SEC Compliance Program Rules', url: 'https://www.sec.gov/compliance' },
      { label: 'FINRA Compliance Resources', url: 'https://www.finra.org/rules-guidance/compliance-tools' },
      { label: 'DOJ FCPA Resource Guide', url: 'https://www.justice.gov/criminal-fraud/foreign-corrupt-practices-act' },
    ],
  },
];

// Quarterly time-series (SYNTHETIC) so period queries like "Q4 results" resolve to
// real data instead of hitting the no-fabrication guardrail. Last column (Q2 2026)
// aligns with each advisor's current KPI value. Today is in Q2 2026, so the most
// recent completed quarter referenced by "Q4" is Q4 2025.
const QUARTERS = ['Q3 2025', 'Q4 2025', 'Q1 2026', 'Q2 2026'];

const QUARTERLY = {
  'portfolio-analytics': [
    { label: 'AUM Under Analysis', values: ['$3.9B', '$4.0B', '$4.1B', '$4.2B'] },
    { label: 'Tracking Error (Ann.)', values: ['1.71%', '1.79%', '1.88%', '1.84%'] },
    { label: 'Information Ratio', values: ['0.66', '0.69', '0.71', '0.74'] },
  ],
  'credit-risk': [
    { label: 'Portfolio Expected Loss', values: ['$119M', '$122M', '$124M', '$128M'] },
    { label: 'Avg PD (Corp Book)', values: ['1.21%', '1.28%', '1.36%', '1.42%'] },
    { label: 'NPL Ratio', values: ['1.8%', '1.9%', '2.0%', '2.1%'] },
  ],
  'market-risk': [
    { label: '1-Day 99% VaR', values: ['$41.2M', '$43.8M', '$45.1M', '$47.3M'] },
    { label: 'Stressed VaR (10-Day)', values: ['$228M', '$222M', '$219M', '$214M'] },
    { label: 'Backtesting Exceptions (250d)', values: ['2', '3', '3', '4'] },
  ],
  'aml-kyc': [
    { label: 'Monitored Transactions (30d)', values: ['1.11M', '1.16M', '1.20M', '1.24M'] },
    { label: 'SAR Candidates (Pending)', values: ['52', '49', '55', '47'] },
    { label: 'False-Positive Rate (TM)', values: ['34.8%', '33.6%', '33.2%', '31.4%'] },
  ],
  'liquidity': [
    { label: 'LCR (30-Day)', values: ['117.9%', '119.2%', '120.6%', '121.4%'] },
    { label: 'NSFR (1-Year)', values: ['106.1%', '107.0%', '108.2%', '108.7%'] },
    { label: 'HQLA Buffer', values: ['$17.1B', '$17.6B', '$18.0B', '$18.3B'] },
  ],
  'regulatory-reporting': [
    { label: 'CET1 Ratio', values: ['12.8%', '13.0%', '13.2%', '13.4%'] },
    { label: 'Total Capital Ratio', values: ['15.6%', '15.8%', '15.9%', '16.1%'] },
    { label: 'RWA (Total)', values: ['$272B', '$277B', '$281B', '$284B'] },
  ],
  'treasury': [
    { label: 'NII Sensitivity (+100bp)', values: ['+$121M', '+$128M', '+$135M', '+$142M'] },
    { label: 'EVE Sensitivity (+200bp)', values: ['-$276M', '-$291M', '-$305M', '-$318M'] },
    { label: 'Avg FTP Spread (Corp)', values: ['134 bps', '139 bps', '144 bps', '148 bps'] },
  ],
  'trade-surveillance': [
    { label: 'Alerts Generated (30d)', values: ['1,610', '1,704', '1,788', '1,842'] },
    { label: 'True Positive Rate', values: ['5.9%', '6.2%', '6.5%', '6.8%'] },
    { label: 'Escalations to Compliance', values: ['38', '34', '36', '31'] },
  ],
  'wealth-management': [
    { label: 'AUM (Discretionary)', values: ['$2.5B', '$2.6B', '$2.7B', '$2.8B'] },
    { label: 'Suitability Reviews Due', values: ['51', '47', '49', '42'] },
    { label: 'Portfolio Drift (Avg)', values: ['2.6%', '2.8%', '3.0%', '3.2%'] },
  ],
  'compliance': [
    { label: 'Open Regulatory Obligations', values: ['128', '134', '141', '147'] },
    { label: 'Training Completion Rate', values: ['91.4%', '92.3%', '93.1%', '94.2%'] },
    { label: 'Conduct Incidents (90d)', values: ['11', '9', '8', '7'] },
  ],
};

for (const advisor of ADVISORS) {
  if (QUARTERLY[advisor.id]) {
    advisor.quarterly = { periods: QUARTERS, series: QUARTERLY[advisor.id] };
  }
}

export default ADVISORS;
