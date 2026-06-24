import { useNavigate, useParams } from 'react-router-dom';
import { useRBAC, TIERS, ADVISOR_TIER_REQUIREMENTS } from '../context/RBACContext';
import ADVISORS from '../data/advisors';

const TIER_COLORS = {
  JUNIOR:  'bg-green-100 text-green-800',
  SENIOR:  'bg-blue-100 text-blue-800',
  VP:      'bg-purple-100 text-purple-800',
  MD:      'bg-orange-100 text-orange-800',
  CSUITE:  'bg-gray-900 text-white',
};

export default function LeftRail() {
  const { currentTier, requestAccess } = useRBAC();
  const navigate = useNavigate();
  const { advisorId } = useParams();

  function handleClick(advisor) {
    const allowed = requestAccess(advisor.id, advisor.label);
    if (allowed) navigate(`/advisor/${advisor.id}`);
  }

  return (
    <aside className="w-64 shrink-0 border-r border-gray-200 bg-white hidden md:flex flex-col">
      <div className="px-4 py-3 border-b border-gray-100">
        <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Advisors</p>
      </div>
      <nav className="flex-1 overflow-y-auto py-2">
        {ADVISORS.map(advisor => {
          const required = ADVISOR_TIER_REQUIREMENTS[advisor.id] ?? 'JUNIOR';
          const locked = TIERS[currentTier].rank < TIERS[required].rank;
          const active = advisorId === advisor.id;

          return (
            <button
              key={advisor.id}
              onClick={() => handleClick(advisor)}
              className={`w-full text-left px-4 py-3 flex items-start gap-3 group transition-colors ${
                active
                  ? 'bg-orange-50 border-l-2 border-[#FF6B00]'
                  : 'hover:bg-gray-50 border-l-2 border-transparent'
              } ${locked ? 'opacity-60' : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-sm font-semibold truncate ${active ? 'text-[#FF6B00]' : 'text-gray-900'}`}>
                    {advisor.label}
                  </span>
                  {locked && (
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-none tracking-wider ${TIER_COLORS[required]}`}>
                      {TIERS[required].label}+
                    </span>
                  )}
                  {locked && <span className="text-gray-400 text-xs">-</span>}
                </div>
                <p className="text-[11px] text-gray-500 mt-0.5 leading-tight line-clamp-2">
                  {advisor.description}
                </p>
              </div>
            </button>
          );
        })}
      </nav>
      <div className="px-4 py-3 border-t border-gray-100">
        <p className="text-[9px] text-gray-400 leading-relaxed">
          SYNTHETIC — DEMO ONLY. Not investment advice.
        </p>
      </div>
    </aside>
  );
}
