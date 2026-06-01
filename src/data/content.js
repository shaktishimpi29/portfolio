// =============================================================================
//  content.js  —  SINGLE SOURCE OF TRUTH
//  Everything the site shows lives here. Edit this file to update the site.
//  All content is pulled from Shaktiprasad Shimpi's resume. Nothing invented.
//
//  >>> PLACEHOLDERS TO REPLACE <<<
//  - Project `code` / `live` links are "PLACEHOLDER" (resume says
//    "code available on request" — there are no public repo/demo URLs yet).
//    Paste real URLs when you have them; the UI shows a muted "add link" chip
//    until then.
//  - `resumeUrl` below is optional — drop a PDF in /public and point to it.
// =============================================================================

export const profile = {
  name: 'Shaktiprasad Shimpi',
  // Title line shown under the name
  title: 'Quantitative Finance · Algorithmic Trading Technology · Technical Program Management',
  credentials: ['PMP®', 'EPAT® (QuantInsti)', 'MBA Finance', 'DASSM'],
  tagline: 'Bridging trading-desk strategy and engineering execution.',
  location: 'Dallas, TX',
  email: 'shakti_shimpi@yahoo.com',
  phone: '+1 (469) 794-6393',
  linkedin: 'https://www.linkedin.com/in/shaktishimpi/',
  github: 'https://github.com/shaktishimpi29',
  credly: 'https://www.credly.com/users/shaktiprasad-shimpi/badges',
  resumeUrl: 'PLACEHOLDER', // optional: drop a PDF in /public and set e.g. '/Shaktiprasad_Shimpi_Resume.pdf'
}

// Headline metrics shown as instrument-style readouts in the hero
export const metrics = [
  { value: '20+', label: 'Years tech program leadership' },
  { value: '2006', label: 'Trading markets since' },
  { value: '$5M+', label: 'Program budgets managed' },
  { value: '25+', label: 'Global team members led' },
]

export const about = [
  'Quantitative finance practitioner and EPAT®-certified algorithmic trader with 20+ years of enterprise technology program leadership at IBM. Holds an MBA in Finance and has actively traded Indian and US markets since 2006 — executing multi-leg options strategies (Iron Condors, Butterflies, Double Calendars, Double Diagonals) in live market conditions.',
  'Built Python-based backtesting systems, options signal scanners, and real-time risk dashboards. Proven ability to translate complex quantitative concepts into actionable technology programs and to bridge trading-desk requirements with engineering execution — a combination sought by FinTech firms, prop trading shops, and capital markets technology organizations.',
]

// Quick facts strip (About section)
export const facts = [
  { label: 'Global experience', value: 'USA · India · Mexico · Brazil · Philippines · New Zealand' },
  { label: 'Languages', value: 'English & Hindi & Marathi (Fluent) · Gujarati (Good) · German (Basic)' },
  { label: 'Interests', value: 'Options market microstructure · Algorithmic strategy design · Chess' },
]

// Skills grouped by the candidate's ACTUAL competencies (from resume).
export const skills = [
  {
    group: 'Quant & Trading',
    items: ['Iron Condor', 'Butterfly', 'Double Calendar', 'Diagonal', 'Verticals', 'Futures', 'VaR', 'Greeks', 'IV Rank', 'Sharpe', 'Max Drawdown', 'Portfolio Risk'],
  },
  {
    group: 'Python (Quant Stack)',
    items: ['pandas', 'NumPy', 'backtrader', 'Plotly', 'Matplotlib', 'scikit-learn', 'statsmodels', 'yfinance', 'QuantLib (learning)'],
  },
  {
    group: 'Programming',
    items: ['Python', 'Java', 'SQL', 'VB.NET', 'ASP.NET', 'R (basic)'],
  },
  {
    group: 'Cloud & DevOps',
    items: ['AWS', 'Azure', 'GitHub', 'Jenkins', 'GitLab', 'CI/CD pipelines'],
  },
  {
    group: 'Program & Delivery',
    items: ['JIRA', 'Confluence', 'MS Project', 'Rally', 'Agile', 'SAFe', 'Scrum', 'Waterfall', 'PMBOK', 'ITIL'],
  },
  {
    group: 'Enterprise Platforms',
    items: ['IBM Maximo MAS 9 / 7.6.x', 'AEGIS (GIS)', 'TIBCO', 'DataPower', 'Sterling Integrator', 'Oracle', 'WebSphere'],
  },
]

// Projects — independently built on real market data. "code available on request",
// so links are PLACEHOLDER until real URLs exist.
export const projects = [
  {
    title: 'Options Strategy Backtester',
    type: 'Python · Quant',
    tags: ['Python', 'backtrader', 'pandas', 'NumPy'],
    description:
      'Backtests Iron Condors, Butterflies, Vertical Spreads, Double Calendars, and Double Diagonals with full Greeks tracking (Delta, Gamma, Theta, Vega).',
    bullets: [
      'Outputs Sharpe Ratio, Max Drawdown, Win Rate, and P&L attribution per leg.',
      'Tested across multiple expiry cycles on SPY, QQQ, and individual equities.',
    ],
    code: 'PLACEHOLDER',
    live: 'PLACEHOLDER',
  },
  {
    title: 'Unusual Options Activity Scanner',
    type: 'Python · Signals',
    tags: ['Python', 'yfinance', 'pandas'],
    description:
      'Scans for volume/OI ratio > 3x, premium > $25K, and DTE between 7–90 days to surface institutional flow.',
    bullets: [
      'Generates a ranked signal list with underlying price, IV rank, and strategy context.',
    ],
    code: 'PLACEHOLDER',
    live: 'PLACEHOLDER',
  },
  {
    title: 'Portfolio Risk Attribution Dashboard',
    type: 'Python · Risk Analytics',
    tags: ['Python', 'Plotly', 'yfinance', 'NumPy'],
    description:
      'Real-time computation of VaR (historical and parametric), portfolio Beta, Sharpe Ratio, and rolling volatility.',
    bullets: [
      'Interactive Plotly dashboard for equity portfolios with drill-down by sector and position.',
    ],
    code: 'PLACEHOLDER',
    live: 'PLACEHOLDER',
  },
  {
    title: 'Intraday Momentum Backtester',
    type: 'Python · Quant',
    tags: ['Python', 'pandas', 'backtrader'],
    description:
      'Rule-based entry on ±1% move from market open; configurable profit targets and end-of-day exit.',
    bullets: [
      'Tested on TSLA, NVDA, META, and IBM with transaction cost modeling.',
    ],
    code: 'PLACEHOLDER',
    live: 'PLACEHOLDER',
  },
  {
    title: 'Real-Time Financial Data Visualization with Python & Plotly',
    type: 'Published Article · QuantInsti (2019)',
    tags: ['Python', 'Plotly', 'Nowcasting'],
    description:
      'Article on nowcasting and live data visualization for financial markets, published on QuantInsti’s learning platform.',
    bullets: [],
    code: null, // article — no code repo
    live: 'PLACEHOLDER', // paste the QuantInsti article URL here
  },
]

// Experience — trading practice first (central to positioning), then IBM, then TCS.
export const experience = [
  {
    role: 'Independent Derivatives Trader',
    org: 'Self-Directed',
    location: 'US & Indian Markets',
    dates: '2006 – Present',
    bullets: [
      'Indian markets (NSE) since 2006: equity futures, index options (Nifty, Bank Nifty), and commodity futures — 15+ years of live capital deployment.',
      'US markets since 2021: ETFs, equities, and multi-leg options on SPY, QQQ, and individual names.',
      'Active strategies: Iron Condors, Butterflies, Double Calendars, Double Diagonals — all probability-defined, volatility-based setups managed through expiry.',
      'Risk discipline: position sizing by max loss per trade, portfolio heat limits, and IV-rank-based entry filters.',
    ],
  },
  {
    role: 'Technical Program Manager / Agile Owner / Release Manager',
    org: 'IBM',
    location: 'USA',
    dates: 'Jul 2008 – Present',
    awards: 'IBM T2EAM SPARK Award 2024 · Manager’s Choice Award 2014 · GIC Onsite Top Contributor 2014–2016',
    engagements: [
      {
        client: 'Oncor Electric (Sempra Energy) — Energy & Asset Management',
        dates: 'Apr 2019 – Present',
        bullets: [
          'Directed Maximo v7.6.1.3 → MAS 9 upgrade — a large-scale data migration and system integration program, analogous to a trading platform cutover and market-data infrastructure migration.',
          'Served concurrently as Release Manager, Agile Owner, and DevOps Manager across Integration, GIS (AEGIS), and Asset Management teams under tight SLA constraints.',
          'Managed onshore/offshore teams across the US, India, and Mexico (25+ resources) with zero critical production incidents during Go-Live and Hypercare.',
          'Led complex dependency management across TIBCO, DataPower, and Sterling Integrator — directly applicable to trade order management and post-trade processing integration.',
        ],
      },
      {
        client: 'T-Mobile (Sprint) — Telecom Billing Transformation',
        dates: 'Apr 2009 – Mar 2019',
        bullets: [
          'Led billing platform modernization of a high-volume transaction system, increasing success rates from 60% to 95% — equivalent in complexity to trading settlement and reconciliation platforms.',
          'Built a Python and Excel automation tool that reduced manual reporting effort by 90% and improved team productivity by 75%.',
          'Managed $5M+ program budgets and SLA governance across simultaneous workstreams; drove First Time Right to 95% and reduced Cycle Time by 85%.',
        ],
      },
      {
        client: 'Bank of New Zealand — Internet Banking Platform',
        dates: 'Aug 2008 – Mar 2009',
        bullets: [
          'Led Payments module development for a Java-based internet banking system (Spring Web Flow, JSF, Oracle, MQ Series).',
          'Ensured PCI-DSS compliance and led architecture decisions for secure, high-availability payment processing.',
        ],
      },
    ],
  },
  {
    role: 'Assistant System Engineer',
    org: 'Tata Consultancy Services',
    location: 'India',
    dates: 'Feb 2006 – Jul 2008',
    bullets: [
      'Developed Java/J2EE applications for GE Commercial Finance, interfacing FileNET P8 with Oracle; built reusable document migration services.',
      'Designed and delivered the Easy-Button document-management application; received client appreciation for on-time delivery.',
    ],
  },
]

// Certifications & Education (grouped exactly as on the resume)
export const credentials = [
  {
    group: 'Quant & Finance',
    items: [
      'EPAT® — Executive Program in Algorithmic Trading, QuantInsti (2019)',
      'MBA, Finance — ICFAI University (2015)',
    ],
  },
  {
    group: 'Project Management',
    items: [
      'PMP® — PMI (2014, active through 2026)',
      'Disciplined Agile Senior Scrum Master (DASSM) — PMI (2024)',
      'Professional Scrum Master I (PSM I) — Scrum.org (2020)',
      'SAFe® Agilist & SAFe® DevOps Practitioner (2019/2020)',
    ],
  },
  {
    group: 'Cloud & Technology',
    items: [
      'AWS Certified Cloud Practitioner (2023)',
      'Microsoft Certified Azure Fundamentals (2022)',
      'IBM Certified Deployment Professional — Maximo v8.0 (2023)',
      'Generative AI for Project Managers — IBM (2023)',
      'IBM Blue Core Coach & Garage Methodology Advocate (2022)',
    ],
  },
  {
    group: 'Education',
    items: [
      'MBA, Finance — ICFAI University (2015)',
      'B.E., Information Technology — North Maharashtra University (2005)',
    ],
  },
]

export const awards = [
  'IBM T2EAM SPARK Award (2024)',
  'KC PMI Chapter — Volunteer of the Month (Director, Web Communications)',
  'GIC Onsite Top Contributor (2014–2016)',
  'IBM Manager’s Choice Award (2014)',
  'Service Excellence Award (2011)',
  'Top Performer — TCS (2006)',
]

// Navbar links (smooth-scroll targets must match section ids)
export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
]
