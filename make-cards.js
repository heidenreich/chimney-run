// Makes s/1 to s/100: one page per score, each with its own link preview picture.
// Run again after changing how the game looks: node make-cards.js (needs Playwright)
const {chromium} = require('playwright'), fs = require('fs'), path = require('path');
const HOME = 'https://heidenreich.github.io/chimney-run/', MAX = 100, SEED = 2931;

const swap = (s, a, b) => { if (s.split(a).length !== 2) throw Error('not found once: ' + a); return s.replace(a, () => b); };
let game = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
game = swap(game, '<script>{', `<script>{let s=${SEED};Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}</script><script>{`);
game = swap(game, 'houses.length>1&&R()<.33', 'false');                      // no smoke across the text
game = swap(game, "disc('#eadfc6'", "0&&disc('#eadfc6'");                     // no moon behind it
game = game.replace(/px\('#cfc1a2',mx/g, "0&&px('#cfc1a2',mx");
game = swap(game, 't=0;cam=0', 't=29;cam=0');                                 // sunrise
game = swap(game, "if(!paused&&mode!=='over')step(d);draw()", "if(cam<215)step(d);else window.still=1;draw()");
game = swap(game, 'chart();', `chart();{const l=window.N||'1',z=5,mid=cols-47;
  text(l,Math.round(mid-wide(l)*z/2),4,GOLD,z,'#1d2a26');text('delivered',mid-35,31,PAPER,2,'#1d2a26')}`);

const page = (n, label) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>${label} delivered. Beat that.</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta property="og:type" content="website">
<meta property="og:title" content="${label} delivered. Beat that.">
<meta property="og:description" content="Drop presents down the chimneys. Three misses and you're out.">
<meta property="og:url" content="${HOME}s/${n}/">
<meta property="og:image" content="${HOME}s/${n}/card.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<style>html,body{height:100%;margin:0;background:#18302a;overflow:hidden}iframe{border:0;width:100%;height:100%;display:block}</style>
</head><body><iframe src="../../" title="Chimney run" allow="web-share; clipboard-write; autoplay"></iframe></body></html>
`;

(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1200, height: 630}});
  p.on('pageerror', e => { throw e; });
  await p.setContent(game);
  await p.addStyleTag({content: '#start{display:none!important}'});
  await p.waitForFunction(() => window.still);
  for (let n = 1; n <= MAX; n++) {
    const label = n === MAX ? n + '+' : String(n), dir = path.join(__dirname, 's', String(n));
    fs.mkdirSync(dir, {recursive: true});
    await p.evaluate(l => { window.N = l; return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }, label);
    await p.screenshot({path: path.join(dir, 'card.jpg'), type: 'jpeg', quality: 60});
    fs.writeFileSync(path.join(dir, 'index.html'), page(n, label));
  }
  await b.close();
})();
