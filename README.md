# DogeMoon (DMOON) — ERC20 Meme Token

## Project Overview

DogeMoon (DMOON) is a fixed-supply ERC20 meme token built using Solidity and deployed on multiple EVM testnets.

The project demonstrates:

* ERC20 smart contract development
* Smart contract deployment
* Automated testing
* Contract verification
* Multi-chain deployment
* Wallet integration
* Token transfers
* Frontend dashboard development

Supported Networks:

* Ethereum Sepolia
* Base Sepolia

---

## Token Details

| Property     | Value                          |
| ------------ | ------------------------------ |
| Token Name   | DogeMoon                       |
| Symbol       | DMOON                          |
| Standard     | ERC20                          |
| Total Supply | 1,000,000 DMOON                |
| Networks     | Ethereum Sepolia, Base Sepolia |

---

## Contract Information

### Ethereum Sepolia

**Contract Address**

`0x665B5D2BaFF6853C4428641d1765C20C218bd960`

**Deployment Transaction Hash**

`0x271efe7d3cd9ce57db9628be14432b572cce48cbfbb2454fc98781a4652f5a54`

**Explorer Link**

https://eth-sepolia.blockscout.com/address/0x665B5D2BaFF6853C4428641d1765C20C218bd960#code

---

### Base Sepolia

**Contract Address**

`0xb4BAc41d3a18630bC564791A833a3b617797E38f`

**Explorer Link**

https://sepolia.basescan.org/address/0xb4BAc41d3a18630bC564791A833a3b617797E38f

---

## Frontend Dashboard

A modern frontend dashboard was developed for interacting with the token.

### Features

* MetaMask wallet connection
* Phantom wallet support (EVM mode)
* Multi-chain support
* Automatic network switching
* Wallet balance display
* Send DMOON tokens
* Add token to MetaMask
* Copy contract address
* Explorer links
* Real-time status updates
* Token branding / logo integration

Frontend Tech Stack:

* Next.js
* React
* Tailwind CSS
* Ethers.js

---

## Technologies Used

### Solidity

Used for writing the smart contract logic.

### Hardhat

Used for compilation, testing, deployment, and verification.

### OpenZeppelin Contracts

Used for secure and audited ERC20 implementation.

### Ethers.js

Used for blockchain interaction and frontend integration.

### Alchemy

Used as RPC provider for blockchain communication.

### Next.js

Used for building the frontend dashboard.

### Tailwind CSS

Used for responsive modern UI styling.

---

## Why These Tools Were Selected

**Solidity**

Industry standard language for EVM smart contracts.

**Hardhat**

Provides a professional smart contract development environment with testing and deployment support.

**OpenZeppelin**

Provides audited smart contract libraries reducing development and security risks.

**Ethers.js**

Simple and reliable blockchain interaction library.

**Alchemy**

Reliable RPC infrastructure for testnet deployment.

**Next.js**

Fast React framework suitable for building dApps.

**Tailwind CSS**

Allows rapid and scalable UI development.

---

## Alternative Tools / Methods

Instead of Hardhat:

* Foundry
* Remix IDE

Instead of OpenZeppelin:

* Custom ERC20 implementation

Instead of Alchemy:

* Infura
* QuickNode

Instead of Next.js:

* Vite + React
* Angular

Instead of Sepolia:

* Polygon Amoy
* BNB Testnet
* Arbitrum Sepolia

---

## Setup Instructions

### Clone Repository

```bash
git clone <repo-url>
cd meme-token
```

### Install Dependencies

```bash
npm install
```

### Create Environment File

Create a `.env` file:

```env
SEPOLIA_RPC_URL=
BASE_SEPOLIA_RPC_URL=
PRIVATE_KEY=
ETHERSCAN_API_KEY=
```

Never commit private keys to GitHub.

---

### Compile Contract

```bash
npx hardhat compile
```

### Run Automated Tests

```bash
npx hardhat test
```

### Deploy Locally

```bash
npx hardhat run scripts/deploy.ts
```

### Deploy to Ethereum Sepolia

```bash
npx hardhat run scripts/deploy.ts --network sepolia
```

### Deploy to Base Sepolia

```bash
npx hardhat run scripts/deploy.ts --network baseSepolia
```

---

## Deployment Process

1. Created ERC20 token using OpenZeppelin.
2. Configured Hardhat development environment.
3. Compiled smart contract.
4. Tested contract locally.
5. Configured RPC URLs and wallet credentials.
6. Deployed to Ethereum Sepolia.
7. Verified deployed contract.
8. Performed multi-chain deployment to Base Sepolia.
9. Connected frontend dashboard to deployed contracts.

---

## Smart Contract Verification

### Ethereum Sepolia Verification

https://eth-sepolia.blockscout.com/address/0x665B5D2BaFF6853C4428641d1765C20C218bd960#code

### Base Sepolia Verification

https://sepolia.basescan.org/address/0xb4BAc41d3a18630bC564791A833a3b617797E38f#code

---

## Automated Testing

Tests verify:

* Correct deployment
* Token name validation
* Token symbol validation
* Total supply validation

Run tests:

```bash
npx hardhat test
```

---

## Security Considerations

* Private keys stored inside environment variables.
* OpenZeppelin audited ERC20 contract used.
* Fixed supply prevents unauthorized minting.
* Solidity compiler version locked.
* Contract verified after deployment.
* Wallet interactions validated in frontend logic.

---

## Project Structure

```txt
meme-token/
│
├── contracts/
│   └── DogeMoon.sol
│
├── scripts/
│   └── deploy.ts
│
├── test/
│   └── DogeMoon.ts
│
├── frontend/
│   └── Next.js Dashboard
│
├── hardhat.config.ts
├── package.json
└── README.md
```

---

## Bonus Features Implemented

✅ Frontend Dashboard

✅ Token Logo / Branding

✅ Smart Contract Verification

✅ Automated Testing

✅ Multi-Chain Deployment

✅ Wallet Integration

✅ Token Transfer UI

---

## Screenshots

### Dashboard

(Add dashboard screenshot here)

### Wallet Connection

(Add wallet connection screenshot here)

### Token Transfer

(Add token transfer screenshot here)

---

## Video Explanation

The project walkthrough video covers:

* Token creation
* Smart contract deployment
* Contract verification
* Frontend dashboard
* Multi-chain deployment
* Wallet interaction
* Technology choices
* Alternative approaches

---
