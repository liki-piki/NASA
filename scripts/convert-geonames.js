const fs = require('fs');
const path = require('path');

const inFile = path.resolve(__dirname, '../src/data/cities5000.txt');
const outFile = path.resolve(__dirname, '../public/cities5000.json');

if (!fs.existsSync(inFile)) {
  console.error('Input file not found:', inFile);
  process.exit(1);
}

const lines = fs.readFileSync(inFile, 'utf8').split('\n').filter(Boolean);
const items = lines.map(line => {
  const cols = line.split('\t');
  return {
    name: cols[1],
    lat: parseFloat(cols[4]) || 0,
    lon: parseFloat(cols[5]) || 0,
    country: cols[8] || '',
    population: cols[14] ? Number(cols[14]) : 0
  };
});

// Optionally limit size: items = items.slice(0, 20000);
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(items, null, 2));
console.log('Wrote', outFile, 'items:', items.length);