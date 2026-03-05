const fs = require('fs');
const path = require('path');

const srcQuality = 'C:\\Users\\Lenovo\\.gemini\\antigravity\\brain\\c5924abf-4c13-4de5-aa46-018435c5ca4f\\quality_illustration_1772464223435.png';
const srcConvenient = 'C:\\Users\\Lenovo\\.gemini\\antigravity\\brain\\c5924abf-4c13-4de5-aa46-018435c5ca4f\\convenient_illustration_1772464246913.png';
const srcLocal = 'C:\\Users\\Lenovo\\.gemini\\antigravity\\brain\\c5924abf-4c13-4de5-aa46-018435c5ca4f\\local_illustration_1772464265064.png';

fs.copyFileSync(srcQuality, path.join(__dirname, 'assets', 'quality.png'));
fs.copyFileSync(srcConvenient, path.join(__dirname, 'assets', 'convenient.png'));
fs.copyFileSync(srcLocal, path.join(__dirname, 'assets', 'local.png'));

console.log('Assets copied successfully!');
