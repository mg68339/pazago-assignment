import fs from 'fs';
import path from 'path';
import pdfParse from 'pdf-parse';

const inputDir = path.resolve('src/mastra/data/Berkshire_Hathaway_Shareholder_Letters');
const outputDir = path.resolve('src/mastra/data/parsed_letters');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function parsePDFs() {
  const files = fs.readdirSync(inputDir);
  for (const file of files) {
    if (!file.endsWith('.pdf')) continue;

    const filePath = path.join(inputDir, file);
    const dataBuffer = fs.readFileSync(filePath);
    const parsed = await pdfParse(dataBuffer);

    const textOutput = path.join(outputDir, file.replace('.pdf', '.txt'));
    fs.writeFileSync(textOutput, parsed.text);
    console.log(`✅ Parsed: ${file}`);
  }
}

parsePDFs().catch((err) => {
  console.error('❌ Error parsing PDFs:', err.message);
});
