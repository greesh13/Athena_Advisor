import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useRBAC, TIERS } from '../context/RBACContext';

const NAV = [
  { label: 'Advisors', to: '/' },
  { label: 'News', to: '/news' },
  { label: 'Learn', to: '/learn' },
  { label: 'Audit', to: '/audit' },
  { label: 'Governance', to: '/governance' },
];

const TIER_ORDER = ['JUNIOR', 'SENIOR', 'VP', 'MD', 'CSUITE'];

export default function TopBar() {
  const { currentTier, setCurrentTier } = useRBAC();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="max-w-[1400px] mx-auto px-4 flex items-center justify-between h-14">
        {/* wordmark */}
        <Link to="/" className="text-2xl font-black tracking-tight text-gray-900 select-none">
          ATHENA<span className="text-[#FF6B00]">.</span>
        </Link>

        {/* nav (desktop) */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {NAV.map(n => (
            <Link
              key={n.to}
              to={n.to}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                location.pathname === n.to
                  ? 'text-[#FF6B00] border-b-2 border-[#FF6B00]'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {/* entitlement selector */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:block text-xs text-gray-500 font-medium uppercase tracking-widest">
            Entitlement
          </span>
          <div className="relative">
            <button
              onClick={() => setOpen(o => !o)}
              className="flex items-center gap-2 border border-gray-300 px-3 py-1.5 text-sm font-semibold hover:border-[#FF6B00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6B00] transition-colors"
              aria-haspopup="listbox"
              aria-expanded={open}
            >
              <span className="w-2 h-2 rounded-full bg-[#FF6B00] inline-block" />
              {TIERS[currentTier].label}
              <span className="text-gray-400 text-xs">v</span>
            </button>

            {open && (
              <ul
                role="listbox"
                className="absolute right-0 top-full mt-1 bg-white border border-gray-200 shadow-lg w-40 z-50"
              >
                {TIER_ORDER.map(t => (
                  <li key={t} role="option" aria-selected={currentTier === t}>
                    <button
                      className={`w-full text-left px-4 py-2.5 text-sm font-medium hover:bg-gray-50 transition-colors ${
                        currentTier === t ? 'text-[#FF6B00] bg-orange-50' : 'text-gray-700'
                      }`}
                      onClick={() => { setCurrentTier(t); setOpen(false); }}
                    >
                      {TIERS[t].label}
                      {t === 'CSUITE' && <span className="ml-1 text-xs text-gray-400">(full)</span>}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
