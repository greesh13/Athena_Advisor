import { useNavigate } from 'react-router-dom';
import { useRBAC, TIERS, ADVISOR_TIER_REQUIREMENTS } from '../context/RBACContext';
import ADVISORS from '../data/advisors';
import ClassificationBadge from '../components/ClassificationBadge';

const TIER_PILL = {
  JUNIOR:  'bg-green-100 text-green-700',
  SENIOR:  'bg-blue-100 text-blue-700',
  VP:      'bg-purple-100 text-purple-700',
  MD:      'bg-orange-100 text-orange-700',
  CSUITE:  'bg-gray-800 text-white',
};

export default function Home() {
  const { currentTier, requestAccess } = useRBAC();
  const navigate = useNavigate();

  function handleClick(advisor) {
    const allowed = requestAccess(advisor.id, advisor.label);
    if (allowed) navigate(`/advisor/${advisor.id}`);
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {/* hero */}
      <div className="bg-gray-900 px-6 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[10px] font-mono text-[#FF6B00] tracking-widest uppercase mb-3">SYNTHETIC — DEMO ONLY</p>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Enterprise Financial<br />Intelligence Platform
          </h1>
          <p className="text-gray-300 text-sm max-w-lg mx-auto leading-relaxed">
            Ten specialized AI advisors. RBAC-enforced. Fully synthetic demonstration data.
            Select an advisor from the rail or the grid below.
          </p>
        </div>
      </div>

      {/* advisors grid */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xs font-bold text-gray-400 tracking-widest uppercase">All Advisors</h2>
          <span className="text-xs text-gray-500">Current entitlement: <strong className="text-gray-900">{TIERS[currentTier].label}</strong></span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ADVISORS.map(advisor => {
            const required = ADVISOR_TIER_REQUIREMENTS[advisor.id] ?? 'JUNIOR';
            const locked = TIERS[currentTier].rank < TIERS[required].rank;

            return (
              <button
                key={advisor.id}
                onClick={() => handleClick(advisor)}
                className={`text-left bg-white border border-gray-200 p-5 flex flex-col gap-3 hover:border-[#FF6B00] hover:shadow-sm transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6B00] ${locked ? 'opacity-60' : ''}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-gray-900 leading-tight">{advisor.label}</h3>
                  <div className="flex flex-col items-end gap-1">
                    <ClassificationBadge level={advisor.classification} small />
                    {locked && (
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 ${TIER_PILL[required]}`}>
                        {TIERS[required].label}+ required
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{advisor.description}</p>
                <div className="flex items-center gap-2 mt-auto pt-2 border-t border-gray-100">
                  <span className="text-[10px] text-gray-400">{advisor.kpis.length} KPIs</span>
                  <span className="text-gray-200">|</span>
                  <span className="text-[10px] text-gray-400">{advisor.articles.length} articles</span>
                  {locked && <span className="ml-auto text-gray-400 text-xs font-bold">LOCKED</span>}
                  {!locked && <span className="ml-auto text-[#FF6B00] text-xs font-bold">Open -&gt;</span>}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
