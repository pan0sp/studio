const fs = require('fs');
const [out, ...pngs] = process.argv.slice(2); const imgs = pngs.map(f => fs.readFileSync(f));
const h = Buffer.alloc(6 + 16 * imgs.length); h.writeUInt16LE(1, 2); h.writeUInt16LE(imgs.length, 4);
let off = h.length;
imgs.forEach((b, i) => { const w = b.readUInt32BE(16), e = 6 + 16 * i;
  h[e] = w % 256; h[e + 1] = w % 256; h.writeUInt16LE(1, e + 4); h.writeUInt16LE(32, e + 6);
  h.writeUInt32LE(b.length, e + 8); h.writeUInt32LE(off, e + 12); off += b.length; });
fs.writeFileSync(out, Buffer.concat([h, ...imgs]));
