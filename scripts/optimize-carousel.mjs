import sharp from "sharp";
import { readdir } from "fs/promises";
import { join, basename } from "path";

const inputDir = "public/images/carrossel";
const outputDir = "public/images/carrossel";

const files = (await readdir(inputDir)).filter((f) => f.match(/\.(png|jpg|jpeg)$/i));

console.log(`Processando ${files.length} imagens...`);

for (const file of files) {
  const inputPath = join(inputDir, file);
  const outputName = basename(file, file.match(/\.[^.]+$/)[0]) + ".webp";
  const outputPath = join(outputDir, outputName);

  await sharp(inputPath)
    .resize(600, 800, { fit: "cover", position: "center" })
    .webp({ quality: 90 })
    .toFile(outputPath);

  console.log(`✓ ${file} → ${outputName}`);
}

console.log("Otimização concluída!");
