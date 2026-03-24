const fs = require('fs');
let css = fs.readFileSync('style.css', 'utf-8');
// Remove comments
css = css.replace(/\/\*[\s\S]*?\*\//g, '');
// Remove multiple spaces/newlines
css = css.replace(/\s+/g, ' ');
// Minify brackets and colons
css = css.replace(/\s*{\s*/g, '{');
css = css.replace(/\s*}\s*/g, '}');
css = css.replace(/\s*:\s*/g, ':');
css = css.replace(/\s*;\s*/g, ';');
// Clean up trailing spaces before EOF
css = css.trim();
fs.writeFileSync('style.css', css, 'utf-8');
console.log('Successfully minified style.css');
