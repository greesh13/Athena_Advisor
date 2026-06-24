import ADVISORS from '../data/advisors';

export default function NewsPage() {
  const allNews = ADVISORS.flatMap(a =>
    a.news.map(n => ({ ...n, advisor: a.label, advisorId: a.id }))
  ).sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bg-gray-900 px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-black text-white tracking-tight">News & Regulatory Updates</h1>
          <p className="text-gray-300 mt-1 text-sm">Aggregated across all advisors. All headlines are synthetic and illustrative only.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-yellow-50 border border-yellow-200 px-4 py-3 mb-6 text-xs text-yellow-800">
          <strong>SYNTHETIC — DEMO ONLY.</strong> All headlines and summaries are illustrative. They do not represent real regulatory actions, market events, or official statements.
        </div>
        <div className="space-y-3">
          {allNews.map((n, i) => (
            <div key={i} className="bg-white border border-gray-200 p-5 flex gap-4">
              <div className="shrink-0 w-1 bg-[#FF6B00]" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-[10px] font-bold text-[#FF6B00] uppercase tracking-wider">{n.advisor}</span>
                  <span className="text-gray-200 text-xs">|</span>
                  <span className="text-[10px] text-gray-400">{n.source}</span>
                  <span className="text-[10px] text-gray-400">{n.date}</span>
                </div>
                <p className="text-sm font-bold text-gray-900">{n.headline}</p>
                <p className="text-xs text-gray-500 mt-1">{n.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
