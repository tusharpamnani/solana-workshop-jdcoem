import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import {
  createSignerFromKeypair,
  signerIdentity,
  publicKey,
} from "@metaplex-foundation/umi";
import { irysUploader } from "@metaplex-foundation/umi-uploader-irys";
import { createGenericFile } from "@metaplex-foundation/umi"
import fs from "fs";

import generateNFTImage from "./generateNFT.ts";

// Load wallet
const wallet = JSON.parse(
  fs.readFileSync("./dev-wallet.json", "utf-8")
);

// Create devnet connection
const umi = createUmi("https://api.devnet.solana.com");

// Load keypair
const keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet));
const signer = createSignerFromKeypair(umi, keypair);

// Use uploader + signer
umi.use(irysUploader());
umi.use(signerIdentity(signer));

// Generate edition number
const edition =
  parseInt(signer.publicKey.toString().slice(0, 6), 16) % 500 + 1;

const editionLabel = String(edition).padStart(3, "0");

(async () => {
  try {

    const generatedImagePath = await generateNFTImage(editionLabel);

    const buffer = fs.readFileSync(generatedImagePath);

    const file = createGenericFile(
      buffer,
      `sevryn-builder-pass-${edition}-${Date.now()} .png`
    );

    const [imageUri] = await umi.uploader.upload([file]);

    const metadata = {
      name: `Sevryn Labs Builder Pass #${edition}`,
      symbol: "SLBP",
      description:
        "Minted during the Solana workshop at JDCOEM. If you hold this NFT, you survived the workshop and officially joined the builder side of the internet.",
      image: imageUri,
      external_url: "https://sevryn.xyz",

      attributes: [
        { trait_type: "Organization", value: "Sevryn Labs" },
        { trait_type: "Event", value: "Solana Workshop" },
        { trait_type: "Location", value: "JDCOEM Nagpur" },
        { trait_type: "Year", value: "2026" },
        { trait_type: "Role", value: "Builder" },
        { trait_type: "Edition", value: edition },
      ],

      properties: {
        files: [
          {
            type: "image/jpeg",
            uri: imageUri,
          },
        ],
      },

      creators: [
        {
          address: publicKey(
            "4b2ugWQ47HHDzR7D15BjC5RmWNTTQJmj614mamdSorP5"
          ),
          share: 100,
        },
      ],
    };

    const uri = await umi.uploader.uploadJson(metadata);

    console.log("Metadata uploaded successfully!");
    console.log("Metadata URI:", uri);

  } catch (error) {
    console.error("Something went wrong:", error);
  }
})();