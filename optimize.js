const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, 'public/assets/sequence');

const files = fs.readdirSync(inputDir).filter(file => file.endsWith('.jpg'));

async function processFiles() {
  console.log(`Found ${files.length} images to compress...`);
  
  for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const outputPath = path.join(inputDir, file.replace(/\.jpg$/, '.webp'));
    
    await sharp(inputPath)
      .webp({ quality: 75 })
      .toFile(outputPath);
      
    // Optionally delete original jpg to save space
    fs.unlinkSync(inputPath);
    console.log(`Converted and replaced ${file} -> webp`);
  }
  
  console.log('Done optimizing images!');
}

processFiles();
