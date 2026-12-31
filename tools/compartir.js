/* Genera las páginas para compartir: una por disco (disco/<novela>-<n>/) y una por publicación
   del canal (post/<id>/). Telegram, WhatsApp, VK, Facebook, etc. no leen lo que va después de «#»
   ni ejecutan JavaScript, así que cada disco necesita su propia página con la imagen y el título
   en las etiquetas og:. La persona que abre el enlace pasa sola al disco dentro del portal.

   Uso: node tools/compartir.js   (lo corre solo GitHub Actions en cada cambio: .github/workflows/compartir.yml) */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const SITE = "https://luisfader.github.io/luisfadermusica/";
const ctx = {window: {}};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "data.js"), "utf8"), ctx);
try{ vm.runInNewContext(fs.readFileSync(path.join(ROOT, "canal/posts.js"), "utf8"), ctx); }catch(e){}
const D = ctx.window.PORTAL, POSTS = Array.isArray(ctx.window.CANAL) ? ctx.window.CANAL : [];

const esc = s => String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const abs = u => /^https?:/.test(u) ? u : SITE + String(u).replace(/^\.?\//, "");
const pick = (o, l) => o == null ? "" : (typeof o === "string" ? o : (o[l] || o.es || ""));
const cut = (s, n) => { s = String(s).replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; };
const LISTEN = {es: "Escuchá el disco en el portal de Luis Fader", ru: "Слушайте альбом на портале Луиса Фадера", en: "Listen to the album on Luis Fader's portal", it: "Ascolta l'album sul portale di Luis Fader"};
const TRACKS = {es: n => n + (n === 1 ? " pista" : " pistas"), ru: n => n + " " + (n%10===1&&n%100!==11 ? "трек" : n%10>=2&&n%10<=4&&(n%100<10||n%100>=20) ? "трека" : "треков"), en: n => n + (n === 1 ? " track" : " tracks"), it: n => n + (n === 1 ? " brano" : " brani")};

function page({dir, hash, title, desc, img, imgW, imgH, lang}){
  const url = SITE + dir + "/";
  const html = `<!doctype html>
<html lang="${esc(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="music.album">
<meta property="og:site_name" content="Luis Fader — Música">
<meta property="og:url" content="${esc(url)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(img)}">
${imgW ? `<meta property="og:image:width" content="${imgW}">\n<meta property="og:image:height" content="${imgH}">\n` : ""}<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(img)}">
<meta name="theme-color" content="#191527">
<meta http-equiv="refresh" content="0; url=../../${esc(hash)}">
<script>location.replace("../../" + location.search + ${JSON.stringify(hash)});</script>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#191527;color:#f1ebdf;font:1.1rem Georgia,serif;text-align:center}img{width:12rem;border-radius:10px;margin:0 auto 1rem;display:block}a{color:#e3a857}</style>
</head>
<body><div><img src="${esc(img)}" alt=""><p><a href="../../${esc(hash)}">${esc(title)}</a></p></div></body>
</html>
`;
  const out = path.join(ROOT, dir, "index.html");
  fs.mkdirSync(path.dirname(out), {recursive: true});
  fs.writeFileSync(out, html);
}

/* Tamaño de un JPG o PNG, para que Telegram muestre la imagen grande desde el primer intento */
function size(file){
  try{
    const b = fs.readFileSync(path.join(ROOT, file));
    if(b[0] === 0x89) return [b.readUInt32BE(16), b.readUInt32BE(20)];
    let i = 2;
    while(i < b.length){
      if(b[i] !== 0xFF){ i++; continue; }
      const m = b[i+1], len = b.readUInt16BE(i+2);
      if(m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return [b.readUInt16BE(i+7), b.readUInt16BE(i+5)];
      i += 2 + len;
    }
  }catch(e){}
  return [0, 0];
}

const made = new Set();
D.worlds.forEach(w => w.discs.forEach((d, k) => {
  const l = w.lang in LISTEN ? w.lang : "es", name = pick(d.name, l);
  const dir = "disco/" + w.id + "-" + (k + 1);
  const n = d.tracks.length;
  const title = name.replace(/ (I{1,3}|IV)$/, "") === w.title ? name + " — Luis Fader" : name + " · " + w.title + " — Luis Fader";
  const desc = cut(LISTEN[l] + " (" + TRACKS[l](n) + "). " + pick(d.blurb || w.blurb, l), 200);
  const [iw, ih] = /^https?:/.test(d.cover) ? [0, 0] : size(d.cover);
  page({dir, hash: "#disco-" + w.id + "-" + (k + 1), title, desc, img: abs(d.cover), imgW: iw, imgH: ih, lang: l});
  made.add(dir);
  // «Венецианская маска» (dos discos) es ahora el disco II de Maschera di Venezia: sus enlaces siguen andando.
  if(w.id === "maschera" && k === 1) ["disco/maska-1", "disco/maska-2"].forEach(alias => {
    page({dir: alias, hash: "#disco-maschera-2", title, desc, img: abs(d.cover), imgW: iw, imgH: ih, lang: l});
    made.add(alias);
  });
  // Conserva los enlaces compartidos del disco que pasó de la posición 8 a la 7.
  if(w.id === "volny" && k === 6 && w.discs.length === 7 && d.cover === "img/mundos/volny-vstrecha.jpg"){
    const alias = "disco/volny-8";
    page({dir: alias, hash: "#disco-volny-7", title, desc, img: abs(d.cover), imgW: iw, imgH: ih, lang: l});
    made.add(alias);
  }
}));
POSTS.filter(p => p && p.id && p.mp3).forEach(p => {
  const l = p.lang || "es", dir = "post/" + p.id;
  const img = p.img || "img/app/icon-512.png";
  const [iw, ih] = /^https?:/.test(img) ? [0, 0] : size(img);
  page({dir, hash: "#post-" + p.id, title: p.titulo + " — Luis Fader", desc: cut(pick(p.texto, l) || LISTEN[l], 200), img: abs(img), imgW: iw, imgH: ih, lang: l});
  made.add(dir);
});
/* Borra las páginas de discos o publicaciones que ya no existen */
["disco", "post"].forEach(base => {
  const b = path.join(ROOT, base); if(!fs.existsSync(b)) return;
  fs.readdirSync(b).forEach(x => { if(!made.has(base + "/" + x)) fs.rmSync(path.join(b, x), {recursive: true, force: true}); });
});
console.log(made.size + " páginas para compartir");
