import { useParams, Navigate } from 'react-router-dom';
import ADVISORS from '../data/advisors';
import ClassificationBadge from '../components/ClassificationBadge';
import AdvisorChat from '../components/AdvisorChat';

const DIFF_STYLES = {
  Intro:    'bg-green-100 text-green-800',
  Core:     'bg-blue-100 text-blue-800',
  Advanced: 'bg-red-100 text-red-800',
};

// Deltas in the dataset already carry their own sign; trend only drives color.
const TREND_COLOR = { up: 'text-red-600', down: 'text-green-600', neutral: 'text-gray-500' };

function KPIStrip({ kpis }) {
  return (
    <section aria-label="Key performance indicators">
      <h2 className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-3">Key Metrics</h2>
      <p className="text-[9px] text-gray-400 mb-3 font-mono">SYNTHETIC — DEMO ONLY</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {kpis.map((k, i) => (
          <div key={i} className="bg-white border border-gray-200 p-4">
            <p className="text-[11px] text-gray-500 font-medium leading-tight mb-1">{k.label}</p>
            <p className="text-2xl font-black text-gray-900 tracking-tight">{k.value}</p>
            {k.delta && k.delta !== '+' && k.delta !== '-' && (
              <p className={`text-xs font-semibold mt-1 ${TREND_COLOR[k.trend]}`}>
                {k.delta}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function QuarterlyTrend({ quarterly }) {
  if (!quarterly) return null;
  const { periods, series } = quarterly;
  return (
    <section aria-label="Quarterly trend">
      <h2 className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-3">Quarterly Trend</h2>
      <p className="text-[9px] text-gray-400 mb-3 font-mono">SYNTHETIC — DEMO ONLY</p>
      <div className="overflow-x-auto bg-white border border-gray-200">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-2.5 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Metric</th>
              {periods.map((p, i) => (
                <th
                  key={p}
                  className={`px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-right ${
                    i === periods.length - 1 ? 'text-[#FF6B00]' : 'text-gray-500'
                  }`}
                >
                  {p}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {series.map((s) => (
              <tr key={s.label}>
                <td className="px-4 py-2.5 font-medium text-gray-900">{s.label}</td>
                {s.values.map((v, i) => (
                  <td
                    key={i}
                    className={`px-4 py-2.5 text-right tabular-nums ${
                      i === s.values.length - 1 ? 'font-bold text-gray-900' : 'text-gray-500'
                    }`}
                  >
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function NewsFeed({ news }) {
  return (
    <section aria-label="News feed">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-bold text-gray-400 tracking-widest uppercase">Market & Regulatory News</h2>
        <span className="text-[9px] font-mono text-gray-400 bg-yellow-50 border border-yellow-200 px-2 py-0.5">ILLUSTRATIVE — NOT LIVE</span>
      </div>
      <div className="space-y-3">
        {news.map((n, i) => (
          <div key={i} className="bg-white border border-gray-200 p-4 flex gap-4">
            <div className="shrink-0 w-1 bg-[#FF6B00]" />
            <div>
              <p className="text-sm font-bold text-gray-900 leading-tight">{n.headline}</p>
              <p className="text-xs text-gray-500 mt-1">{n.summary}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[10px] font-semibold text-[#FF6B00]">{n.source}</span>
                <span className="text-[10px] text-gray-400">{n.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function LearnLibrary({ articles }) {
  return (
    <section aria-label="Topic library">
      <h2 className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-3">Topic Library</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {articles.map((a, i) => (
          <div key={i} className="bg-white border border-gray-200 p-5 flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-[9px] font-bold px-2 py-0.5 ${DIFF_STYLES[a.difficulty] ?? DIFF_STYLES.Core}`}>
                {a.difficulty}
              </span>
              <span className="text-[10px] text-gray-400">{a.readTime} read</span>
            </div>
            <h3 className="text-sm font-bold text-gray-900 leading-snug mb-2">{a.title}</h3>
            <p className="text-xs text-gray-600 leading-relaxed flex-1">{a.summary}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function QuickLinks({ links }) {
  return (
    <section aria-label="Quick links">
      <h2 className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-3">Authoritative Quick Links</h2>
      <div className="flex flex-wrap gap-3">
        {links.map((l, i) => (
          <a
            key={i}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:border-[#FF6B00] hover:text-[#FF6B00] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
          >
            {l.label}
            <span className="text-gray-400 text-xs" aria-hidden>-&gt;</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function AdvisorHub() {
  const { advisorId } = useParams();
  const advisor = ADVISORS.find(a => a.id === advisorId);

  if (!advisor) return <Navigate to="/" replace />;

  return (
    <div className="flex-1 overflow-y-auto">
      {/* hero band */}
      <div className="bg-gray-900 px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-3xl font-black text-white tracking-tight">{advisor.label}</h1>
              <p className="text-gray-300 mt-1 text-sm">{advisor.description}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <ClassificationBadge level={advisor.classification} />
              <span className="text-[9px] text-gray-400 font-mono">SYNTHETIC — DEMO ONLY</span>
            </div>
          </div>
        </div>
      </div>

      {/* content sections */}
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
        <KPIStrip kpis={advisor.kpis} />
        <QuarterlyTrend quarterly={advisor.quarterly} />
        <NewsFeed news={advisor.news} />
        <LearnLibrary articles={advisor.articles} />
        <QuickLinks links={advisor.quickLinks} />

        <section aria-label="Ask the advisor">
          <h2 className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-3">Ask the Advisor</h2>
          <p className="text-xs text-gray-500 mb-4">
            Queries are logged. PII is masked. Responses carry a{' '}
            <ClassificationBadge level={advisor.classification} small /> classification.
            This is a synthetic demo — responses are not regulatory advice.
          </p>
          <AdvisorChat advisor={advisor} />
        </section>
      </div>
    </div>
  );
}
