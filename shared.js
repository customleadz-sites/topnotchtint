// Service cards. Tint first (live since 2026-12-10), paint protection film is the only "coming soon". Order: what Brandon wants most first, "coming soon" last.
window.SERVICES = [
  { name: 'Window Tint',        line: 'Done at our shop. Call for pricing.',                        img: '', href: 'window-tint' },
  { name: 'Ceramic Coating',    line: 'Long-lasting paint protection and a deep gloss.',            img: 'img/svc-ceramic2.jpg', href: 'ceramic-coating' },
  { name: 'Full Detail',        line: 'Inside and out, top to bottom.',                             img: 'img/svc-full2.jpg', href: 'full-detail' },
  { name: 'Interior Detail',    line: 'Deep clean for seats, carpets and every hard-to-reach spot.', img: 'img/svc-interior.jpg', href: 'interior-detail' },
  { name: 'Exterior Detail',    line: 'Foam pre-wash, hand wash, wheels and spray wax.',            img: 'img/svc-exterior2.jpg', href: 'exterior-detail' },
  { name: 'Wash & Wax',         line: 'Hand wash plus a premium wax for shine and protection.',     img: 'img/svc-wax2.jpg', href: 'wash-and-wax' },
  { name: 'Aircraft Detailing', line: 'Call for pricing.',                                          img: 'img/svc-aircraft2.jpg', href: 'aircraft-detailing' },
  { name: 'Boat Detailing',     line: 'Call for pricing.',                                          img: 'img/svc-boat.jpg', href: 'boat-detailing' },
  { name: 'Paint Protection Film', line: 'Clear film that guards against rock chips.',              img: '', soon: true, href: 'paint-protection-film' }
];

window.buildSlider = function (trackSel, render) {
  var track = document.querySelector(trackSel);
  track.innerHTML = window.SERVICES.map(function (s, i) {
    return render(s, ('0' + (i + 1)).slice(-2));
  }).join('');
  function step(dir) {
    var card = track.querySelector('[data-card]');
    var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: 'smooth' });
  }
  var prev = document.querySelector('[data-prev]'), next = document.querySelector('[data-next]');
  prev.addEventListener('click', function () { step(-1); });
  next.addEventListener('click', function () { step(1); });
  function sync() {
    prev.disabled = track.scrollLeft < 8;
    next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 8;
  }
  // sideways trackpad swipes still move the row; up and down is left to the page
  track.addEventListener('wheel', function (e) {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); track.scrollLeft += e.deltaX; }
  }, { passive: false });
  track.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
};

// One service card. Used by the home page slider and the services page grid.
// Only Full Detail has its own page so far; the rest point at the pricing card on the home page until their pages are built.
window.cardHTML = function (s) {
  var cls = 'card' + (s.img ? '' : ' empty') + (s.soon ? ' soon' : '');
  return '<a href="' + (s.href || 'pricing') + '" data-card class="' + cls + '">' +
    (s.img ? '<img src="' + s.img + '" alt="" loading="lazy">' : '<span class="slot-note">Photo coming</span>') +
    (s.soon ? '<span class="badge">Coming soon</span>' : '') +
    '<h3>' + s.name + '</h3><p>' + s.line + '</p><span class="rule"></span></a>';
};

// Top bar, menu and footer, the same on every page. current = 'home' or 'services'.
window.renderChrome = function (current) {
  function cur(k) { return current === k ? ' aria-current="page"' : ''; }
  // dropdown order = three columns read top to bottom: tint / ceramic / film, then full / interior / exterior, then wash / aircraft / boat
  var subOrder = ['Window Tint', 'Ceramic Coating', 'Paint Protection Film', 'Full Detail', 'Interior Detail', 'Exterior Detail', 'Wash & Wax', 'Aircraft Detailing', 'Boat Detailing'];
  var sub = subOrder.map(function (n) { return window.SERVICES.filter(function (s) { return s.name === n; })[0]; }).map(function (s) { return '<a href="' + (s.href || 'services') + '">' + s.name + '</a>'; }).join('');
  document.getElementById('chrome-top').innerHTML =
    '<div class="topbar"><div><span>Chico, CA and nearby</span><span class="tb-hours">Mon to Fri, 8 am to 4 pm</span><span class="tb-ins">Insured</span></div>' +
    '<a href="tel:+15304291225">Call or text (530) 429-1225</a></div>' +
    '<header class="menu"><a class="brand" href="a1"><img src="img/logo.svg" alt="Top Notch Tint &amp; Detailing" width="464" height="212"></a>' +
    '<nav aria-label="Main"><a href="a1"' + cur('home') + '>Home</a>' +
    '<div class="has-sub"><a href="services"' + cur('services') + '>Services</a>' +
    '<button class="sub-toggle" type="button" aria-expanded="false" aria-label="Show all services">+</button>' +
    '<div class="sub">' + sub + '<a class="all" href="services">All services</a></div></div>' +
    '<a href="pricing"' + cur('pricing') + '>Pricing</a><a href="our-work"' + cur('work') + '>Our Work</a><a href="reviews"' + cur('reviews') + '>Reviews</a><a href="service-area"' + cur('area') + '>Service Area</a></nav>' +
    '<a class="btn btn-red" href="tel:+15304291225">Call (530) 429-1225</a>' +
    '<button class="toggle" type="button" aria-expanded="false" aria-label="Open menu"><span></span><span></span><span></span></button></header>';
  document.getElementById('chrome-foot').outerHTML =
    '<footer class="foot"><div class="wrap"><div><a class="brand" href="a1"><img src="img/logo.svg" alt="Top Notch Tint &amp; Detailing" width="464" height="212"></a>' +
    '<p class="blurb">Window tint and mobile detailing in Chico, CA and the towns around it. Insured.</p></div>' +
    '<div><h4>Services</h4><ul>' + window.SERVICES.filter(function (s) { return !s.soon; }).map(function (s) { return '<li><a href="' + (s.href || 'services') + '">' + s.name + '</a></li>'; }).join('') + '</ul></div>' +
    '<div><h4>Contact</h4><ul><li><a href="tel:+15304291225">(530) 429-1225</a></li><li><a href="sms:+15304291225">Text us</a></li><li><a href="mailto:topnotchdetailing2024@gmail.com">Email us</a></li><li><a href="a1#quote">Get a quote</a></li></ul></div>' +
    '<div><h4>Hours</h4><ul><li>Monday to Friday</li><li>8 am to 4 pm</li><li>Chico, CA</li></ul></div></div>' +
    '<div class="foot-base"><span>© 2026 Top Notch Tint &amp; Detailing</span><a href="privacy">Privacy Policy</a></div>' +
    '<div class="cl-credit">Website built and managed by <a href="https://www.customleadz.com" target="_blank" rel="noopener">www.customleadz.com</a></div></footer>';
};

// Phone menu, the services dropdown inside it, section reveals, and the (not yet connected) quote form.
window.initPage = function () {
  var m = document.querySelector('.menu'), t = document.querySelector('.toggle');
  t.addEventListener('click', function () { var o = m.classList.toggle('open'); t.setAttribute('aria-expanded', o); });
  var hs = m.querySelector('.has-sub'), st = m.querySelector('.sub-toggle');
  st.addEventListener('click', function () { var o = hs.classList.toggle('open'); st.setAttribute('aria-expanded', o); });
  m.querySelector('nav').addEventListener('click', function (e) { if (e.target.tagName === 'A') { m.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); } });
  // Both header bars slide away when scrolling down and come back as soon as the visitor scrolls up.
  var ct = document.getElementById('chrome-top'), ly = window.pageYOffset;
  window.addEventListener('scroll', function () {
    var y = window.pageYOffset;
    if (m.classList.contains('open')) { ly = y; return; }
    if (y > ly + 6 && y > 160) ct.classList.add('hide');
    else if (y < ly - 6 || y < 160) ct.classList.remove('hide');
    ly = y;
  }, { passive: true });
  var els = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) { [].forEach.call(els, function (e) { e.classList.add('in'); }); }
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    [].forEach.call(els, function (e) { io.observe(e); });
  }
  var f = document.getElementById('qform');
  if (f) f.addEventListener('submit', function (e) { e.preventDefault(); document.getElementById('qmsg').textContent = 'Preview only. The form is not connected yet.'; });
};

// Pricing card with tabs. Used on the home page and the pricing page. pricing#ceramic (etc.) opens on that tab.
window.PACKAGES = [
    { name: 'Window Tint', quote: true, img: '',
      lead: 'Window tint is done at our shop. Call or text with your vehicle and we will give you a price.',
      fine: 'Tint is priced by vehicle. Shop address coming soon.',
      groups: [['', ['Cars, trucks and SUVs', 'Done at our shop', 'Price by phone or text']]] },
    { name: 'Ceramic Coating', price: '$699', img: 'img/svc-ceramic2.jpg',
      lead: 'Long-lasting paint protection and a deep, glossy finish. The coating repels water, dirt and road grime and makes washing easier.',
      fine: 'Final price depends on vehicle size, paint condition and the coating you pick.',
      groups: [['', ['Thorough exterior hand wash', 'Paint decontamination', 'Clay bar treatment as needed', 'Surface preparation', 'Professional ceramic coating application', 'Final inspection']]] },
    { name: 'Full Detail', price: '$299', img: 'img/svc-full2.jpg',
      lead: 'A complete interior and exterior detail that leaves your vehicle clean and protected inside and out.',
      fine: 'Final price depends on vehicle size, condition and cleaning needs.',
      groups: [['Interior', ['Thorough interior vacuuming', 'Carpet and floor mat cleaning', 'Seat cleaning', 'Carpet and upholstery cleaning as needed', 'Dashboard and center console cleaning', 'Door panels and trim cleaning', 'Cup holders and interior compartments', 'Interior window cleaning', 'Hard-to-reach areas', 'Interior surface protection']],
               ['Exterior', ['Foam cannon pre-wash', 'Thorough hand wash', 'Wheel and tire cleaning', 'Bug and road grime removal', 'Door jamb cleaning', 'Exterior window cleaning', 'Microfiber hand drying', 'Protective wax for added shine']]] },
    { name: 'Interior Detail', price: '$199', img: 'img/svc-interior.jpg',
      lead: 'A deep clean that removes built-up dirt, dust, stains and everyday grime.',
      fine: 'Final price depends on vehicle size and condition.',
      groups: [['', ['Thorough vacuuming of carpets, seats and floor mats', 'Deep cleaning of carpets and upholstery', 'Dashboard, center console and door panels', 'Cup holders, vents and hard-to-reach areas', 'Interior glass cleaning', 'Cleaning and conditioning of interior surfaces', 'Door jamb cleaning', 'Final touch-up']]] },
    { name: 'Exterior Detail', price: '$149', img: 'img/svc-exterior2.jpg',
      lead: 'A thorough exterior clean with professional-grade products.',
      fine: 'Final price depends on vehicle size and condition.',
      groups: [['', ['Foam cannon pre-wash', 'Thorough hand wash', 'Wheel and tire cleaning', 'Bug and road grime removal', 'Exterior window cleaning', 'Door jamb cleaning', 'Microfiber hand drying', 'Protective spray wax for added shine']]] },
    { name: 'Wash & Wax', price: '$199', img: 'img/svc-wax2.jpg',
      lead: 'A deep exterior clean plus a layer of wax to add shine and help protect the paint.',
      fine: 'Final price depends on vehicle size and condition.',
      groups: [['', ['Thorough exterior hand wash', 'Foam cannon pre-soak', 'Wheel and tire cleaning', 'Bug and road grime removal', 'Exterior window cleaning', 'Door jamb cleaning', 'Hand drying with microfiber towels', 'Premium wax for shine and paint protection']]] },
    { name: 'Boats & Aircraft', quote: true, img: 'img/svc-aircraft2.jpg',
      lead: 'Every boat and aircraft is different, so we price each one. Call or text, and send a few photos if you can.',
      fine: 'Priced by size and condition.',
      groups: [['', ['Boat detailing', 'Aircraft detailing', 'Photos help us quote faster']]] }
  ];
window.initPricing = function () {
    var slugs = ['tint', 'ceramic', 'full', 'interior', 'exterior', 'wax', 'boats-aircraft'];
    var quoteHref = document.getElementById('quote') ? '#quote' : 'a1#quote';
    var tabs = document.getElementById('ptabs'), card = document.getElementById('pcard');
    tabs.innerHTML = PACKAGES.map(function (p, i) { return '<button type="button" role="tab" data-i="' + i + '">' + p.name + '</button>'; }).join('');
    function show(i) {
      var p = PACKAGES[i];
      [].forEach.call(tabs.children, function (b, n) { b.setAttribute('aria-selected', n === i ? 'true' : 'false'); });
      card.innerHTML =
        '<div><h3>' + p.name + '</h3><p class="lead">' + p.lead + '</p>' +
        '<div class="groups' + (p.groups.length === 1 ? ' one' : '') + '">' + p.groups.map(function (g) {
          return '<div>' + (g[0] ? '<h4>' + g[0] + '</h4>' : '') + '<ul>' + g[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
        }).join('') + '</div></div>' +
        '<div class="pside"><div class="price">' + (p.quote ? '<small>Pricing</small><b class="call">Call for pricing</b>' : '<small>Starting at</small><b>' + p.price + '</b>') + '</div>' +
        (p.img ? '<div class="pshot"><img src="' + p.img + '" alt=""></div>' : '<div class="pshot slot"><span>Photo coming</span></div>') +
        '<a class="btn btn-red" href="tel:+15304291225">Call (530) 429-1225</a>' + '<p class="fine">' + p.fine + '</p></div>';
      card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
    }
    // Phones: no tabs and no long card. A grid of price boxes, each one opens that service's own page.
    var tiles = [['Window Tint', '', 'window-tint'], ['Ceramic Coating', '$699', 'ceramic-coating'], ['Full Detail', '$299', 'full-detail'], ['Interior Detail', '$199', 'interior-detail'],
                 ['Exterior Detail', '$149', 'exterior-detail'], ['Wash & Wax', '$199', 'wash-and-wax'], ['Aircraft Detailing', '', 'aircraft-detailing'], ['Boat Detailing', '', 'boat-detailing']];
    var list = document.createElement('div'); list.className = 'plist';
    list.innerHTML = tiles.map(function (t) {
      return '<a class="ptile" href="' + t[2] + '"><span class="n">' + t[0].replace('&', '&amp;') + '<em>Tap to see service</em></span>' +
        (t[1] ? '<small>Starting at</small><b>' + t[1] + '</b>' : '<small>Pricing</small><b class="call">Call for pricing</b>') + '<i>See details</i></a>';
    }).join('');
    card.parentNode.insertBefore(list, tabs);
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(+b.dataset.i); });
    var start = slugs.indexOf(location.hash.slice(1));
    show(start < 0 ? 2 : start);
  };


// Google reviews, copied word for word from Kennedy's screenshots in assets/photos/reviews/ (2026-12-12). 11 shown: 12 of the 14 were in the screenshots, and Layne Friesen's was left off on Kennedy's word.
window.REVIEWS = [
  { name: 'John', text: 'Hard working, honest young man. Came out and detailed my ford excursion.. He wasn’t able to get all of the scratches out since some were past the paint but he gave me some recommendations.. came back later and had Brandon detail my interior. High quality work all the way around! 10/10 experience' },
  { name: 'Tod Pennel', text: 'Had Brandon do a full detail and ceramic coating on my Harley.. The end result was amazing ! I would highly recommend him to anyone' },
  { name: 'Bill Zuckerman', text: 'Had Brandon detail me very dirty cross trek.. came out looking brand new inside and out. Very impressed' },
  { name: 'Patricia Green', text: 'Brandon was prompt, detailed my very old vehicle. He did a good job, I will ask him to do it again.<br>Thank you Brandon!' },
  { name: 'Kimberly Wonder', text: 'So so happy with my detail of my car.' },
  { name: 'Darrel Unruh', text: 'Great job I recommend if you want a top notch job' },
  { name: 'Jaci Koehn', text: 'a good guy doing his best at what he loves.' },
  { name: 'Mitchell Koehn', text: 'He does an amazing job' },
  { name: 'Brady G', text: 'Very honest dude 🤝' },
  { name: 'Rylan Jantz', text: 'Thank you Brandon!' },
  { name: 'Jake Wiebe', text: 'Awesome job' }
];

// Service area block (town list + map). Used on the home page and the service area page.
window.renderArea = function (tag, title) {
  document.getElementById('area').innerHTML = "<div class=\"wrap area rv\">\n      <div>\n        <span class=\"eyebrow\">Service area</span>\n        <%TAG% class=\"display\">%TITLE%</%TAG%>\n        <p class=\"area-note\">Mobile detailing comes to you in these towns and the areas around them.</p>\n        <ul class=\"townlist\"><li class=\"home\">Chico</li><li>Durham</li><li>Paradise</li><li>Oroville</li><li>Hamilton City</li><li>Gridley</li><li>Willows</li><li>Colusa</li></ul>\n        <a class=\"btn btn-red\" href=\"tel:+15304291225\">Call (530) 429-1225</a>\n      </div>\n      <div class=\"areamap\">\n        <svg viewBox=\"0 0 600 640\" role=\"img\" aria-label=\"Map of the towns we serve around Chico, California\">\n          <g class=\"rings\"><circle cx=\"325\" cy=\"103\" r=\"110\"/><circle cx=\"325\" cy=\"103\" r=\"230\"/><circle cx=\"325\" cy=\"103\" r=\"350\"/><circle cx=\"325\" cy=\"103\" r=\"470\"/></g>\n          <g class=\"spokes\"><line x1=\"325\" y1=\"103\" x2=\"206\" y2=\"90\"/><line x1=\"325\" y1=\"103\" x2=\"471\" y2=\"76\"/><line x1=\"325\" y1=\"103\" x2=\"303\" y2=\"175\"/><line x1=\"325\" y1=\"103\" x2=\"83\" y2=\"283\"/><line x1=\"325\" y1=\"103\" x2=\"516\" y2=\"292\"/><line x1=\"325\" y1=\"103\" x2=\"423\" y2=\"424\"/><line x1=\"325\" y1=\"103\" x2=\"208\" y2=\"555\"/></g>\n          <g class=\"dots\"><circle cx=\"206\" cy=\"90\" r=\"5\"/><circle cx=\"471\" cy=\"76\" r=\"5\"/><circle cx=\"303\" cy=\"175\" r=\"5\"/><circle cx=\"83\" cy=\"283\" r=\"5\"/><circle cx=\"516\" cy=\"292\" r=\"5\"/><circle cx=\"423\" cy=\"424\" r=\"5\"/><circle cx=\"208\" cy=\"555\" r=\"5\"/></g>\n          <circle class=\"pulse\" cx=\"325\" cy=\"103\" r=\"16\"/><circle class=\"homedot\" cx=\"325\" cy=\"103\" r=\"8\"/>\n          <g class=\"labels\"><text x=\"325\" y=\"81\" text-anchor=\"middle\" class=\"home\">Chico</text><text x=\"190\" y=\"96\" text-anchor=\"end\">Hamilton City</text><text x=\"487\" y=\"82\" text-anchor=\"start\">Paradise</text><text x=\"287\" y=\"181\" text-anchor=\"end\">Durham</text><text x=\"77\" y=\"317\" text-anchor=\"start\">Willows</text><text x=\"524\" y=\"326\" text-anchor=\"end\">Oroville</text><text x=\"439\" y=\"430\" text-anchor=\"start\">Gridley</text><text x=\"224\" y=\"561\" text-anchor=\"start\">Colusa</text></g>\n        </svg>\n      </div>\n    </div>".replace(/%TAG%/g, tag).replace('%TITLE%', title);
};

// Job photos for the Our Work page. Only Brandon's own photos; plates and tail numbers are already blurred in these files.
window.WORK = [
  { img: 'img/hero-a1.jpg', alt: 'Black Ferrari in a driveway after a detail', cap: 'Full detail', wide: true },
  { img: 'img/svc-ceramic2.jpg', alt: 'Black hot rod after a ceramic coating', cap: 'Ceramic coating' },
  { img: 'img/svc-full2.jpg', alt: 'Matte black Tesla after a full detail', cap: 'Full detail' },
  { img: 'img/svc-interior.jpg', alt: 'Clean cream leather interior', cap: 'Interior detail' },
  { img: 'img/svc-exterior2.jpg', alt: 'White Range Rover after an exterior detail', cap: 'Exterior detail' },
  { img: 'img/svc-wax2.jpg', alt: 'White Ford truck after a wash and wax', cap: 'Wash and wax' },
  { img: 'img/svc-aircraft2.jpg', alt: 'Beechcraft airplane after a detail', cap: 'Aircraft' },
  { img: 'img/svc-boat.jpg', alt: 'Centurion boat on a trailer after a detail', cap: 'Boat' },
  { img: 'img/work-hotrod-side.jpg', alt: 'Black 1932 hot rod from the side', cap: 'Hot rod', wide: true },
  { img: 'img/work-moto-black.jpg', alt: 'Black Harley-Davidson after a detail', cap: 'Harley-Davidson' },
  { img: 'img/work-int-mercedes.jpg', alt: 'Clean white Mercedes interior', cap: 'Mercedes interior' },
  { img: 'img/work-semi.jpg', alt: 'Dark blue semi truck after a detail', cap: 'Semi truck', wide: true },
  { img: 'img/work-trx.jpg', alt: 'Black RAM TRX after a detail', cap: 'RAM TRX' },
  { img: 'img/work-ferrari-rear.jpg', alt: 'Back of the black Ferrari', cap: 'Ferrari' },
  { img: 'img/work-tractor.jpg', alt: 'John Deere tractor after a detail', cap: 'John Deere tractor', wide: true },
  { img: 'img/work-jeep-white.jpg', alt: 'White lifted Jeep after a detail', cap: 'Jeep' },
  { img: 'img/work-int-rangerover.jpg', alt: 'Clean tan Range Rover interior', cap: 'Range Rover interior' },
  { img: 'img/work-plane-hangar.jpg', alt: 'Beechcraft in a hangar after a detail', cap: 'Aircraft', wide: true },
  { img: 'img/work-gmc-black.jpg', alt: 'Black GMC truck after a detail', cap: 'GMC' },
  { img: 'img/work-moto-grey.jpg', alt: 'Grey Harley-Davidson after a detail', cap: 'Harley-Davidson' },
  { img: 'img/work-boat-red.jpg', alt: 'Red and white ski boat on its trailer', cap: 'Ski boat', wide: true },
  { img: 'img/work-superduty.jpg', alt: 'Silver Ford Super Duty after a detail', cap: 'Super Duty' },
  { img: 'img/work-int-ram.jpg', alt: 'Clean RAM truck interior', cap: 'RAM interior' },
  { img: 'img/work-tahoe.jpg', alt: 'Black Chevy Tahoe after a detail', cap: 'Tahoe', wide: true },
  { img: 'img/work-jeep.jpg', alt: 'Black Jeep Wrangler after a detail', cap: 'Jeep' },
  { img: 'img/work-rangerover-black.jpg', alt: 'Black Range Rover after a detail', cap: 'Range Rover' },
  { img: 'img/work-trailer-before.jpg', alt: 'Trailer floor before cleaning', cap: 'Before' },
  { img: 'img/work-trailer-after.jpg', alt: 'Trailer floor after cleaning', cap: 'After' },
  { img: 'img/work-gmc-white.jpg', alt: 'White GMC truck after a detail', cap: 'GMC' },
  { img: 'img/work-ford-blue.jpg', alt: 'Blue Ford Super Duty after a detail', cap: 'Ford', wide: true },
  { img: 'img/work-mercedes-front.jpg', alt: 'White Mercedes after a detail', cap: 'Mercedes' },
  { img: 'img/work-airstream.jpg', alt: 'Airstream camper after a detail', cap: 'Airstream' },
  { img: 'img/work-horse-trailer.jpg', alt: 'Horse trailer after a detail', cap: 'Horse trailer', wide: true },
  { img: 'img/work-tesla-white.jpg', alt: 'White Tesla after a detail', cap: 'Tesla' },
  { img: 'img/work-int-gmc.jpg', alt: 'Clean GMC truck interior', cap: 'GMC interior' },
  { img: 'img/work-hotrod-front.jpg', alt: 'Front of the hot rod', cap: 'Hot rod' },
  { img: 'img/work-mercedes.jpg', alt: 'White Mercedes sedan after a detail', cap: 'Mercedes' },
  { img: 'img/work-int-expedition.jpg', alt: 'Clean cream back seats', cap: 'Interior' }
];
