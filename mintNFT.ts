import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import {
  createSignerFromKeypair,
  signerIdentity,
  generateSigner,
  percentAmount,
} from "@metaplex-foundation/umi";
import { createNft, mplTokenMetadata } from "@metaplex-foundation/mpl-token-metadata";
import fs from "fs";
import base58 from "bs58";

// Load wallet
const wallet = JSON.parse(
  fs.readFileSync("./dev-wallet.json", "utf-8")
);

// RPC
const RPC_ENDPOINT = "https://api.devnet.solana.com";
const umi = createUmi(RPC_ENDPOINT);

// Load keypair
const keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet));
const signer = createSignerFromKeypair(umi, keypair);

// Setup plugins
umi.use(signerIdentity(signer));
umi.use(mplTokenMetadata());

// Generate mint
const mint = generateSigner(umi);

const edition =
  parseInt(signer.publicKey.toString().slice(0, 6), 16) % 500 + 1;

const editionLabel = String(edition).padStart(3, "0");

(async () => {
  try {

    const tx = createNft(umi, {
      mint,
      name: `Sevryn Labs Builder Pass #${editionLabel}`,
      uri: "https://gateway.irys.xyz/786XJtQyi6Au5qGsNmXLaa6Ru1MkCYQrwS5QV3x473vY",
      symbol: "SLBP",
      sellerFeeBasisPoints: percentAmount(0), // no royalties
    });

    const result = await tx.sendAndConfirm(umi);

    const signature = base58.encode(result.signature);

    console.log(
      `Transaction:\nhttps://explorer.solana.com/tx/${signature}?cluster=devnet`
    );

    console.log(
      `Mint Address:\n${mint.publicKey}`
    );

    console.log(
      `NFT Explorer:\nhttps://explorer.solana.com/address/${mint.publicKey}?cluster=devnet`
    );

  } catch (err) {
    console.error("Mint failed:", err);
  }
})();