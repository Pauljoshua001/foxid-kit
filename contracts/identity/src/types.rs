use soroban_sdk::{contracttype, Address, String};

/// Status of an attestation
#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum AttestationStatus {
    /// Attestation is valid and active
    Active,
    /// Issuer has revoked this attestation
    Revoked,
    /// Attestation has passed its expiry ledger
    Expired,
}

/// A single on-chain attestation record
#[contracttype]
#[derive(Clone, Debug)]
pub struct Attestation {
    /// The subject of this attestation (e.g. a user's Stellar address)
    pub subject: Address,
    /// The issuer who created this attestation
    pub issuer: Address,
    /// Type of claim — e.g. "KYC_APPROVED", "CONTRIBUTOR", "BADGE_GOLD"
    pub claim_type: String,
    /// Optional data payload (e.g. tier, score, metadata hash)
    pub data: String,
    /// Ledger when this attestation was issued
    pub issued_at: u32,
    /// Ledger when this attestation expires (0 = no expiry)
    pub expires_at: u32,
    /// Current status
    pub status: AttestationStatus,
}
