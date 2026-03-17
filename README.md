# Solana Hands-On Workshop

A beginner-friendly hands-on introduction to building on Solana using TypeScript. This repository guides you through essential Solana development steps, from wallet creation to minting your own NFT.

## Project Structure

| File             | Description                                                                                            |
| ---------------- | ------------------------------------------------------------------------------------------------------ |
| `keygen.ts`      | Generates a unique Solana wallet keypair                                                               |
| `airdrop.ts`     | Requests a 2 SOL devnet airdrop                                                                        |
| `transferSOL.ts` | Sends 0.1 SOL to another wallet                                                                        |
| `NFTmetadata.ts` | Calls `generateNFT.ts` to generate a personalized NFT image and uploads the metadata to the blockchain |
| `mintNFT.ts`     | Mints a new NFT to the user's wallet                                                                   |
| `nft.jpeg`       | The base image used to generate the NFT                                                                |

## Prerequisites

Before starting, ensure you have the following installed:

* Node.js
* npm or yarn
* A Solana wallet
* Basic familiarity with JavaScript / TypeScript (optional)

## Project Setup

Clone the repository and install the dependencies:

```bash
git clone https://github.com/tusharpamnani/solana-workshop-jdcoem.git
cd solana-workshop-jdcoem
npm install
```

## Running the Workshop Steps

Follow these steps in order to complete the workshop:

```bash
npm run keygen     # Step 1: Generate your Solana wallet keypair
npm run airdrop    # Step 2: Request free devnet SOL for transactions
npm run transfer   # Step 3: Send a small amount of SOL to another address
npm run metadata   # Step 4: Generate and upload NFT image and metadata
npm run mint       # Step 5: Mint your personalized NFT on the blockchain
```

## What You Will Learn

By following this workshop, you will learn:

* **Wallet creation**: How to generate and manage Solana keypairs.
* **Transactions on Solana**: How to build and send SOL transfer transactions.
* **Uploading NFT metadata**: How to use Metaplex and Irys to store NFT assets.
* **Minting NFTs**: How to create unique digital assets on the Solana blockchain.

---

**Congratulations!** You’ve minted your first NFT on Solana.
