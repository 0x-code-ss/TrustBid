# TrustBid — Decentralized Trustless Auction Protocol

> **OpenCode by GeekHaven, IIIT Allahabad**  
> *“eBay / AuctionHouse + Smart Contract Escrow + IPFS/Pinata + Commit-Reveal + ERC-721 NFT + Jury DAO”*

TrustBid replaces the trust normally placed in a centralized auction platform with deterministic smart contract code, cryptographic Commit-Reveal bidding, upfront ETH escrow, immutable IPFS/Pinata document storage, ERC-721 asset ownership, and decentralized dispute resolution.

---

## 1. Traditional Problems Solved

| Traditional Problem | TrustBid Protocol Solution |
| :--- | :--- |
| Fake / shill bidding | Commit-Reveal cryptography + upfront staked deposits |
| Front-running visible bids | Hidden `keccak256(bidAmount + secret + bidder)` commitments |
| Winner refuses to pay | Smart contract escrow locks funds upfront |
| Seller refuses to deliver | Escrowed `AssetNFT` + Jury DAO dispute resolution |
| Unverifiable auction history | Immutable on-chain EVM events |
| Centralized / mutable documents | Content-addressed IPFS files & metadata pinned via Pinata |

---

## 2. Repository Structure

```text
TrustBId/
├── contracts/                  # Hardhat + Solidity smart contracts & tests
├── backend/                    # Node.js + Express Pinata/IPFS upload service
├── frontend/                   # React + Vite + Ethers.js DApp
├── UI-UX/                      # Logos, Figma mockups & design tokens
└── contributors/               # Contributor onboarding files
```

---

## 3. Local Development Setup

### 1) Smart Contracts (`contracts/`)
```bash
cd contracts
cp .env.example .env
npm install
npx hardhat compile
npx hardhat test
npx hardhat node
```

### 2) Backend Service (`backend/`)
```bash
cd backend
cp .env.example .env   # Set PINATA_JWT
npm install
npm run dev
# Health check: http://localhost:5000/api/v1/health
```

### 3) Frontend DApp (`frontend/`)
```bash
cd frontend
cp .env.example .env   # Set deployed contract addresses
npm install
npm run dev
```

---

## 4. Contributing

Check the **Issues** tab on GitHub for open tasks and read [`CONTRIBUTING.md`](./CONTRIBUTING.md) before opening a Pull Request.
