import { useEffect, useCallback } from 'react';
import { useRBAC } from '../context/RBACContext';

export default function DenialModal() {
  const { denialModal, closeDenialModal } = useRBAC();

  const handleKey = useCallback((e) => {
    if (e.key === 'Escape') closeDenialModal();
  }, [closeDenialModal]);

  useEffect(() => {
    if (!denialModal) return;
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [denialModal, handleKey]);

  if (!denialModal) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="denial-title"
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={closeDenialModal}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/40" />

      <div
        className="relative z-10 bg-white w-full max-w-md mx-4 border border-gray-200 shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* header bar */}
        <div className="bg-red-600 px-6 py-4 flex items-center justify-between">
          <span id="denial-title" className="text-white font-bold text-sm tracking-widest uppercase">
            Access Denied
          </span>
          <button
            onClick={closeDenialModal}
            className="text-white hover:text-red-200 focus-visible:outline-white text-xl leading-none"
            aria-label="Close"
          >
            x
          </button>
        </div>

        {/* body */}
        <div className="px-6 py-6 space-y-4">
          <p className="text-gray-900 text-sm leading-relaxed">
            <strong>Insufficient entitlements.</strong>{' '}
            <span className="font-medium">{denialModal.advisor}</span> requires{' '}
            <span className="font-mono font-bold text-red-700">{denialModal.required}</span>-level
            access or above.
          </p>
          <p className="text-gray-900 text-sm leading-relaxed">
            Your current entitlement is{' '}
            <span className="font-mono font-bold text-gray-900">{denialModal.current}</span>.
            This request has been logged to the audit trail.
          </p>

          <div className="border-t border-gray-100 pt-4 flex justify-end">
            <button
              onClick={closeDenialModal}
              className="bg-gray-900 text-white px-6 py-2 text-sm font-semibold hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6B00] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
