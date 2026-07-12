#!/usr/bin/env bash
# Deploy FoxID Kit identity contract to Stellar Testnet
set -euo pipefail

DEPLOYER_KEY="${DEPLOYER_KEY:-default}"

echo "▶ Building contracts..."
stellar contract build

echo "▶ Deploying Identity contract..."
IDENTITY_ID=$(stellar contract deploy \
    --wasm target/wasm32v1-none/release/identity.wasm \
    --source "$DEPLOYER_KEY" \
    --network testnet)

echo "✅ Identity contract deployed: $IDENTITY_ID"

# Initialize with deployer as admin
DEPLOYER_ADDRESS=$(stellar keys address "$DEPLOYER_KEY")
stellar contract invoke \
    --id "$IDENTITY_ID" \
    --source "$DEPLOYER_KEY" \
    --network testnet \
    -- initialize \
    --admin "$DEPLOYER_ADDRESS"

echo "✅ Contract initialized. Admin: $DEPLOYER_ADDRESS"

# Generate TypeScript bindings
mkdir -p frontend/src/contracts
stellar contract bindings typescript \
    --wasm target/wasm32v1-none/release/identity.wasm \
    --contract-id "$IDENTITY_ID" \
    --output-dir frontend/src/contracts/identity \
    --network testnet

cat > frontend/.env.local <<EOF
NEXT_PUBLIC_IDENTITY_CONTRACT_ID=$IDENTITY_ID
NEXT_PUBLIC_NETWORK=testnet
NEXT_PUBLIC_RPC_URL=https://soroban-testnet.stellar.org
NEXT_PUBLIC_NETWORK_PASSPHRASE="Test SDF Network ; September 2015"
EOF

echo "✅ Done. Contract ID: $IDENTITY_ID"
