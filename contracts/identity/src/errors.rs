use soroban_sdk::contracterror;

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum IdentityError {
    NotFound = 1,
    Unauthorized = 2,
    AlreadyRevoked = 3,
    Expired = 4,
    InvalidExpiry = 5,
    NotInitialized = 6,
    AlreadyInitialized = 7,
}
