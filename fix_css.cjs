const fs = require('fs');
const path = require('path');

const cssVars = `
:root {
  --c-dark-bg: rgba(255, 255, 255, 0.8);
  --c-border: rgba(0, 0, 0, 0.1);
  --c-card: rgba(240, 244, 248, 0.7);
  --c-icon-bg: rgba(0, 0, 0, 0.05);
}

html.dark {
  --c-dark-bg: rgba(15, 23, 42, 0.9);
  --c-border: rgba(255, 255, 255, 0.1);
  --c-card: rgba(20, 20, 20, 0.6);
  --c-icon-bg: rgba(255, 255, 255, 0.05);
}
`;

// Append CSS vars to global.css
fs.appendFileSync('src/styles/global.css', cssVars);

const replacements = [
  { file: 'src/components/Showcase3D.css', find: 'rgba(15, 23, 42, 0.9)', replace: 'var(--c-dark-bg)' },
  { file: 'src/components/Showcase3D.css', find: 'rgba(0, 0, 0, 0.6)', replace: 'var(--glass-bg)' },
  { file: 'src/components/Showcase3D.css', find: 'rgba(59, 130, 246, 0.4)', replace: 'var(--c-border)' },
  
  { file: 'src/components/Services.css', find: 'rgba(20, 20, 20, 0.6)', replace: 'var(--c-card)' },
  { file: 'src/components/Services.css', find: 'rgba(255, 255, 255, 0.1)', replace: 'var(--c-border)' },
  
  { file: 'src/components/Contact.css', find: 'rgba(255, 255, 255, 0.05)', replace: 'var(--c-icon-bg)' },
  { file: 'src/components/Contact.css', find: 'rgba(255, 255, 255, 0.1)', replace: 'var(--c-border)' },
  { file: 'src/components/Contact.css', find: 'rgba(255, 255, 255, 0.08)', replace: 'var(--c-card)' },
  
  { file: 'src/components/Footer.css', find: 'rgba(255, 255, 255, 0.03)', replace: 'var(--c-icon-bg)' },
  { file: 'src/components/Footer.css', find: 'rgba(255, 255, 255, 0.05)', replace: 'var(--c-border)' },
  
  { file: 'src/components/Partners.css', find: 'rgba(255, 255, 255, 0.05)', replace: 'var(--c-border)' },
  
  { file: 'src/components/Navbar.css', find: 'rgba(255, 255, 255, 0.1)', replace: 'var(--c-border)' },
];

for (const {file, find, replace} of replacements) {
  let content = fs.readFileSync(file, 'utf8');
  // Global replace
  content = content.split(find).join(replace);
  fs.writeFileSync(file, content);
}

// Clear index.css to avoid conflicts entirely
fs.writeFileSync('src/index.css', '/* obsolete */');

console.log('CSS responsive replacement complete.');
