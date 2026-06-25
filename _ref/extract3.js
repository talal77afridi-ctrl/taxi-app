const fs = require('fs');
const s = fs.readFileSync('_ref/main.js', 'utf8');
const strs = [...s.matchAll(/"([^"\\]{6,160})"/g)].map(x => x[1])
  .filter(t => /[a-zA-Z]/.test(t) && /\s/.test(t) &&
    !/[{}<>=;]|function|return|http|\.js|rgba|var\(|typeof|Symbol|componentWill|null|void|prototype|M\d|[0-9]{3,}/.test(t));
const uniq = [...new Set(strs)];
console.log(uniq.slice(0, 200).join('\n'));
