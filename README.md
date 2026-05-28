# DogeMoon (DMOON) — ERC20 Meme Token

## Project Overview

DogeMoon (DMOON) is a fixed-supply ERC20 meme token deployed on the Ethereum Sepolia Testnet.

The project demonstrates smart contract creation, deployment, verification, automated testing, and blockchain development best practices.

---

## Token Details

| Property     | Value            |
| ------------ | ---------------- |
| Token Name   | DogeMoon         |
| Symbol       | DMOON            |
| Standard     | ERC20            |
| Total Supply | 1,000,000 DMOON  |
| Network      | Ethereum Sepolia |

---

## Contract Information

### Contract Address

`0x665B5D2BaFF6853C4428641d1765C20C218bd960`

### Deployment Transaction Hash

`0x271efe7d3cd9ce57db9628be14432b572cce48cbfbb2454fc98781a4652f5a54`

### Explorer Link

https://eth-sepolia.blockscout.com/address/0x665B5D2BaFF6853C4428641d1765C20C218bd960#code

---

## Technologies Used

### Solidity

Used for writing the smart contract logic.

### Hardhat

Used for development, compilation, testing, and deployment.

### OpenZeppelin Contracts

Used for secure and audited ERC20 implementation.

### Alchemy

Used as the blockchain RPC provider.

### Ethers.js

Used for deployment and blockchain interactions.

---

## Why These Tools Were Selected

**Solidity**
Industry standard language for EVM smart contracts.

**Hardhat**
Provides a professional local development environment.

**OpenZeppelin**
Provides audited smart contract libraries reducing security risks.

**Alchemy**
Reliable RPC provider for Sepolia network interaction.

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

Instead of Sepolia:

* Base Sepolia
* Polygon Amoy
* BNB Testnet

---

## Setup Instructions

Clone repository:

```bash
git clone <repo-url>
cd meme-token
```

Install dependencies:

```bash
npm install
```

Compile contract:

```bash
npx hardhat compile
```

Run tests:

```bash
npx hardhat test
```

Deploy locally:

```bash
npx hardhat run scripts/deploy.ts
```

Deploy to Sepolia:

```bash
npx hardhat run scripts/deploy.ts --network sepolia
```

---

## Deployment Process

1. Created ERC20 token using OpenZeppelin.
2. Configured Hardhat environment.
3. Compiled contract.
4. Tested locally.
5. Configured Sepolia RPC and wallet private key.
6. Deployed to Ethereum Sepolia.
7. Verified deployed contract.

---

## Security Considerations

* Private keys stored inside environment variables.
* OpenZeppelin audited ERC20 contract used.
* Fixed supply prevents unauthorized minting.
* Solidity compiler version locked.

---

## Automated Testing

Tests verify:

* Correct deployment
* Token name
* Token symbol
* Total supply validation
