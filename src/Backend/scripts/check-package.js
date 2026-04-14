const fs = require('fs');
const path = require('path');

const packagePath = path.join(__dirname, '..', 'package.json');
console.log('🔍 Checking package.json at:', packagePath);
console.log('===========================================');

try {
    // Check if file exists
    if (!fs.existsSync(packagePath)) {
        console.error('❌ package.json not found at:', packagePath);
        process.exit(1);
    }

    // Read the file
    const content = fs.readFileSync(packagePath, 'utf8');
    console.log('📄 Raw content:');
    console.log('-------------------------------------------');
    console.log(content);
    console.log('-------------------------------------------');

    // Parse JSON
    const pkg = JSON.parse(content);
    
    console.log('\n📊 Parsed package.json:');
    console.log('-------------------------------------------');
    console.log('name:', pkg.name);
    console.log('version:', pkg.version);
    console.log('type:', pkg.type || '❌ NOT PRESENT (this is good!)');
    console.log('main:', pkg.main);
    console.log('scripts:', pkg.scripts);
    
    if (pkg.type === 'module') {
        console.log('\n⚠️  WARNING: "type": "module" IS STILL PRESENT!');
        console.log('You need to remove this line from package.json');
    } else {
        console.log('\n✅ GOOD! "type": "module" is NOT present');
        console.log('Your backend is using CommonJS (require)');
    }
    
} catch (error) {
    console.error('❌ Error reading package.json:', error.message);
}