import { useState } from 'react';
import ADVISORS from '../data/advisors';

const DIFF_STYLES = {
  Intro:    'bg-green-100 text-green-800',
  Core:     'bg-blue-100 text-blue-800',
  Advanced: 'bg-red-100 text-red-800',
};

const ALL_DIFFS = ['All', 'Intro', 'Core', 'Advanced'];

export default function LearnPage() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const allArticles = ADVISORS.flatMap(a =>
    a.articles.map(art => ({ ...art, advisor: a.label }))
  );

  const filtered = allArticles.filter(a => {
    const matchDiff = filter === 'All' || a.difficulty === filter;
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.summary.toLowerCase().includes(search.toLowerCase());
    return matchDiff && matchSearch;
  });

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bg-gray-900 px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-black text-white tracking-tight">Learn</h1>
          <p className="text-gray-300 mt-1 text-sm">All topic library articles across every advisor domain.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-6 flex-wrap">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="border border-gray-300 px-3 py-2 text-sm w-56 focus:outline-none focus:border-[#FF6B00]"
          />
          <div className="flex gap-2">
            {ALL_DIFFS.map(d => (
              <button
                key={d}
                onClick={() => setFilter(d)}
                className={`px-3 py-1.5 text-xs font-semibold border transition-colors ${
                  filter === d
                    ? 'bg-[#FF6B00] border-[#FF6B00] text-white'
                    : 'border-gray-300 text-gray-600 hover:border-gray-500'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <span className="text-xs text-gray-400 ml-auto">{filtered.length} articles</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((a, i) => (
            <div key={i} className="bg-white border border-gray-200 p-5 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-[9px] font-bold px-2 py-0.5 ${DIFF_STYLES[a.difficulty] ?? DIFF_STYLES.Core}`}>
                  {a.difficulty}
                </span>
                <span className="text-[10px] text-[#FF6B00] font-semibold">{a.advisor}</span>
                <span className="text-[10px] text-gray-400 ml-auto">{a.readTime}</span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-2 leading-snug">{a.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed flex-1">{a.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
