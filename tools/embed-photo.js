// Usage: node tools/embed-photo.js new-photo.png   → rewrites photo.js
// A transparent-background PNG/WebP gives the cleanest portrait.
const fs = require("fs"), path = require("path");
const file = process.argv[2];
if (!file || !fs.existsSync(file)) { console.error("Usage: node tools/embed-photo.js <photo>"); process.exit(1); }
const ext = path.extname(file).slice(1).toLowerCase().replace("jpg", "jpeg");
fs.writeFileSync(path.join(__dirname, "..", "photo.js"),
  `window.PORTRAIT_SRC = "data:image/${ext};base64,${fs.readFileSync(file).toString("base64")}";\n`);
console.log("Wrote photo.js");
