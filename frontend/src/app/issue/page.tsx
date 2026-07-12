"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import clsx from "clsx";

const CLAIM_TYPES = [
  "KYC_APPROVED",
  "CONTRIBUTOR_VERIFIED",
  "BADGE_GOLD",
  "BADGE_SILVER",
  "PAYMENT_CONFIRMED",
  "CUSTOM",
];

export default function IssuePage() {
  const [subject, setSubject] = useState("");
  const [claimType, setClaimType] = useState("KYC_APPROVED");
  const [customClaim, setCustomClaim] = useState("");
  const [data, setData] = useState("");
  const [expiryDays, setExpiryDays] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const finalClaimType = claimType === "CUSTOM" ? customClaim : claimType;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      // Contract call: identity.issue(issuer, subject, claim_type, data, expires_at)
      await new Promise((r) => setTimeout(r, 1000));
      setSuccess(`Attestation issued successfully for ${subject.slice(0, 8)}...`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Transaction failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Issue Attestation</h1>
        <p className="text-gray-400 mt-2">
          Attach a verifiable claim to any Stellar address.
          You must be an approved issuer to call this.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-5" noValidate>
        <div>
          <label htmlFor="subject" className="block text-sm text-gray-400 mb-1">
            Subject address
          </label>
          <input
            id="subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="G... (address to attest)"
            required
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-purple-500"
          />
        </div>

        <div>
          <label htmlFor="claim-type" className="block text-sm text-gray-400 mb-1">
            Claim type
          </label>
          <select
            id="claim-type"
            value={claimType}
            onChange={(e) => setClaimType(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
          >
            {CLAIM_TYPES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {claimType === "CUSTOM" && (
          <div>
            <label htmlFor="custom-claim" className="block text-sm text-gray-400 mb-1">
              Custom claim type
            </label>
            <input
              id="custom-claim"
              type="text"
              value={customClaim}
              onChange={(e) => setCustomClaim(e.target.value)}
              placeholder="e.g. DAO_MEMBER"
              required
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
            />
          </div>
        )}

        <div>
          <label htmlFor="data" className="block text-sm text-gray-400 mb-1">
            Data payload <span className="text-gray-600">(optional)</span>
          </label>
          <input
            id="data"
            type="text"
            value={data}
            onChange={(e) => setData(e.target.value)}
            placeholder='e.g. tier:gold or {"score":95}'
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
          />
        </div>

        <div>
          <label htmlFor="expiry" className="block text-sm text-gray-400 mb-1">
            Expiry <span className="text-gray-600">(days from now, 0 = never)</span>
          </label>
          <input
            id="expiry"
            type="number"
            value={expiryDays}
            onChange={(e) => setExpiryDays(e.target.value)}
            placeholder="0"
            min="0"
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
          />
        </div>

        {error && (
          <div role="alert" className="p-4 bg-red-950 border border-red-800 rounded-lg text-red-300 text-sm">
            {error}
          </div>
        )}
        {success && (
          <div role="status" className="p-4 bg-green-950 border border-green-800 rounded-lg text-green-300 text-sm">
            {success}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className={clsx(
            "w-full py-3 rounded-lg font-medium text-white transition-colors flex items-center justify-center gap-2",
            isSubmitting ? "bg-gray-700 cursor-not-allowed" : "bg-purple-600 hover:bg-purple-500"
          )}
          aria-busy={isSubmitting}
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          {isSubmitting ? "Issuing…" : `Issue ${finalClaimType}`}
        </button>
      </form>
    </div>
  );
}
