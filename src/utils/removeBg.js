export const removeBackground = (imageUrl) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      
      ctx.drawImage(img, 0, 0);
      
      try {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        // Grab the top-left pixel to act as our "chroma key" background color
        const targetR = data[0];
        const targetG = data[1];
        const targetB = data[2];
        
        // We use a generous threshold (45) to successfully erase slight anti-aliasing artifact halos 
        const threshold = 45;
        
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          
          if (Math.abs(r - targetR) <= threshold && 
              Math.abs(g - targetG) <= threshold && 
              Math.abs(b - targetB) <= threshold) {
            data[i + 3] = 0; // Turn alpha channel entirely transparent
          } else {
            // Since it's against a dark theme, change the drawn pixels to bright white!
            data[i] = 255;     // R
            data[i + 1] = 255; // G
            data[i + 2] = 255; // B
            // leave alpha channel untouched
          }
        }
        
        ctx.putImageData(imageData, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      } catch (err) {
        // Fallback to original image if anything goes securely wrong
        resolve(imageUrl);
      }
    };
    img.onerror = () => resolve(imageUrl);
    img.src = imageUrl;
  });
};
