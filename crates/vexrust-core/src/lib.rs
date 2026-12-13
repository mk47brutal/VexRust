//! Shared domain primitives for VEXRUST.
//!
//! Keep this crate independent of transport, persistence, and desktop UI
//! concerns so that clients and services can share stable domain types.

use serde::{Deserialize, Serialize};
use uuid::Uuid;

/// Stable identifier for a VEXRUST account.
#[derive(Clone, Copy, Debug, Deserialize, Eq, Hash, PartialEq, Serialize)]
#[serde(transparent)]
pub struct UserId(Uuid);

impl UserId {
    /// Generate a new random user identifier.
    #[must_use]
    pub fn new() -> Self {
        Self(Uuid::new_v4())
    }

    /// Return the underlying UUID.
    #[must_use]
    pub const fn as_uuid(&self) -> &Uuid {
        &self.0
    }
}

impl Default for UserId {
    fn default() -> Self {
        Self::new()
    }
}

/// A simple service health response.
#[derive(Clone, Debug, Deserialize, Eq, PartialEq, Serialize)]
pub struct HealthStatus {
    pub status: String,
    pub service: String,
}
