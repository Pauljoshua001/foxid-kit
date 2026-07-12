import Link from "next/link";

const useCases = [
  { icon: "🪪", title: "KYC Attestations", desc: "Issuers anchor KYC approval on-chain. Any dApp can verify a user's status without contacting the issuer." },
  { icon: "🏅", title: "Contributor Badges", desc: "Award verified contributor badges on Stellar. Portable across the entire ecosystem." },
  { icon: "✅", title: "Payment Confirmations", desc: "Confirm off-chain payments on-chain. Smart contracts can gate actions on verified payment status." },
  { icon: "🔒", title: "Access Control", desc: "Use attestations as keys — only verified addresses can interact with gated contracts." },
];

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="text-center space-y-6 pt-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-900/30 border border-purple-700 rounded-full text-purple-300 text-sm">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          Live on Stellar Testnet
        </div>
        <h1 className="text-5xl font-bold tracking-tight">
          On-chain Identity
          <span className="text-purple-400"> on Stellar</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Issue, verify, and revoke verifiable attestations on Stellar using Soroban.
          A composable identity primitive for the entire ecosystem.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/verify"
            className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium transition-colors"
            aria-label="Verify an attestation"
          >
            Verify Attestation
          </Link>
          <Link
            href="/issue"
            className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
            aria-label="Issue a new attestation"
          >
            Issue Attestation
          </Link>
        </div>
      </section>

      {/* Use cases */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {useCases.map(({ icon, title, desc }) => (
          <div key={title} className="card flex gap-4">
            <div className="text-2xl">{icon}</div>
            <div>
              <h3 className="font-semibold mb-1">{title}</h3>
              <p className="text-gray-400 text-sm">{desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* How it works */}
      <section className="card">
        <h2 className="text-xl font-semibold mb-6">How it works</h2>
        <ol className="space-y-4">
          {[
            { step: "1", text: "Admin approves trusted issuers (KYC providers, platforms, DAOs)." },
            { step: "2", text: "Approved issuers call issue() to attach a claim_type and data payload to any Stellar address." },
            { step: "3", text: "Any contract or dApp calls verify() to check if a subject holds a valid, unexpired attestation." },
            { step: "4", text: "Issuers can revoke attestations at any time. Expired claims are automatically invalid." },
          ].map(({ step, text }) => (
            <li key={step} className="flex gap-4 items-start">
              <span className="w-8 h-8 rounded-full bg-purple-900/50 border border-purple-700 text-purple-300 flex items-center justify-center text-sm font-bold shrink-0">
                {step}
              </span>
              <p className="text-gray-300 text-sm pt-1">{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
