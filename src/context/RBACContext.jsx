import { createContext, useContext, useState, useCallback } from 'react';

export const TIERS = {
  JUNIOR:  { id: 'JUNIOR',  label: 'Junior',  rank: 1 },
  SENIOR:  { id: 'SENIOR',  label: 'Senior',  rank: 2 },
  VP:      { id: 'VP',      label: 'VP',       rank: 3 },
  MD:      { id: 'MD',      label: 'MD',       rank: 4 },
  CSUITE:  { id: 'CSUITE',  label: 'C-Suite',  rank: 5 },
};

// minimum tier required to access each advisor
export const ADVISOR_TIER_REQUIREMENTS = {
  'portfolio-analytics':    'JUNIOR',
  'market-summary':         'JUNIOR',
  'credit-risk':            'SENIOR',
  'wealth-management':      'SENIOR',
  'trade-surveillance':     'VP',
  'aml-kyc':                'VP',
  'liquidity':              'VP',
  'regulatory-reporting':   'MD',
  'treasury':               'MD',
  'market-risk':            'MD',
};

// C-Suite only synthesis
export const CSUITE_FEATURES = ['cross-domain-synthesis'];

const RBACContext = createContext(null);

export function RBACProvider({ children }) {
  const [currentTier, setCurrentTier] = useState('CSUITE');
  const [auditLog, setAuditLog] = useState([]);
  const [denialModal, setDenialModal] = useState(null); // { advisor, required, current }

  const canAccess = useCallback((advisorId) => {
    const required = ADVISOR_TIER_REQUIREMENTS[advisorId];
    if (!required) return true;
    return TIERS[currentTier].rank >= TIERS[required].rank;
  }, [currentTier]);

  const appendAudit = useCallback((entry) => {
    setAuditLog(prev => [...prev, {
      ...entry,
      timestamp: new Date().toISOString(),
      id: crypto.randomUUID(),
    }]);
  }, []);

  const requestAccess = useCallback((advisorId, advisorLabel, queryHash = null) => {
    const allowed = canAccess(advisorId);
    const required = ADVISOR_TIER_REQUIREMENTS[advisorId] || 'JUNIOR';

    appendAudit({
      role: currentTier,
      advisor: advisorId,
      advisorLabel,
      action: queryHash ? 'QUERY' : 'NAVIGATE',
      result: allowed ? 'ALLOW' : 'DENY',
      queryHash,
    });

    if (!allowed) {
      setDenialModal({
        advisor: advisorLabel,
        required: TIERS[required].label,
        current: TIERS[currentTier].label,
      });
    }
    return allowed;
  }, [canAccess, currentTier, appendAudit]);

  const closeDenialModal = useCallback(() => setDenialModal(null), []);

  return (
    <RBACContext.Provider value={{
      currentTier,
      setCurrentTier,
      canAccess,
      requestAccess,
      auditLog,
      appendAudit,
      denialModal,
      closeDenialModal,
    }}>
      {children}
    </RBACContext.Provider>
  );
}

export function useRBAC() {
  const ctx = useContext(RBACContext);
  if (!ctx) throw new Error('useRBAC must be used inside RBACProvider');
  return ctx;
}
