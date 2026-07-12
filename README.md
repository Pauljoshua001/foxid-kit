# FoxID Kit

## Deployed Contract (Stellar Testnet)

| Contract | ID |
|---|---|
| Identity | `CANLHPNLPRFMPOCH2AQH4R76JJ47I3DEQCA3FJXK25YMEKG3LL32ZGDP` |

🔍 [View on Stellar Expert](https://stellar.expert/explorer/testnet/contract/CANLHPNLPRFMPOCH2AQH4R76JJ47I3DEQCA3FJXK25YMEKG3LL32ZGDP)

On-chain identity attestation SDK for Stellar — powered by Soroban.

Issue, verify, and revoke verifiable claims for any Stellar address.
A composable identity primitive that any dApp, contract, or platform can use
to gate access, confirm credentials, or anchor off-chain events on-chain.

---

## Use Cases

- **KYC attestations** — anchor compliance approvals for DeFi and payments
- **Contributor badges** — verifiable proof of contribution across the Stellar ecosystem
- **Payment confirmations** — confirm off-chain payments on-chain for smart contracts
- **Access control** — gate contract interactions to verified addresses only
- **DAO membership** — on-chain proof of membership or governance rights

---

## Architecture

```
foxid-kit/
├── contracts/
│   └── identity/         # Soroban identity attestation contract (Rust)
│       └── src/
│           ├── contract.rs  # initialize, approve_issuer, issue, revoke, verify
│           ├── types.rs     # Attestation struct, AttestationStatus enum
│           ├── errors.rs    # IdentityError codes
│           └── storage.rs   # Persistent storage + issuer registry
├── frontend/             # Next.js 15 + TypeScript dApp
│   └── src/app/
│       ├── page.tsx      # Landing page
│       ├── verify/       # Verify any attestation
│       └── issue/        # Issue a new attestation
└── scripts/
    └── deploy.sh         # Build + deploy + initialize to Stellar Testnet
```

---

## Smart Contract

| Function | Who Calls | Description |
|---|---|---|
| `initialize` | Deployer | Sets admin + self as first issuer |
| `approve_issuer` | Admin | Approves a new issuer address |
| `revoke_issuer` | Admin | Removes issuer privileges |
| `issue` | Approved Issuer | Issues an attestation to a subject |
| `revoke` | Issuer | Revokes an existing attestation |
| `verify` | Anyone | Returns true if attestation is valid + unexpired |
| `get_attestation` | Anyone | Returns full attestation record |
| `is_issuer` | Anyone | Checks if address is an approved issuer |

---

## Attestation Model

Every attestation is identified by the triple: `(subject, issuer, claim_type)`

```rust
pub struct Attestation {
    pub subject: Address,      // who is being attested
    pub issuer: Address,       // who issued the claim
    pub claim_type: String,    // e.g. "KYC_APPROVED", "CONTRIBUTOR"
    pub data: String,          // optional metadata
    pub issued_at: u32,        // ledger number
    pub expires_at: u32,       // 0 = no expiry
    pub status: AttestationStatus,  // Active | Revoked | Expired
}
```

---

## Getting Started

### Build
```bash
stellar contract build
```

### Deploy to Testnet
```bash
stellar keys generate deployer --network testnet
stellar keys fund deployer --network testnet
DEPLOYER_KEY=deployer ./scripts/deploy.sh
```

### Run Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## Open Issues for Contributors

1. Add batch issuance — issue attestations to multiple subjects in one tx
2. Add attestation transfer — allow subjects to move claims to a new address
3. Build issuer registry UI — browse all approved issuers and their claims
4. Write full test suite using Soroban testutils
5. Add claim type schema validation — enforce valid claim_type formats
6. Build TypeScript SDK — npm package wrapping all contract calls
7. Add delegation — allow issuers to delegate to sub-issuers with limited scope
8. Add ZK-proof integration stub for privacy-preserving verification
9. Create a claim explorer — browse all attestations for any address
10. Add multi-sig admin — require M-of-N admin signatures for issuer changes

---

## Contributing

This project participates in the Stellar Wave Program on Drips.
Pick an open issue, apply at [drips.network/wave](https://drips.network/wave), and submit a PR.

---

## License

Apache 2.0
