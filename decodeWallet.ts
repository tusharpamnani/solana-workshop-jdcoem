import bs58 from "bs58";

// Your current key (string format)
const secretKeyString = "['your', 'array', 'here']";

// Step 1: parse array
const secretKey = Uint8Array.from(JSON.parse(secretKeyString));

// Step 2: encode to base58
const base58Key = bs58.encode(secretKey);

console.log("👉 Phantom Import Key:\n", base58Key);