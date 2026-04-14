// Accept an optional `isDark` boolean to decide logo pixel color
export const removeBackground = (imageUrl, isDark = true) => {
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
        
        // Generous threshold to catch anti-aliasing around the logo edges
        const threshold = 45;

        // In dark mode → paint logo white; in light mode → paint logo near-black
        const logoR = isDark ? 255 : 20;
        const logoG = isDark ? 255 : 20;
        const logoB = isDark ? 255 : 20;
        
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          
          if (Math.abs(r - targetR) <= threshold && 
              Math.abs(g - targetG) <= threshold && 
              Math.abs(b - targetB) <= threshold) {
            data[i + 3] = 0; // Fully transparent background
          } else {
            // Re-color logo pixels based on current theme
            data[i]     = logoR;
            data[i + 1] = logoG;
            data[i + 2] = logoB;
          }
        }
        
        ctx.putImageData(imageData, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      } catch (err) {
        resolve(imageUrl);
      }
    };
    img.onerror = () => resolve(imageUrl);
    img.src = imageUrl;
  });
};
