//! FoxID Kit — On-chain Identity Attestation for Stellar
//!
//! An open-source SDK and Soroban smart contract that lets issuers
//! anchor verifiable attestations (KYC, credentials, badges) on Stellar.
//! Any contract or dApp can verify claims trustlessly without contacting
//! the issuer.
//!
//! Inspired by AnchorKit and TrustLink — designed as a composable primitive
//! for the Stellar ecosystem.

#![no_std]

mod contract;
mod errors;
mod types;
mod storage;

pub use contract::IdentityContract;
pub use errors::IdentityError;
pub use types::{Attestation, AttestationStatus};

#[cfg(any(test, feature = "testutils"))]
pub use contract::IdentityContractClient;
