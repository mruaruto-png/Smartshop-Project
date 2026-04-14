const fs = require('fs');
const path = require('path');

const testPath = 'D:/projects/smartshop-frontend/src/sampleData/mockProducts.js';
console.log('Testing path:', testPath);

if (fs.existsSync(testPath)) {
  console.log('✅ File exists!');
  console.log('File size:', fs.statSync(testPath).size, 'bytes');
} else {
  console.log('❌ File does not exist at this path');
  
  // Try to find it
  console.log('\n🔍 Searching for mockProducts.js...');
  const searchPath = 'D:/projects/smartshop-frontend/src';
  const files = fs.readdirSync(searchPath, { recursive: true })
    .filter(f => f.includes('mock'));
  console.log('Found files containing "mock":', files);
}