// Service cards. Tint first (live since 2026-12-10), paint protection film is the only "coming soon". Order: what Brandon wants most first, "coming soon" last.
window.SERVICES = [
  { name: 'Window Tint',        line: 'Done at our shop. Call for pricing.',                        img: 'img/svc-tint2-card.webp', pos: '50% 80%', href: 'window-tint' },
  { name: 'Ceramic Coating',    line: 'Long-lasting paint protection from a System X certified installer.',            img: 'img/svc-ceramic2.webp', href: 'ceramic-coating' },
  { name: 'Full Detail',        line: 'Inside and out, top to bottom.',                             img: 'img/svc-full2.webp', href: 'full-detail' },
  { name: 'Interior Detail',    line: 'Deep clean for seats, carpets and every hard-to-reach spot.', img: 'img/svc-interior.webp', href: 'interior-detail' },
  { name: 'Exterior Detail',    line: 'Foam pre-wash, hand wash, wheels and a ceramic sealant.',            img: 'img/svc-exterior2.webp', href: 'exterior-detail' },
  { name: 'Wash & Wax',         line: 'Hand wash plus a premium wax for shine and protection.',     img: 'img/svc-wax2.webp', href: 'wash-and-wax' },
  { name: 'Aircraft Detailing', line: 'Call for pricing.',                                          img: 'img/svc-aircraft2.webp', href: 'aircraft-detailing' },
  { name: 'Boat Detailing',     line: 'Call for pricing.',                                          img: 'img/svc-boat.webp', href: 'boat-detailing' },
  { name: 'RV Detailing',       line: 'Outside wash and spray wax, $15 a foot.',                     img: 'img/work-airstream.webp', href: 'rv-detailing' },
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
    (s.img ? '<img src="' + s.img + '"' + (s.pos ? ' style="object-position: ' + s.pos + '"' : '') + ' alt="' + s.name.replace(/&/g, '&amp;') + ' by Top Notch in Chico, CA" loading="lazy">' : '') +
    (s.soon ? '<span class="badge">Coming soon</span>' : '') +
    '<h3>' + s.name + '</h3><p>' + s.line + '</p><span class="rule"></span></a>';
};

// Top bar, menu and footer, the same on every page. current = 'home' or 'services'.
window.renderChrome = function (current) {
  function cur(k) { return current === k ? ' aria-current="page"' : ''; }
  // dropdown order = three columns read top to bottom: tint / ceramic / film, then full / interior / exterior / wash, then aircraft / boat / RV (column breaks are set in site.css)
  var subOrder = ['Window Tint', 'Ceramic Coating', 'Paint Protection Film', 'Full Detail', 'Interior Detail', 'Exterior Detail', 'Wash & Wax', 'Aircraft Detailing', 'Boat Detailing', 'RV Detailing'];
  var sub = subOrder.map(function (n) { return window.SERVICES.filter(function (s) { return s.name === n; })[0]; }).map(function (s) { return '<a href="' + (s.href || 'services') + '">' + s.name + '</a>'; }).join('');
  document.getElementById('chrome-top').innerHTML =
    '<div class="topbar"><div><span>Chico, CA and nearby</span><span class="tb-hours">Mon to Fri, 8 am to 4 pm</span><span class="tb-ins">Licensed and Insured</span></div>' +
    '<a href="tel:+15305200070">Call or text (530) 520-0070</a></div>' +
    '<header class="menu"><a class="brand" href="/"><img src="img/logo.svg" alt="Top Notch Tint &amp; Detailing" width="464" height="212"></a>' +
    '<nav aria-label="Main"><a href="/"' + cur('home') + '>Home</a>' +
    '<div class="has-sub"><a href="services"' + cur('services') + '>Services</a>' +
    '<button class="sub-toggle" type="button" aria-expanded="false" aria-label="Show all services">+</button>' +
    '<div class="sub">' + sub + '<a class="all" href="services">All services</a></div></div>' +
    '<a href="pricing"' + cur('pricing') + '>Pricing</a><a href="our-work"' + cur('work') + '>Our Work</a><a href="reviews"' + cur('reviews') + '>Reviews</a><a href="service-area"' + cur('area') + '>Service Area</a></nav>' +
    '<a class="btn btn-red" href="tel:+15305200070">Call (530) 520-0070</a>' +
    '<button class="toggle" type="button" aria-expanded="false" aria-label="Open menu"><span></span><span></span><span></span></button></header>';
  document.getElementById('chrome-foot').outerHTML =
    '<footer class="foot"><div class="wrap"><div><a class="brand" href="/"><img src="img/logo.svg" alt="Top Notch Tint &amp; Detailing" width="464" height="212"></a>' +
    '<p class="blurb">Window tint and mobile detailing in Chico, CA and the towns around it. Licensed and insured. System X certified installer.</p></div>' +
    '<div><h4>Services</h4><ul>' + window.SERVICES.filter(function (s) { return !s.soon; }).map(function (s) { return '<li><a href="' + (s.href || 'services') + '">' + s.name + '</a></li>'; }).join('') + '</ul></div>' +
    '<div><h4>Contact</h4><ul><li><a href="tel:+15305200070">(530) 520-0070</a></li><li><a href="sms:+15305200070">Text us</a></li><li><a href="mailto:topnotchdetailing2024@gmail.com">Email us</a></li><li><a data-book href="https://book.housecallpro.com/book/Top-Notch-Tint--Detailing/06d90005c1b14ed7a25771aea8e80416?v2=true">Request an appointment</a></li><li><a href="https://www.facebook.com/profile.php?id=61556677089427" target="_blank" rel="noopener">Facebook</a></li></ul></div>' +
    '<div><h4>Hours</h4><ul><li>Monday to Friday</li><li>8 am to 4 pm</li></ul><h4 class="h-shop">Shop</h4><ul><li><a href="https://maps.app.goo.gl/XoSMFdUsTJ5Dq4W46" target="_blank" rel="noopener">8076 Co Rd 43<br>Glenn, CA 95943</a></li></ul></div></div>' +
    '<div class="foot-base"><span>© 2026 Top Notch Tint &amp; Detailing</span><a href="privacy">Privacy Policy</a></div>' +
    '<div class="cl-credit">Website built and managed by <a href="https://www.customleadz.com" target="_blank" rel="noopener">www.customleadz.com</a></div></footer>';
};

// Phone menu, the services dropdown inside it, section reveals, and the booking window.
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
  // Housecall Pro booking window (Brandon's embed code). Every link marked data-book opens it over the page.
  // If their script has not loaded, the link simply opens the booking page instead, so the button never dies.
  function loadBooking() {
    var h = document.createElement('script'); h.async = true;
    h.src = 'https://online-booking.housecallpro.com/script.js?token=06d90005c1b14ed7a25771aea8e80416&orgName=Top-Notch-Tint--Detailing';
    document.body.appendChild(h);
  }
  if (document.readyState === 'complete') loadBooking(); else window.addEventListener('load', loadBooking);
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-book]');
    if (!b || !window.HCPWidget || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); HCPWidget.openModal();
  });
};

// Pricing card with tabs. Used on the home page and the pricing page. pricing#ceramic (etc.) opens on that tab.
window.PACKAGES = [
    { name: 'Window Tint', quote: true, img: 'img/svc-tint2.webp', pos: '50% 85%',
      lead: 'Window tint is done at our shop. Call or text with your vehicle and we will give you a price.',
      fine: 'Tint is priced by vehicle. Our shop is at 8076 Co Rd 43, Glenn.',
      groups: [['', ['Cars, trucks and SUVs', 'Done at our shop', 'Price by phone or text']]] },
    { name: 'Ceramic Coating', quote: true, img: 'img/svc-ceramic2.webp',
      lead: 'Long-lasting paint protection and a deep, glossy finish. The coating repels water, dirt and road grime and makes washing easier.',
      fine: 'Priced by vehicle size, paint condition and the coating you pick. Done at our shop, 8076 Co Rd 43, Glenn.',
      groups: [['', ['Thorough exterior hand wash', 'Paint decontamination', 'Clay bar treatment as needed', 'Surface preparation', 'Professional ceramic coating application', 'Final inspection']]] },
    { name: 'Full Detail', price: '$250', img: 'img/svc-full2.webp',
      lead: 'A complete interior and exterior detail that leaves your vehicle clean and protected inside and out.',
      fine: 'Coupe or sedan $250. Small SUV, crossover or small truck $300. Truck or large SUV $350.',
      groups: [['Interior', ['Thorough interior vacuuming', 'Carpet and floor mat cleaning', 'Seat cleaning', 'Dashboard and center console cleaning', 'Door panels and trim cleaning', 'Cup holders and interior compartments', 'Interior window cleaning', 'Hard-to-reach areas', 'Interior surface protection']],
               ['Exterior', ['Foam cannon pre-wash', 'Thorough hand wash', 'Wheel and tire cleaning', 'Bug and road grime removal', 'Door jamb cleaning', 'Exterior window cleaning', 'Microfiber hand drying', 'Ceramic sealant for shine and protection']]] },
    { name: 'Interior Detail', price: '$185', label: 'Any vehicle size', img: 'img/svc-interior.webp',
      lead: 'A deep clean that removes built-up dirt, dust and everyday grime, with a seat shampoo or leather conditioning included.',
      fine: 'Same price for any vehicle size. Heavy pet hair removal and carpet shampoo are extra.',
      groups: [['', ['Thorough vacuuming of carpets, seats and floor mats', 'Seat shampoo or leather conditioning', 'Minor stain removal', 'Dashboard, center console and door panels', 'Cup holders, vents and hard-to-reach areas', 'Interior glass cleaning', 'Cleaning and conditioning of interior surfaces', 'Door jamb cleaning', 'Final touch-up']]] },
    { name: 'Exterior Detail', price: '$130', img: 'img/svc-exterior2.webp',
      lead: 'A thorough exterior clean with professional-grade products.',
      fine: 'Sedan or coupe $130. Mid-size SUV or small truck $150. Large SUV or large truck $170.',
      groups: [['', ['Foam cannon pre-wash', 'Thorough hand wash', 'Wheel and tire cleaning', 'Bug and road grime removal', 'Exterior window cleaning', 'Door jamb cleaning', 'Trim restoration and tire dressing', 'Microfiber hand drying', 'Ceramic sealant for lasting shine']]] },
    { name: 'Wash & Wax', price: '$199', img: 'img/svc-wax2.webp',
      lead: 'A deep exterior clean plus a layer of wax to add shine and help protect the paint.',
      fine: 'Final price depends on vehicle size and condition.',
      groups: [['', ['Thorough exterior hand wash', 'Foam cannon pre-soak', 'Wheel and tire cleaning', 'Bug and road grime removal', 'Exterior window cleaning', 'Door jamb cleaning', 'Hand drying with microfiber towels', 'Premium wax for shine and paint protection']]] },
    { name: 'RV Detailing', price: '$15', label: 'Per foot', img: 'img/work-airstream.webp',
      lead: 'An outside wash and wax for motorhomes, campers and travel trailers.',
      fine: 'A 20 foot RV is $300, a 30 foot is $450 and a 40 foot is $600.',
      groups: [['', ['Full wash of the sides and roof', 'Wheel cleaning', 'Tire and trim dressing', '6 month ceramic spray wax']]] },
    { name: 'Boats & Aircraft', quote: true, img: 'img/svc-aircraft2.webp',
      lead: 'Every boat and aircraft is different, so we price each one. Call or text, and send a few photos if you can.',
      fine: 'Priced by size and condition.',
      groups: [['', ['Boat detailing', 'Aircraft detailing', 'Photos help us price it faster']]] }
  ];
window.packageHTML = function (p) {
  return (
        '<div><h3>' + p.name + '</h3><p class="lead">' + p.lead + '</p>' +
        '<div class="groups' + (p.groups.length === 1 ? ' one' : '') + '">' + p.groups.map(function (g) {
          return '<div>' + (g[0] ? '<h4>' + g[0] + '</h4>' : '') + '<ul>' + g[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
        }).join('') + '</div></div>' +
        '<div class="pside"><div class="price">' + (p.quote ? '<small>Pricing</small><b class="call">Call for pricing</b>' : '<small>' + (p.label || 'Starting at') + '</small><b>' + p.price + '</b>') + '</div>' +
        (p.img ? '<div class="pshot"><img src="' + p.img + '"' + (p.pos ? ' style="object-position: ' + p.pos + '"' : '') + ' alt="' + p.name.replace(/&/g, '&amp;') + ' by Top Notch in Chico, CA"></div>' : '<div class="pshot slot"></div>') +
        '<a class="btn btn-red" href="tel:+15305200070">Call (530) 520-0070</a>' + '<a class="btn btn-ghost" data-book href="https://book.housecallpro.com/book/Top-Notch-Tint--Detailing/06d90005c1b14ed7a25771aea8e80416?v2=true">Request an Appointment</a>' + '<p class="fine">' + p.fine + '</p></div>');
};
window.priceTilesHTML = function () {
    // Phones: no tabs and no long card. A grid of price boxes, each one opens that service's own page.
    var tiles = [['Window Tint', '', 'window-tint'], ['Ceramic Coating', '', 'ceramic-coating'], ['Full Detail', '$250', 'full-detail'], ['Interior Detail', '$185', 'interior-detail', 'Any vehicle size'],
                 ['Exterior Detail', '$130', 'exterior-detail'], ['Wash & Wax', '$199', 'wash-and-wax'], ['Aircraft Detailing', '', 'aircraft-detailing'], ['Boat Detailing', '', 'boat-detailing'], ['RV Detailing', '$15/ft', 'rv-detailing', 'Per foot']];
    return tiles.map(function (t) {
      return '<a class="ptile" href="' + t[2] + '"><span class="n">' + t[0].replace('&', '&amp;') + '<em>Tap to see service</em></span>' +
        (t[1] ? '<small>' + (t[3] || 'Starting at') + '</small><b>' + t[1] + '</b>' : '<small>Pricing</small><b class="call">Call for pricing</b>') + '<i>See details</i></a>';
    }).join('');
};
window.initPricing = function () {
    var slugs = ['tint', 'ceramic', 'full', 'interior', 'exterior', 'wax', 'rv', 'boats-aircraft'];
    var tabs = document.getElementById('ptabs'), card = document.getElementById('pcard');
    tabs.innerHTML = PACKAGES.map(function (p, i) { return '<button type="button" role="tab" data-i="' + i + '">' + p.name + '</button>'; }).join('');
    function show(i) {
      var p = PACKAGES[i];
      [].forEach.call(tabs.children, function (b, n) { b.setAttribute('aria-selected', n === i ? 'true' : 'false'); });
      card.innerHTML = packageHTML(p);
      card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
    }
    // The phone price boxes are already in the page (tools/prerender.js); build them only if they are missing.
    if (!card.parentNode.querySelector('.plist')) {
      var list = document.createElement('div'); list.className = 'plist'; list.innerHTML = priceTilesHTML();
      card.parentNode.insertBefore(list, tabs);
    }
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
  document.getElementById('area').innerHTML = "<div class=\"wrap area rv\">\n      <div>\n        <span class=\"eyebrow\">Service area</span>\n        <%TAG% class=\"display\">%TITLE%</%TAG%>\n        <p class=\"area-note\">Mobile detailing comes to you in these towns and the areas around them.</p>\n        <ul class=\"townlist\"><li class=\"home\">Chico</li><li>Durham</li><li>Paradise</li><li>Oroville</li><li>Hamilton City</li><li>Gridley</li><li>Willows</li><li>Colusa</li></ul>\n        <a class=\"btn btn-red\" href=\"tel:+15305200070\">Call (530) 520-0070</a>\n      </div>\n      <div class=\"areamap\">\n        <svg viewBox=\"0 0 600 640\" role=\"img\" aria-label=\"Map of the towns we serve around Chico, California\">\n          <g class=\"rings\"><circle cx=\"325\" cy=\"103\" r=\"110\"/><circle cx=\"325\" cy=\"103\" r=\"230\"/><circle cx=\"325\" cy=\"103\" r=\"350\"/><circle cx=\"325\" cy=\"103\" r=\"470\"/></g>\n          <g class=\"spokes\"><line x1=\"325\" y1=\"103\" x2=\"206\" y2=\"90\"/><line x1=\"325\" y1=\"103\" x2=\"471\" y2=\"76\"/><line x1=\"325\" y1=\"103\" x2=\"303\" y2=\"175\"/><line x1=\"325\" y1=\"103\" x2=\"83\" y2=\"283\"/><line x1=\"325\" y1=\"103\" x2=\"516\" y2=\"292\"/><line x1=\"325\" y1=\"103\" x2=\"423\" y2=\"424\"/><line x1=\"325\" y1=\"103\" x2=\"208\" y2=\"555\"/></g>\n          <g class=\"dots\"><circle cx=\"206\" cy=\"90\" r=\"5\"/><circle cx=\"471\" cy=\"76\" r=\"5\"/><circle cx=\"303\" cy=\"175\" r=\"5\"/><circle cx=\"83\" cy=\"283\" r=\"5\"/><circle cx=\"516\" cy=\"292\" r=\"5\"/><circle cx=\"423\" cy=\"424\" r=\"5\"/><circle cx=\"208\" cy=\"555\" r=\"5\"/></g>\n          <circle class=\"pulse\" cx=\"325\" cy=\"103\" r=\"16\"/><circle class=\"homedot\" cx=\"325\" cy=\"103\" r=\"8\"/>\n          <g class=\"labels\"><text x=\"325\" y=\"81\" text-anchor=\"middle\" class=\"home\">Chico</text><text x=\"190\" y=\"96\" text-anchor=\"end\">Hamilton City</text><text x=\"487\" y=\"82\" text-anchor=\"start\">Paradise</text><text x=\"287\" y=\"181\" text-anchor=\"end\">Durham</text><text x=\"77\" y=\"317\" text-anchor=\"start\">Willows</text><text x=\"524\" y=\"326\" text-anchor=\"end\">Oroville</text><text x=\"439\" y=\"430\" text-anchor=\"start\">Gridley</text><text x=\"224\" y=\"561\" text-anchor=\"start\">Colusa</text></g>\n        </svg>\n      </div>\n    </div>".replace(/%TAG%/g, tag).replace('%TITLE%', title);
};

// Job photos for the Our Work page. Only Brandon's own photos; plates and tail numbers are already blurred in these files.
window.WORK = [
  { img: 'img/hero-a1.webp', alt: 'Black Ferrari in a driveway after a detail', cap: 'Full detail', wide: true },
  { img: 'img/svc-ceramic2.webp', alt: 'Black hot rod after a ceramic coating', cap: 'Ceramic coating' },
  { img: 'img/svc-full2.webp', alt: 'Matte black Tesla after a full detail', cap: 'Full detail' },
  { img: 'img/svc-interior.webp', alt: 'Clean cream leather interior', cap: 'Interior detail' },
  { img: 'img/svc-exterior2.webp', alt: 'White Range Rover after an exterior detail', cap: 'Exterior detail' },
  { img: 'img/svc-wax2.webp', alt: 'White Ford truck after a wash and wax', cap: 'Wash and wax' },
  { img: 'img/svc-aircraft2.webp', alt: 'Beechcraft airplane after a detail', cap: 'Aircraft' },
  { img: 'img/svc-boat.webp', alt: 'Centurion boat on a trailer after a detail', cap: 'Boat' },
  { img: 'img/work-hotrod-side.webp', alt: 'Black 1932 hot rod from the side', cap: 'Hot rod', wide: true },
  { img: 'img/work-moto-black.webp', alt: 'Black Harley-Davidson after a detail', cap: 'Harley-Davidson' },
  { img: 'img/work-int-mercedes.webp', alt: 'Clean white Mercedes interior', cap: 'Mercedes interior' },
  { img: 'img/work-trx.webp', alt: 'Black RAM TRX after a detail', cap: 'RAM TRX' },
  { img: 'img/work-ferrari-rear.webp', alt: 'Back of the black Ferrari', cap: 'Ferrari' },
  { img: 'img/work-semi2.webp', alt: 'Dark blue semi truck after a detail', cap: 'Semi truck', wide: true },
  { img: 'img/work-jeep-white.webp', alt: 'White lifted Jeep after a detail', cap: 'Jeep' },
  { img: 'img/work-int-rangerover.webp', alt: 'Clean tan Range Rover interior', cap: 'Range Rover interior' },
  { img: 'img/work-plane-hangar.webp', alt: 'Beechcraft in a hangar after a detail', cap: 'Aircraft', wide: true },
  { img: 'img/work-gmc-black.webp', alt: 'Black GMC truck after a detail', cap: 'GMC' },
  { img: 'img/work-moto-grey.webp', alt: 'Grey Harley-Davidson after a detail', cap: 'Harley-Davidson' },
  { img: 'img/work-superduty.webp', alt: 'Silver Ford Super Duty after a detail', cap: 'Super Duty' },
  { img: 'img/work-jeep.webp', alt: 'Black Jeep Wrangler after a detail', cap: 'Jeep' },
  { img: 'img/work-rangerover-black.webp', alt: 'Black Range Rover after a detail', cap: 'Range Rover' },
  { img: 'img/work-trailer-before.webp', alt: 'Trailer floor before cleaning', cap: 'Before' },
  { img: 'img/work-trailer-after.webp', alt: 'Trailer floor after cleaning', cap: 'After' },
  { img: 'img/work-gmc-white.webp', alt: 'White GMC truck after a detail', cap: 'GMC' },
  { img: 'img/work-mercedes-front.webp', alt: 'White Mercedes after a detail', cap: 'Mercedes' },
  { img: 'img/work-airstream.webp', alt: 'Airstream camper after a detail', cap: 'Airstream' },
  { img: 'img/work-horse-trailer.webp', alt: 'Horse trailer after a detail', cap: 'Horse trailer', wide: true },
  { img: 'img/work-tesla-white.webp', alt: 'White Tesla after a detail', cap: 'Tesla' },
  { img: 'img/work-int-gmc.webp', alt: 'Clean GMC truck interior', cap: 'GMC interior' },
  { img: 'img/work-hotrod-front.webp', alt: 'Front of the hot rod', cap: 'Hot rod' },
  { img: 'img/work-mercedes.webp', alt: 'White Mercedes sedan after a detail', cap: 'Mercedes' },
  { img: 'img/work-int-expedition.webp', alt: 'Clean cream back seats', cap: 'Interior' }
];

window.workHTML = function () {
  return WORK.map(function (w) { return '<figure' + (w.wide ? ' class="wide"' : '') + '><img src="' + w.img + '" alt="' + w.alt + '" loading="lazy"></figure>'; }).join('');
};
window.reviewsHTML = function () {
  return REVIEWS.map(function (r) { return '<article class="rev"><div class="stars" aria-hidden="true">★★★★★</div><p>' + r.text + '</p><footer>' + r.name + '<small>Google review</small></footer></article>'; }).join('');
};
