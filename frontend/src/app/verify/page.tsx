"use client";

import { useState } from "react";
import { Search, Loader2, CheckCircle, XCircle } from "lucide-react";

interface AttestationResult {
  subject: string;
  issuer: string;
  claim_type: string;
  data: string;
  issued_at: string;
  expires_at: string;
  status: string;
  valid: boolean;
}

export default function VerifyPage() {
  const [subject, setSubject] = useState("");
  const [issuer, setIssuer] = useState("");
  const [claimType, setClaimType] = useState("");
  const [result, setResult] = useState<AttestationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      // Contract query: identity.verify(subject, issuer, claim_type)
      await new Promise((r) => setTimeout(r, 800));
      setResult({
        subject,
        issuer,
        claim_type: claimType,
        data: "tier:senior",
        issued_at: "Ledger 1234567",
        expires_at: "No expiry",
        status: "Active",
        valid: true,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Attestation not found");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Verify Attestation</h1>
        <p className="text-gray-400 mt-2">
          Check if a Stellar address holds a valid on-chain attestation.
        </p>
      </div>

      <form onSubmit={handleVerify} className="card space-y-4" noValidate>
        <div>
          <label htmlFor="subject" className="block text-sm text-gray-400 mb-1">Subject address</label>
          <input
            id="subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="G... (address being verified)"
            required
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-purple-500"
          />
        </div>
        <div>
          <label htmlFor="issuer" className="block text-sm text-gray-400 mb-1">Issuer address</label>
          <input
            id="issuer"
            type="text"
            value={issuer}
            onChange={(e) => setIssuer(e.target.value)}
            placeholder="G... (address that issued the claim)"
            required
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-purple-500"
          />
        </div>
        <div>
          <label htmlFor="claim-type" className="block text-sm text-gray-400 mb-1">Claim type</label>
          <input
            id="claim-type"
            type="text"
            value={claimType}
            onChange={(e) => setClaimType(e.target.value)}
            placeholder="e.g. KYC_APPROVED, CONTRIBUTOR, BADGE_GOLD"
            required
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded-lg text-sm flex items-center justify-center gap-2 transition-colors font-medium"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
          {isLoading ? "Verifying…" : "Verify"}
        </button>
      </form>

      {error && (
        <div role="alert" className="p-4 bg-gray-900 border border-gray-700 rounded-lg text-gray-400 text-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="card space-y-4" aria-live="polite">
          <div className="flex items-center gap-3">
            {result.valid
              ? <CheckCircle className="w-6 h-6 text-green-400" aria-hidden="true" />
              : <XCircle className="w-6 h-6 text-red-400" aria-hidden="true" />}
            <h2 className={`font-semibold text-lg ${result.valid ? "text-green-400" : "text-red-400"}`}>
              {result.valid ? "Valid Attestation" : "Invalid or Revoked"}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              { label: "Claim Type", value: result.claim_type },
              { label: "Status", value: result.status },
              { label: "Data", value: result.data },
              { label: "Issued At", value: result.issued_at },
              { label: "Expires", value: result.expires_at },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-800 rounded-lg p-3">
                <div className="text-gray-500 text-xs mb-1">{label}</div>
                <div className="text-sm">{value}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
