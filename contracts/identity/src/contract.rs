//! Identity attestation contract — core logic

use soroban_sdk::{contract, contractimpl, Address, Env, String};
use crate::{
    errors::IdentityError,
    storage,
    types::{Attestation, AttestationStatus},
};

#[contract]
pub struct IdentityContract;

#[contractimpl]
impl IdentityContract {
    /// Initialize the contract with an admin address.
    pub fn initialize(env: Env, admin: Address) -> Result<(), IdentityError> {
        if storage::get_admin(&env).is_some() {
            return Err(IdentityError::AlreadyInitialized);
        }
        storage::set_admin(&env, &admin);
        // Admin is also an approved issuer by default
        storage::set_issuer(&env, &admin, true);
        Ok(())
    }

    /// Admin approves a new issuer address.
    pub fn approve_issuer(
        env: Env,
        admin: Address,
        issuer: Address,
    ) -> Result<(), IdentityError> {
        admin.require_auth();
        let stored = storage::get_admin(&env).ok_or(IdentityError::NotInitialized)?;
        if admin != stored { return Err(IdentityError::Unauthorized); }
        storage::set_issuer(&env, &issuer, true);
        Ok(())
    }

    /// Admin revokes an issuer.
    pub fn revoke_issuer(
        env: Env,
        admin: Address,
        issuer: Address,
    ) -> Result<(), IdentityError> {
        admin.require_auth();
        let stored = storage::get_admin(&env).ok_or(IdentityError::NotInitialized)?;
        if admin != stored { return Err(IdentityError::Unauthorized); }
        storage::set_issuer(&env, &issuer, false);
        Ok(())
    }

    /// Issue an attestation for a subject.
    ///
    /// # Arguments
    /// * `issuer`      – Must be an approved issuer
    /// * `subject`     – The address being attested
    /// * `claim_type`  – e.g. "KYC_APPROVED", "CONTRIBUTOR_VERIFIED"
    /// * `data`        – Optional metadata (JSON hash, tier, score)
    /// * `expires_at`  – Ledger number when this expires (0 = never)
    pub fn issue(
        env: Env,
        issuer: Address,
        subject: Address,
        claim_type: String,
        data: String,
        expires_at: u32,
    ) -> Result<(), IdentityError> {
        issuer.require_auth();

        if !storage::is_approved_issuer(&env, &issuer) {
            return Err(IdentityError::Unauthorized);
        }
        if expires_at > 0 && expires_at <= env.ledger().sequence() {
            return Err(IdentityError::InvalidExpiry);
        }

        let attestation = Attestation {
            subject: subject.clone(),
            issuer: issuer.clone(),
            claim_type: claim_type.clone(),
            data,
            issued_at: env.ledger().sequence(),
            expires_at,
            status: AttestationStatus::Active,
        };

        storage::set_attestation(&env, &subject, &issuer, &claim_type, &attestation);
        Ok(())
    }

    /// Issuer revokes an existing attestation.
    pub fn revoke(
        env: Env,
        issuer: Address,
        subject: Address,
        claim_type: String,
    ) -> Result<(), IdentityError> {
        issuer.require_auth();

        let mut attestation = storage::get_attestation(&env, &subject, &issuer, &claim_type)
            .ok_or(IdentityError::NotFound)?;

        if issuer != attestation.issuer { return Err(IdentityError::Unauthorized); }
        if attestation.status == AttestationStatus::Revoked {
            return Err(IdentityError::AlreadyRevoked);
        }

        attestation.status = AttestationStatus::Revoked;
        storage::set_attestation(&env, &subject, &issuer, &claim_type, &attestation);
        Ok(())
    }

    /// Verify an attestation — returns true if active and not expired.
    pub fn verify(
        env: Env,
        subject: Address,
        issuer: Address,
        claim_type: String,
    ) -> bool {
        let attestation = match storage::get_attestation(&env, &subject, &issuer, &claim_type) {
            Some(a) => a,
            None => return false,
        };

        if attestation.status != AttestationStatus::Active { return false; }
        if attestation.expires_at > 0 && env.ledger().sequence() > attestation.expires_at {
            return false;
        }
        true
    }

    /// Get the full attestation record.
    pub fn get_attestation(
        env: Env,
        subject: Address,
        issuer: Address,
        claim_type: String,
    ) -> Result<Attestation, IdentityError> {
        storage::get_attestation(&env, &subject, &issuer, &claim_type)
            .ok_or(IdentityError::NotFound)
    }

    /// Check if an address is an approved issuer.
    pub fn is_issuer(env: Env, issuer: Address) -> bool {
        storage::is_approved_issuer(&env, &issuer)
    }

    /// Get current admin.
    pub fn get_admin(env: Env) -> Result<Address, IdentityError> {
        storage::get_admin(&env).ok_or(IdentityError::NotInitialized)
    }
}
