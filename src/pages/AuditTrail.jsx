import { useRBAC } from '../context/RBACContext';

const RESULT_STYLE = {
  ALLOW: 'bg-green-100 text-green-800',
  DENY:  'bg-red-100 text-red-800',
};

export default function AuditTrail() {
  const { auditLog } = useRBAC();

  const sorted = [...auditLog].reverse();

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bg-gray-900 px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-black text-white tracking-tight">Audit Trail</h1>
          <p className="text-gray-300 mt-1 text-sm">Append-only access log — all allow and deny events are recorded here.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-yellow-50 border border-yellow-200 px-4 py-3 mb-6 text-xs text-yellow-800">
          <strong>Production note:</strong> This is a client-side in-memory log for demonstration. In production, audit events must be written to immutable WORM storage (e.g. AWS S3 Object Lock, Azure Immutable Blob) with tamper-evident signatures. IAM integration required.
        </div>

        {sorted.length === 0 ? (
          <p className="text-gray-400 text-sm">No events yet. Navigate to an advisor to generate audit entries.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border border-gray-200">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-3 py-2 font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">Timestamp</th>
                  <th className="px-3 py-2 font-bold text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-3 py-2 font-bold text-gray-500 uppercase tracking-wider">Advisor</th>
                  <th className="px-3 py-2 font-bold text-gray-500 uppercase tracking-wider">Action</th>
                  <th className="px-3 py-2 font-bold text-gray-500 uppercase tracking-wider">Result</th>
                  <th className="px-3 py-2 font-bold text-gray-500 uppercase tracking-wider">Query Hash</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {sorted.map(entry => (
                  <tr key={entry.id} className="bg-white hover:bg-gray-50">
                    <td className="px-3 py-2 font-mono text-gray-500 whitespace-nowrap">{entry.timestamp}</td>
                    <td className="px-3 py-2 font-semibold text-gray-900">{entry.role}</td>
                    <td className="px-3 py-2 text-gray-700">{entry.advisorLabel ?? entry.advisor}</td>
                    <td className="px-3 py-2 text-gray-500">{entry.action}</td>
                    <td className="px-3 py-2">
                      <span className={`px-2 py-0.5 text-[10px] font-bold ${RESULT_STYLE[entry.result] ?? ''}`}>
                        {entry.result}
                      </span>
                    </td>
                    <td className="px-3 py-2 font-mono text-gray-400">{entry.queryHash ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
