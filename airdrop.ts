import { Keypair, Connection, LAMPORTS_PER_SOL } from "@solana/web3.js";
import fs from "fs";

const secretKey = JSON.parse(
  fs.readFileSync("./dev-wallet.json", "utf-8")
);

const keypair = Keypair.fromSecretKey(Uint8Array.from(secretKey));

const connection = new Connection("https://api.devnet.solana.com", "confirmed");

async function main() {
  const signature = await connection.requestAirdrop(
    keypair.publicKey,
    2 * LAMPORTS_PER_SOL
  );

  console.log("Airdrop signature:", signature);
}

main();