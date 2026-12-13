use axum::{Json, Router, routing::get};
use std::{env, net::SocketAddr};
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};
use vexrust_core::HealthStatus;

async fn health() -> Json<HealthStatus> {
    Json(HealthStatus {
        status: "ok".to_owned(),
        service: "vexrust-server".to_owned(),
    })
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    tracing_subscriber::registry()
        .with(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "vexrust_server=info,tower_http=info".into()),
        )
        .with(tracing_subscriber::fmt::layer())
        .init();

    let bind = env::var("VEXRUST_BIND")
        .unwrap_or_else(|_| "127.0.0.1:8080".to_owned());
    let address: SocketAddr = bind.parse()?;

    let app = Router::new().route("/health", get(health));

    let listener = tokio::net::TcpListener::bind(address).await?;
    tracing::info!(%address, "VEXRUST service listening");

    axum::serve(listener, app).await?;
    Ok(())
}
