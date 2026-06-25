const fs = require('fs');
const s = fs.readFileSync('_ref/main.js', 'utf8');

const paths = [...s.matchAll(/path:\s*["'`]([^"'`]+)["'`]/g)].map(x => x[1]);
console.log('=== ROUTES ===');
console.log([...new Set(paths)].join('\n'));

// find link "to" props
const tos = [...s.matchAll(/to:\s*["'`](\/[^"'`]*)["'`]/g)].map(x => x[1]);
console.log('\n=== LINK TO ===');
console.log([...new Set(tos)].join('\n'));
