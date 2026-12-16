// Writes the menu, footer, service cards, prices, photos and reviews from shared.js straight into the HTML,
// so Google can read them without running scripts. RUN AFTER EVERY CHANGE TO shared.js:  node tools/prerender.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const els = {};
const ctx = { document: { getElementById: id => els[id] || (els[id] = {}), querySelector: () => null } };
ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'shared.js'), 'utf8'), ctx);
const skip = ['fb-cover.html', 'share-image.html'];
for (const f of fs.readdirSync(root).filter(f => f.endsWith('.html') && !skip.includes(f))) {
  let s = fs.readFileSync(path.join(root, f), 'utf8');
  const put = (id, html) => {
    const re = new RegExp('(<(\\w+)[^>]*\\bid="' + id + '"[^>]*>)(?:<!--pre-->[\\s\\S]*?<!--/pre-->)?(</\\2>)');
    if (!re.test(s)) throw new Error(f + ': no empty #' + id);
    s = s.replace(re, (m, a, t, c) => a + '<!--pre-->' + html + '<!--/pre-->' + c);
  };
  const has = id => s.includes('id="' + id + '"');
  ctx.renderChrome(s.match(/renderChrome\('(\w*)'\)/)[1]);
  put('chrome-top', els['chrome-top'].innerHTML);
  put('chrome-foot', els['chrome-foot'].outerHTML);
  if (has('area')) { const a = s.match(/renderArea\('(\w+)', '([^']+)'\)/); ctx.renderArea(a[1], a[2]); put('area', els.area.innerHTML); }
  if (has('track')) put('track', ctx.SERVICES.map(ctx.cardHTML).join(''));
  if (has('grid')) put('grid', ctx.SERVICES.map(ctx.cardHTML).join(''));
  if (has('workgrid')) put('workgrid', ctx.workHTML());
  if (has('revwall')) put('revwall', ctx.reviewsHTML());
  if (has('pcard')) {
    put('pcard', ctx.packageHTML(ctx.PACKAGES[2]));
    s = s.replace(/ *<div class="plist"><!--pre-->[\s\S]*?<!--\/pre--><\/div>\n/, '');
    s = s.replace(/( *)<div class="tabs"/, (m, sp) => sp + '<div class="plist"><!--pre-->' + ctx.priceTilesHTML() + '<!--/pre--></div>\n' + m);
  }
  fs.writeFileSync(path.join(root, f), s);
  console.log('ok', f);
}
