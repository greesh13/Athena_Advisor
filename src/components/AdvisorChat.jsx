import { useState, useRef, useEffect } from 'react';
import { useRBAC } from '../context/RBACContext';
import { maskPII, hashQuery } from '../utils/pii';
import { answerQuery, deriveExampleQueries } from '../utils/advisorEngine';
import ClassificationBadge from './ClassificationBadge';

export default function AdvisorChat({ advisor }) {
  const { currentTier, requestAccess } = useRBAC();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const examples = deriveExampleQueries(advisor);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function runQuery(raw) {
    const text = (raw ?? '').trim();
    if (!text || loading) return;

    const masked = maskPII(text);
    const qHash = hashQuery(masked);
    setInput('');

    // requestAccess logs the QUERY allow/deny to the audit trail (single source).
    const allowed = requestAccess(advisor.id, advisor.label, qHash);
    if (!allowed) return;

    setMessages((prev) => [...prev, { role: 'user', text: masked }]);
    setLoading(true);

    // Always compute a data-backed answer; use it whenever the live proxy is absent.
    const offlineAnswer = answerQuery(masked, advisor);

    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 12000);
      const res = await fetch('/.netlify/functions/advisor-proxy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: masked,
          advisor: advisor.id,
          advisorLabel: advisor.label,
          tier: currentTier,
        }),
        signal: ctrl.signal,
      });
      clearTimeout(timer);

      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', text: maskPII(data.answer), classification: advisor.classification },
        ]);
      } else {
        // No live function (dev server / GitHub Pages / key not set) -> data-backed engine.
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', text: offlineAnswer, classification: advisor.classification, offline: true },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: offlineAnswer, classification: advisor.classification, offline: true },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    runQuery(input);
  }

  return (
    <div className="border border-gray-200 bg-gray-50 flex flex-col" style={{ minHeight: 320, maxHeight: 520 }}>
      {/* chat log */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.length === 0 && (
          <div className="pt-2">
            <p className="text-xs text-gray-500 text-center mb-3">
              Ask a question about {advisor.label}. All queries are logged and answered from synthetic demo data.
            </p>
            <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase text-center mb-2">
              Try one of these
            </p>
            <div className="flex flex-col items-center gap-2">
              {examples.map((ex, i) => (
                <button
                  key={i}
                  onClick={() => runQuery(ex)}
                  className="text-left w-full max-w-md bg-white border border-gray-200 px-4 py-2.5 text-xs text-gray-700 hover:border-[#FF6B00] hover:text-[#FF6B00] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {m.role === 'assistant' && (
              <div className="w-6 h-6 bg-[#FF6B00] flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-white text-[10px] font-black">A.</span>
              </div>
            )}
            <div
              className={`max-w-[80%] whitespace-pre-line ${
                m.role === 'user'
                  ? 'bg-gray-900 text-white'
                  : 'bg-white border border-gray-200 text-gray-900'
              } px-4 py-3 text-sm leading-relaxed`}
            >
              {m.text}
              {m.role === 'assistant' && (
                <div className="mt-2 pt-2 border-t border-gray-100 flex items-center gap-2 flex-wrap">
                  <ClassificationBadge level={m.classification ?? 'INTERNAL'} small />
                  {m.offline && <span className="text-[9px] text-gray-400 font-mono">OFFLINE-MODE</span>}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 justify-start">
            <div className="w-6 h-6 bg-[#FF6B00] flex items-center justify-center shrink-0">
              <span className="text-white text-[10px] font-black">A.</span>
            </div>
            <div className="bg-white border border-gray-200 px-4 py-3 text-sm text-gray-400">Analyzing...</div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* example chip row (persistent, once a conversation has started) */}
      {messages.length > 0 && (
        <div className="border-t border-gray-100 px-3 py-2 flex gap-2 overflow-x-auto">
          {examples.map((ex, i) => (
            <button
              key={i}
              onClick={() => runQuery(ex)}
              disabled={loading}
              className="shrink-0 text-[11px] text-gray-600 border border-gray-200 px-3 py-1 hover:border-[#FF6B00] hover:text-[#FF6B00] disabled:opacity-40 transition-colors whitespace-nowrap"
            >
              {ex}
            </button>
          ))}
        </div>
      )}

      {/* input */}
      <form onSubmit={handleSubmit} className="border-t border-gray-200 p-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Ask ${advisor.label}...`}
          className="flex-1 border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-[#FF6B00] bg-white"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-[#FF6B00] text-white px-4 py-2 text-sm font-semibold disabled:opacity-40 hover:bg-[#CC5600] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
        >
          Ask
        </button>
      </form>
    </div>
  );
}
