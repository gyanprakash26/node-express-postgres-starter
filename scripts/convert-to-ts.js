const fs = require('fs');
const path = require('path');

// Helper function to rename .js files to .ts
function renameJsToTs(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      // Skip node_modules, dist, and tests directories
      if (!['node_modules', 'dist', 'tests'].includes(file)) {
        renameJsToTs(filePath);
      }
    } else if (file.endsWith('.js') && !file.includes('test') && !file.includes('spec')) {
      const newPath = filePath.replace('.js', '.ts');
      console.log(`Renaming ${filePath} to ${newPath}`);
      fs.renameSync(filePath, newPath);
    }
  });
}

// Start conversion from src directory
const srcDir = path.join(__dirname, '../src');
if (fs.existsSync(srcDir)) {
  console.log('Converting .js files to .ts files...');
  renameJsToTs(srcDir);
  console.log('Conversion complete!');
} else {
  console.log('src directory not found');
}