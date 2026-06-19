const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const scrollyDir = path.join(__dirname, 'scrolly');
const files = fs.readdirSync(scrollyDir)
  .filter(f => f.endsWith('.png'))
  .sort((a, b) => {
    const numA = parseInt(a.match(/-(\d+)\.png$/)[1], 10);
    const numB = parseInt(b.match(/-(\d+)\.png$/)[1], 10);
    return numA - numB;
  });

async function analyze() {
  let hasAlphaCount = 0;
  const corners = [];
  
  for (let i = 0; i < files.length; i += 20) {
    const file = files[i];
    const filePath = path.join(scrollyDir, file);
    const meta = await sharp(filePath).metadata();
    if (meta.hasAlpha) hasAlphaCount++;
    
    // Sample corner pixel (10, 10)
    const { data, info } = await sharp(filePath).raw().toBuffer({ resolveWithObject: true });
    const offset = (10 * info.width + 10) * info.channels;
    const r = data[offset];
    const g = data[offset + 1];
    const b = data[offset + 2];
    const hex = '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
    corners.push({ index: i, file, hex, rgb: [r, g, b] });
  }
  
  console.log(`Analyzed files. Count with alpha: ${hasAlphaCount} out of sampled.`);
  console.log("Sampled corner colors:", corners);
}

analyze().catch(console.error);
