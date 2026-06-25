const fs = require('fs');
const css = fs.readFileSync('_ref/main.css', 'utf8');
const ff = [...new Set([...css.matchAll(/font-family:([^;}]+)/g)].map(x => x[1].trim()))];
console.log('=== FONTS ===');
console.log(ff.slice(0, 15).join('\n'));

const s = fs.readFileSync('_ref/main.js', 'utf8');
// Extract sizeable human text strings
const strs = [...s.matchAll(/"([^"\\]{18,120})"/g)].map(x => x[1])
  .filter(t => /[a-z]/.test(t) && /\s/.test(t) && !/[{}<>;]|function|return|http|\.js|px|rgba|var\(/.test(t));
console.log('\n=== TEXT STRINGS ===');
console.log([...new Set(strs)].slice(0, 200).join('\n'));
