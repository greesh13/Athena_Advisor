// Data-backed query engine for the offline / fallback advisor chat.
// It answers ONLY from the advisor's synthetic dataset (KPIs, news, articles).
// If nothing matches it says so explicitly and lists what it CAN answer —
// it never fabricates figures or regulatory citations.

const DISCLAIMER =
  'SYNTHETIC DATA — DEMO ONLY. This is not investment, legal, or regulatory advice and must not be used for regulatory filings or client-facing materials.';

const STOP = new Set([
  'the', 'and', 'for', 'vs', 'of', 'to', 'in', 'is', 'was', 'are', 'be', 'a', 'an',
  'on', 'at', 'by', 'my', 'me', 'we', 'show', 'what', 'whats', 'tell', 'give', 'get',
  'current', 'please', 'how', 'do', 'does', 'i', 'you', 'this', 'that', 'with', 'about',
]);

function tokens(s) {
  return s
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 2 && !STOP.has(w));
}

function pickBest(items, getLabel, qTokens) {
  let best = { item: null, score: 0 };
  for (const item of items) {
    const labelTokens = tokens(getLabel(item));
    let score = 0;
    for (const w of labelTokens) if (qTokens.includes(w)) score += 1;
    if (score > best.score) best = { item, score };
  }
  return best;
}

function formatDelta(k) {
  // k.delta already carries its own sign (e.g. "+3.2%", "-8"); don't prepend another.
  if (!k.delta || k.delta === '+' || k.delta === '-') return '';
  return ` (${k.delta} vs prior period)`;
}

function kpiOverview(advisor) {
  const lines = advisor.kpis.map((k) => `- ${k.label}: ${k.value}${formatDelta(k)}`).join('\n');
  return `Current synthetic metrics for ${advisor.label}:\n\n${lines}\n\n${DISCLAIMER}`;
}

function kpiAnswer(k, advisor) {
  const trend =
    k.trend === 'up' ? 'increased' : k.trend === 'down' ? 'decreased' : 'held roughly flat';
  const deltaTxt =
    k.delta && k.delta !== '+' && k.delta !== '-'
      ? ` It has ${trend} by ${k.delta} versus the prior reporting period.`
      : '';
  return `The current synthetic value of ${k.label} for ${advisor.label} is ${k.value}.${deltaTxt}\n\n${DISCLAIMER}`;
}

function quarterlyAnswer(advisor, q) {
  if (!advisor.quarterly) return null;
  const { periods, series } = advisor.quarterly;

  let idx = -1;

  // Explicit quarter, e.g. "Q4" or "Q4 2025"
  const m = q.match(/\bq([1-4])\b\s*('?\d{2,4})?/i);
  if (m) {
    const qNum = m[1];
    const yr = m[2] ? m[2].replace(/^'/, '').slice(-2) : null;
    periods.forEach((p, i) => {
      const pl = p.toLowerCase();
      if (!pl.includes('q' + qNum)) return;
      if (yr) {
        if (pl.includes(yr)) idx = i;
      } else if (idx === -1) {
        idx = i; // first period matching that quarter number
      }
    });
  }

  // Relative quarter references
  if (idx === -1 && /\b(this|current|latest)\s+quarter\b/.test(q)) idx = periods.length - 1;
  if (idx === -1 && /\b(last|previous|prior)\s+quarter\b/.test(q)) idx = periods.length - 2;

  if (idx >= 0) {
    const lines = series.map((s) => `- ${s.label}: ${s.values[idx]}`).join('\n');
    return `${advisor.label} — ${periods[idx]} results (synthetic):\n\n${lines}\n\n${DISCLAIMER}`;
  }

  // Otherwise return the full trend across all quarters.
  const header = ['Metric', ...periods].join('  |  ');
  const rows = series.map((s) => [s.label, ...s.values].join('  |  ')).join('\n');
  return `${advisor.label} — quarterly trend, ${periods[0]} to ${periods[periods.length - 1]} (synthetic):\n\n${header}\n${rows}\n\n${DISCLAIMER}`;
}

function newsAnswer(advisor) {
  const lines = advisor.news
    .slice(0, 4)
    .map((n) => `- ${n.headline}\n  ${n.source}, ${n.date}`)
    .join('\n');
  return `Latest illustrative ${advisor.label} headlines (synthetic — not live):\n\n${lines}\n\n${DISCLAIMER}`;
}

function articleAnswer(a, advisor) {
  return `${a.title}\n\n${a.summary}\n\n(${a.difficulty} level, ~${a.readTime} read. See the ${advisor.label} Topic Library for related articles.)\n\n${DISCLAIMER}`;
}

function fallback(advisor) {
  const examples = deriveExampleQueries(advisor)
    .map((e) => `- "${e}"`)
    .join('\n');
  return `I don't have synthetic data matching that query for ${advisor.label}, and I won't fabricate figures or regulatory citations that aren't in the demo dataset.\n\nHere is what I can answer with data:\n${examples}\n\n${DISCLAIMER}`;
}

// Four queries derived from the advisor's own data — each is guaranteed to resolve.
export function deriveExampleQueries(advisor) {
  const out = ['Show me all key metrics'];
  if (advisor.quarterly) out.push('Show Q4 results');
  if (advisor.kpis[0]) out.push(`What is the ${advisor.kpis[0].label}?`);
  out.push("What's the latest news?");
  if (advisor.articles[0]) out.push(`Explain: ${advisor.articles[0].title}`);
  return out;
}

export function answerQuery(question, advisor) {
  const q = question.toLowerCase().trim();
  const qTokens = tokens(q);

  // 1. Quarterly / period intent (Q1-Q4, "quarterly", "trend", "last quarter")
  if (
    /\bq[1-4]\b/i.test(q) ||
    /\b(quarter|quarterly|trend|history|historical|over time|year[- ]?to[- ]?date|ytd)\b/.test(q)
  ) {
    const answer = quarterlyAnswer(advisor, q);
    if (answer) return answer;
  }

  // 2. News intent
  if (/\b(news|headlines?|latest|updates?|recent|happening|going on)\b/.test(q)) {
    return newsAnswer(advisor);
  }

  // 3. Whole-dashboard / all-metrics intent
  if (
    /\b(metrics?|kpis?|dashboard|overview|snapshot|figures|numbers|stats)\b/.test(q) ||
    q.includes('show me all') ||
    q.includes('show all')
  ) {
    return kpiOverview(advisor);
  }

  // 4. Concept vs. specific-value intent
  const wantsConcept =
    /\b(explain|how|why|define|definition|what is|whats|difference|guide|overview of|introduction)\b/.test(
      q
    );

  const bestKpi = pickBest(advisor.kpis, (k) => k.label, qTokens);
  const bestArticle = pickBest(advisor.articles, (a) => a.title, qTokens);

  if (wantsConcept) {
    if (bestArticle.score > 0) return articleAnswer(bestArticle.item, advisor);
    if (bestKpi.score > 0) return kpiAnswer(bestKpi.item, advisor);
  } else {
    if (bestKpi.score > 0) return kpiAnswer(bestKpi.item, advisor);
    if (bestArticle.score > 0) return articleAnswer(bestArticle.item, advisor);
  }

  // 5. Honest fallback (no-fabrication guardrail)
  return fallback(advisor);
}
