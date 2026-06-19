const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const scrollyDir = path.join(__dirname, 'scrolly');
const outputDir = path.join(__dirname, 'public', 'sequence');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Sort files numerically
const files = fs.readdirSync(scrollyDir)
  .filter(f => f.endsWith('.png'))
  .sort((a, b) => {
    const numA = parseInt(a.match(/-(\d+)\.png$/)[1], 10);
    const numB = parseInt(b.match(/-(\d+)\.png$/)[1], 10);
    return numA - numB;
  });

const totalInput = files.length; // 192
const totalOutput = 120;

console.log(`Converting ${totalInput} PNGs → ${totalOutput} WebP frames...`);

async function convert() {
  for (let i = 0; i < totalOutput; i++) {
    // Map output frame i to source frame index (proportional sampling)
    const srcIdx = Math.round((i / (totalOutput - 1)) * (totalInput - 1));
    const srcFile = path.join(scrollyDir, files[srcIdx]);
    const outFile = path.join(outputDir, `frame_${i}_delay-0.04s.webp`);

    await sharp(srcFile)
      .resize(1920, 1080, { fit: 'fill' })
      .webp({ quality: 82, effort: 4 })
      .toFile(outFile);

    if (i % 10 === 0 || i === totalOutput - 1) {
      console.log(`  [${i + 1}/${totalOutput}] frame_${i}_delay-0.04s.webp (src: frame ${srcIdx + 1})`);
    }
  }
  console.log('\nDone! All frames converted to public/sequence/');
}

convert().catch(err => {
  console.error('Conversion failed:', err);
  process.exit(1);
});
