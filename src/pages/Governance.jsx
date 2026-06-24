export default function Governance() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bg-gray-900 px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-black text-white tracking-tight">Governance & Compliance Framework</h1>
          <p className="text-gray-300 mt-1 text-sm">Platform controls, data classification policy, and production readiness notes.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <div className="bg-yellow-50 border border-yellow-200 px-4 py-3 text-xs text-yellow-800">
          <strong>SYNTHETIC — DEMO ONLY.</strong> This page describes controls implemented in the demo. Production deployment requires additional hardening as noted in each section.
        </div>

        {[
          {
            title: 'Role-Based Access Control (RBAC)',
            content: 'Five entitlement tiers (Junior, Senior, VP, MD, C-Suite) gate access to each advisor. Every access attempt — allow or deny — is recorded in the audit trail. In this demo, RBAC is enforced client-side for demonstration purposes. Production systems MUST enforce entitlements server-side, integrated with the institution\'s IAM/SSO provider (Okta, Microsoft Entra ID / Active Directory). Client-side enforcement should be treated as UX only.',
          },
          {
            title: 'Data Classification',
            content: 'Each advisor carries a classification level: PUBLIC, INTERNAL, CONFIDENTIAL, or RESTRICTED. Every AI response displays the classification badge of the advisor it came from. In production, classification-aware data handling, network controls, and DLP policies must enforce these labels consistently across all storage and transmission paths.',
          },
          {
            title: 'PII Masking',
            content: 'User input is scanned for account numbers (8+ digits), SSN patterns, email addresses, and phone numbers before being sent to any AI model or logged. Masking is applied in the browser before transmission. In production, masking must also occur server-side; client-side masking alone does not satisfy PII protection requirements under GDPR, CCPA, or equivalent regimes.',
          },
          {
            title: 'Audit Trail',
            content: 'All navigation and query events are recorded with timestamp, role, advisor, action type, allow/deny result, and a query hash (non-reversible). The demo uses an in-memory append-only array. Production systems must write to tamper-evident, immutable WORM storage (e.g. AWS S3 Object Lock, Azure Immutable Blob Storage) with cryptographic signing. Retention period must comply with applicable regulations (typically 5-7 years for financial records).',
          },
          {
            title: 'AI Model Guardrails',
            content: 'The platform uses Claude (claude-sonnet-4-6) via a server-side proxy function. The API key is never exposed to the browser. All AI responses carry an explicit compliance disclaimer and data classification badge. The model is instructed not to fabricate regulatory citations — if it is uncertain, it must say so. No fabricated rule numbers, section references, or regulatory quotes should appear in responses.',
          },
          {
            title: 'Synthetic Data Labeling',
            content: 'All datasets carry a top-level _meta object with { classification, synthetic: true, generated: date }. KPI values, news headlines, and article content are illustrative only and must not be used for regulatory filings, client-facing materials, or actual investment decisions. Every page and data file is labeled SYNTHETIC — DEMO ONLY.',
          },
          {
            title: 'Production Hardening Checklist',
            content: 'The following are NOT implemented in this demo and are required for production: Server-side RBAC integrated with bank IAM/SSO. Database-backed audit log with WORM storage. Real-time data feeds replacing synthetic datasets. Secrets management (AWS Secrets Manager, HashiCorp Vault) for API keys. Penetration testing and security review. DAST/SAST integration in CI/CD pipeline. Data residency controls (EU data in EU, etc.). Full legal/compliance review of AI use policies.',
          },
        ].map((s, i) => (
          <div key={i} className="bg-white border border-gray-200 p-6">
            <h2 className="text-base font-bold text-gray-900 mb-3">{s.title}</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{s.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
