const jimp = require('jimp');

async function removeBg() {
  try {
    const image = await jimp.read('src/assets/images/logo.jpg');
    // Assume top-left pixel represents the background color
    const targetColor = jimp.intToRGBA(image.getPixelColor(0,0));
    
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const r = this.bitmap.data[idx + 0];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      
      // Setting a reasonable threshold to catch anti-aliasing around standard logos
      const threshold = 35;
      if (Math.abs(r - targetColor.r) <= threshold &&
          Math.abs(g - targetColor.g) <= threshold &&
          Math.abs(b - targetColor.b) <= threshold) {
        this.bitmap.data[idx + 3] = 0; // Alpha 0
      }
    });
    
    await image.writeAsync('src/assets/images/logo.png');
    console.log('SUCCESS: Background removed and saved as logo.png');
  } catch (error) {
    console.error('ERROR processing image:', error);
  }
}

removeBg();
