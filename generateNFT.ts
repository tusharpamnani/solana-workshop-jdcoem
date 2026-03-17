import sharp from "sharp";

async function generateNFTImage(edition: string) {
  const baseImage = "nft.jpeg";
  const output = `nft-${edition}.jpeg`;

  // Get image dimensions dynamically so positioning is always accurate
  const metadata = await sharp(baseImage).metadata();
  const imgHeight = metadata.height ?? 1024;
  const imgWidth = metadata.width ?? 1024;

  const svgHeight = 160;
  const svgText = `
<svg width="${imgWidth}" height="${svgHeight}">
  <style>
    .edition {
      fill: white;
      font-size: 72px;
      font-weight: bold;
      text-anchor: middle;
      font-family: serif;
    }
  </style>
  <text x="${imgWidth / 2}" y="${svgHeight - 30}" class="edition">
    Builder Pass #${edition}
  </text>
</svg>
`;

  await sharp(baseImage)
    .composite([
      {
        input: Buffer.from(svgText),
        top: imgHeight - svgHeight,  // anchors SVG flush to the bottom
        left: 0,
      },
    ])
    .toFile(output);

  return output;
}

export default generateNFTImage;