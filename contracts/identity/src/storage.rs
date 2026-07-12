use soroban_sdk::{Address, Env, String, symbol_short};
use crate::types::Attestation;

const TTL: u32 = 30 * 24 * 60 * 12;

/// Key: (subject, issuer, claim_type) → Attestation
pub fn get_attestation(
    env: &Env,
    subject: &Address,
    issuer: &Address,
    claim_type: &String,
) -> Option<Attestation> {
    env.storage().persistent().get(
        &(symbol_short!("ATTEST"), subject.clone(), issuer.clone(), claim_type.clone())
    )
}

pub fn set_attestation(
    env: &Env,
    subject: &Address,
    issuer: &Address,
    claim_type: &String,
    attestation: &Attestation,
) {
    let key = (symbol_short!("ATTEST"), subject.clone(), issuer.clone(), claim_type.clone());
    env.storage().persistent().set(&key, attestation);
    env.storage().persistent().extend_ttl(&key, TTL, TTL);
}

/// Registry of approved issuers
pub fn is_approved_issuer(env: &Env, issuer: &Address) -> bool {
    env.storage()
        .persistent()
        .get::<_, bool>(&(symbol_short!("ISSUER"), issuer.clone()))
        .unwrap_or(false)
}

pub fn set_issuer(env: &Env, issuer: &Address, approved: bool) {
    let key = (symbol_short!("ISSUER"), issuer.clone());
    env.storage().persistent().set(&key, &approved);
    env.storage().persistent().extend_ttl(&key, TTL, TTL);
}

pub fn get_admin(env: &Env) -> Option<Address> {
    env.storage().instance().get(&symbol_short!("ADMIN"))
}

pub fn set_admin(env: &Env, admin: &Address) {
    env.storage().instance().set(&symbol_short!("ADMIN"), admin);
    env.storage().instance().extend_ttl(TTL, TTL);
}
