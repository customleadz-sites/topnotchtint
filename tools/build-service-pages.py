#!/usr/bin/env python3
"""Builds the service pages (all but full-detail.html, which is hand-made and is the design they copy).
Run once from design-preview/:  python3 tools/build-service-pages.py
After Kennedy starts editing the pages by hand, edit the HTML directly instead of re-running this."""
import html
E = html.escape
PHONE = '<a class="btn btn-ghost" href="tel:+15305200070">Call (530) 520-0070</a>'
MOBILE_FACTS = [('We come to you', 'your home or your work'), ('Our own water and power', 'all we need is a place to park'), ('Insured', 'your vehicle is covered'), ('Mon to Fri', '8 am to 4 pm')]
STEP1 = ('Call, text or send the form', 'Tell us what you drive and what shape it is in. We give you a price and set a day, Monday to Friday.')
STEP2 = ('We come to you', 'We pull up at your home or work with our own water and power. All we need is a place to park next to your vehicle.')
Q_WATER = ('Do you need water or power at my place?', 'No. We bring our own water and power. All we need is a place to park next to your vehicle.')
Q_BOOK = ('How do I book?', 'Call or text (530) 520-0070, or send the form below. We work Monday to Friday, 8 am to 4 pm.')
OTHERS = {
 'window-tint': ('Window Tint', 'Done at our shop.', 'Call for pricing'),
 'ceramic-coating': ('Ceramic Coating', 'Long-lasting paint protection and a deep gloss.', 'From $699'),
 'full-detail': ('Full Detail', 'Inside and out, top to bottom.', 'From $299'),
 'interior-detail': ('Interior Detail', 'Just the inside, deep cleaned.', 'From $199'),
 'exterior-detail': ('Exterior Detail', 'Foam pre-wash, hand wash, wheels and spray wax.', 'From $149'),
 'wash-and-wax': ('Wash & Wax', 'Hand wash plus a premium wax.', 'From $199'),
 'aircraft-detailing': ('Aircraft Detailing', 'Priced by the job.', 'Call for pricing'),
 'boat-detailing': ('Boat Detailing', 'Priced by the job.', 'Call for pricing'),
}
PAGES = [
 dict(slug='window-tint', name='Window Tint', eyebrow='Now offering', select='Window Tint',
  lead='Window tint for cars, trucks and SUVs, done at our shop. Call or text for a price on your vehicle.',
  price=None, img='', alt='', vert='Window tint',
  facts=[('Done at our shop', 'call or text to set a time'), ('Cars, trucks and SUVs', 'call about anything else'), ('Priced by vehicle', 'call or text for yours'), ('Mon to Fri', '8 am to 4 pm')],
  steps=[('Call or text', 'Tell us what you drive and which windows you want tinted. We give you a price.'), ('Pick a day', 'We set a time, Monday to Friday, 8 am to 4 pm.'), ('Bring it to the shop', 'We tint it at our shop and call you when it is ready.')],
  faq=[('How much does window tint cost?', 'Tint is priced by vehicle. Call or text (530) 520-0070 and we will give you a price.'), ('Where do you tint windows?', 'At our shop. Call or text and we will set a time.'), ('How do I book?', 'Call or text (530) 520-0070, or send the form below. We work Monday to Friday, 8 am to 4 pm.')],
  others=['ceramic-coating', 'full-detail', 'exterior-detail', 'wash-and-wax'], book='Book window tint'),
 dict(slug='ceramic-coating', name='Ceramic Coating', eyebrow='Mobile detailing', select='Ceramic Coating',
  lead='Long-lasting paint protection and a deep, glossy finish. The coating is a durable layer over your paint that helps repel water, dirt and road grime, and makes your vehicle easier to keep clean.',
  price='$699', img='img/svc-ceramic2.jpg', alt='Black 1932 hot rod with a deep gloss', vert='Deep gloss',
  facts=MOBILE_FACTS, incl_title='Everything in a ceramic coating', incl_head='Ceramic coating',
  fine='Final price depends on vehicle size, paint condition and coating selection.',
  groups=[('', ['Thorough exterior hand wash', 'Paint decontamination', 'Clay bar treatment as needed', 'Surface preparation', 'Professional ceramic coating application', 'Final inspection'])],
  steps=[STEP1, STEP2, ('Wash, prep, then coat', 'The paint is washed, decontaminated and prepped before the coating goes on, then we do a final inspection.')],
  work=[('work-hotrod-side.jpg', 'Black 1932 hot rod from the side', 'Hot rod', True), ('work-hotrod-front.jpg', 'Front of the hot rod', 'Hot rod', False), ('work-ferrari-side.jpg', 'Black Ferrari in a driveway', 'Ferrari', False)],
  review=('Had Brandon do a full detail and ceramic coating on my Harley.. The end result was amazing ! I would highly recommend him to anyone', 'Tod Pennel'),
  faq=[('What does a ceramic coating do?', 'It puts a durable, protective layer over your paint. It helps repel water, dirt and road grime, adds gloss, and makes the vehicle easier to keep clean.'), ('What changes the price?', 'Ceramic coatings start at $699. The final price depends on the size of your vehicle, the condition of the paint and the coating you choose.'), Q_WATER, Q_BOOK],
  others=['full-detail', 'exterior-detail', 'wash-and-wax', 'window-tint'], book='Book a ceramic coating'),
 dict(slug='interior-detail', name='Interior Detail', eyebrow='Mobile detailing', select='Interior Detail',
  lead='A deep clean for the inside of your vehicle. We remove built-up dirt, dust, stains and everyday grime, done at your home or work.',
  price='$199', img='img/svc-interior.jpg', alt='Clean cream leather interior', vert='Deep clean',
  facts=MOBILE_FACTS, incl_title='Everything in an interior detail', incl_head='Interior',
  fine='Final price depends on vehicle size and condition.',
  groups=[('', ['Thorough vacuuming of carpets, seats and floor mats', 'Deep cleaning of carpets and upholstery', 'Dashboard, center console and door panels', 'Cup holders, vents and hard-to-reach areas', 'Interior glass cleaning', 'Cleaning and conditioning of interior surfaces', 'Door jamb cleaning', 'Final touch-up'])],
  steps=[STEP1, STEP2, ('The inside gets a deep clean', 'Seats, carpets, dash, vents and glass. Bigger vehicles, or ones that need more work, take longer.')],
  work=[('work-int-mercedes.jpg', 'Clean white Mercedes interior', 'Mercedes', True), ('work-int-rangerover.jpg', 'Clean tan Range Rover interior', 'Range Rover', False), ('work-int-expedition.jpg', 'Clean cream back seats', 'Back seats', False)],
  review=('Brandon was prompt, detailed my very old vehicle. He did a good job, I will ask him to do it again.<br>Thank you Brandon!', 'Patricia Green'),
  faq=[('What changes the price?', 'Interior details start at $199. The final price depends on the size of your vehicle and its condition.'), Q_WATER, Q_BOOK],
  others=['full-detail', 'exterior-detail', 'wash-and-wax', 'ceramic-coating'], book='Book an interior detail'),
 dict(slug='exterior-detail', name='Exterior Detail', eyebrow='Mobile detailing', select='Exterior Detail',
  lead='A thorough exterior cleaning with professional-grade products, done at your home or work. Your vehicle is left clean and shiny.',
  price='$149', img='img/svc-exterior2.jpg', alt='White Range Rover in a driveway after an exterior detail', vert='Clean and shiny',
  facts=MOBILE_FACTS, incl_title='Everything in an exterior detail', incl_head='Exterior',
  fine='Final price depends on vehicle size and condition.',
  groups=[('', ['Foam cannon pre-wash', 'Thorough hand wash', 'Wheel and tire cleaning', 'Bug and road grime removal', 'Exterior window cleaning', 'Door jamb cleaning', 'Microfiber hand drying', 'Protective spray wax for added shine'])],
  steps=[STEP1, STEP2, ('Foam, hand wash, dry and wax', 'Bigger vehicles, or ones that need more work, take longer.')],
  work=[('work-superduty.jpg', 'Silver Ford Super Duty after a detail', 'Super Duty', True), ('work-jeep.jpg', 'Black Jeep Wrangler after a detail', 'Jeep', False), ('work-tesla-white.jpg', 'White Tesla after a detail', 'Tesla', False)],
  review=('Great job I recommend if you want a top notch job', 'Darrel Unruh'),
  faq=[('What changes the price?', 'Exterior details start at $149. The final price depends on the size of your vehicle and its condition.'), Q_WATER, Q_BOOK],
  others=['full-detail', 'interior-detail', 'wash-and-wax', 'ceramic-coating'], book='Book an exterior detail'),
 dict(slug='wash-and-wax', name='Wash & Wax', eyebrow='Mobile detailing', select='Wash & Wax',
  lead='A deep exterior clean plus a layer of premium wax that adds shine and helps protect the paint, done at your home or work.',
  price='$199', img='img/svc-wax2.jpg', alt='White Ford F-150 after a wash and wax', vert='Shine and protection',
  facts=MOBILE_FACTS, incl_title='Everything in a wash and wax', incl_head='Wash and wax',
  fine='Final price depends on vehicle size and condition.',
  groups=[('', ['Thorough exterior hand wash', 'Foam cannon pre-soak', 'Wheel and tire cleaning', 'Bug and road grime removal', 'Exterior window cleaning', 'Door jamb cleaning', 'Hand drying with microfiber towels', 'Premium wax for shine and paint protection'])],
  steps=[STEP1, STEP2, ('Wash, dry, then wax', 'Bigger vehicles, or ones that need more work, take longer.')],
  work=[('work-tahoe.jpg', 'Black Chevy Tahoe after a detail', 'Tahoe', True), ('work-f150.jpg', 'White Ford F-150 after a detail', 'F-150', False), ('work-mercedes.jpg', 'White Mercedes after a detail', 'Mercedes', False)],
  review=('So so happy with my detail of my car.', 'Kimberly Wonder'),
  faq=[('What changes the price?', 'Wash and wax starts at $199. The final price depends on the size of your vehicle and its condition.'), Q_WATER, Q_BOOK],
  others=['full-detail', 'exterior-detail', 'interior-detail', 'ceramic-coating'], book='Book a wash and wax'),
 dict(slug='aircraft-detailing', name='Aircraft Detailing', eyebrow='Mobile detailing', select='Boat or Aircraft',
  lead='We detail aircraft as well as cars and trucks. Every plane is different, so aircraft are priced by the job.',
  price=None, img='img/svc-aircraft2.jpg', alt='Beechcraft airplane after a detail', vert='Priced by the job',
  facts=[('Call for pricing', 'priced by the job'), ('Our own water and power', 'we bring what we need'), ('Insured', 'your aircraft is covered'), ('Mon to Fri', '8 am to 4 pm')],
  steps=[('Call or text', 'Tell us what you fly and where it is kept.'), ('We give you a price', 'Aircraft are priced by the job, and we set a day, Monday to Friday.'), ('We come to you', 'We bring our own water and power.')],
  work=[('work-plane-hangar.jpg', 'Beechcraft in a hangar after a detail', 'In the hangar', True), ('work-plane-front.jpg', 'Front of the Beechcraft', 'Beechcraft', False), ('work-plane-ramp.jpg', 'Beechcraft on the ramp', 'On the ramp', False)],
  faq=[('How much does aircraft detailing cost?', 'Aircraft are priced by the job. Call or text (530) 520-0070 and tell us what you fly.'), Q_BOOK],
  others=['boat-detailing', 'full-detail', 'ceramic-coating', 'window-tint'], book='Book an aircraft detail'),
 dict(slug='boat-detailing', name='Boat Detailing', eyebrow='Mobile detailing', select='Boat or Aircraft',
  lead='We detail boats as well as cars and trucks. Every boat is different, so boats are priced by the job.',
  price=None, img='img/svc-boat.jpg', alt='Blue and black Centurion boat on its trailer after a detail', vert='Priced by the job',
  facts=[('Call for pricing', 'priced by the job'), ('Our own water and power', 'we bring what we need'), ('Insured', 'your boat is covered'), ('Mon to Fri', '8 am to 4 pm')],
  steps=[('Call or text', 'Tell us what kind of boat it is and where it is kept.'), ('We give you a price', 'Boats are priced by the job, and we set a day, Monday to Friday.'), ('We come to you', 'We bring our own water and power.')],
  work=[('work-boat-red.jpg', 'Red and white ski boat on its trailer', 'Ski boat', True), ('work-horse-trailer.jpg', 'Horse trailer after a detail', 'Horse trailer', False), ('work-airstream.jpg', 'Airstream camper after a detail', 'Airstream', False)],
  work_title='Boats, trailers and campers',
  faq=[('How much does boat detailing cost?', 'Boats are priced by the job. Call or text (530) 520-0070 and tell us what you have.'), Q_BOOK],
  others=['aircraft-detailing', 'full-detail', 'ceramic-coating', 'window-tint'], book='Book a boat detail'),
 dict(slug='paint-protection-film', name='Paint Protection Film', eyebrow='Coming soon', select='Not sure yet',
  lead='Clear film that guards your paint against rock chips. We are not offering it yet. Call or text if you want to know when we do.',
  price='soon', img='', alt='', vert='Coming soon', facts=None, steps=None, faq=None,
  others=['ceramic-coating', 'full-detail', 'wash-and-wax', 'window-tint'], book=None),
]
OPTS = ['Window Tint', 'Ceramic Coating', 'Full Detail', 'Interior Detail', 'Exterior Detail', 'Wash & Wax', 'Boat or Aircraft', 'Not sure yet']

def page(p):
    n = E(p['name'])
    if p['price'] == 'soon': price = '<div class="price"><small>Status</small><b class="words">Coming soon</b></div>'
    elif p['price']: price = '<div class="price"><small>Starting at</small><b>%s</b></div>' % p['price']
    else: price = '<div class="price"><small>Pricing</small><b class="words">Call for pricing</b></div>'
    if p['price'] and p['price'] != 'soon': cta = '<a class="btn btn-red" href="#quote">Get a Quote</a>' + PHONE
    else: cta = '<a class="btn btn-red" href="tel:+15305200070">Call (530) 520-0070</a><a class="btn btn-ghost" href="sms:+15305200070">Text Us</a>'
    shot = '<div class="shot"><img src="%s" alt="%s"></div>' % (p['img'], E(p['alt'])) if p['img'] else '<div class="shot slot"><span>Photo coming</span></div>'
    note = '<p class="ourwork"><i>*</i>Every photo is our own work</p>' if p['img'] else '<p class="ourwork">&nbsp;</p>'
    o = ['''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<title>%s in Chico, CA — Top Notch Tint &amp; Detailing (preview)</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&family=Unbounded:wght@300;400;600&display=swap" rel="stylesheet">
<link rel="icon" type="image/svg+xml" href="img/favicon.svg">
<link rel="stylesheet" href="site.css">
</head>
<body>
<div id="chrome-top"></div>

<main>
  <section class="shero">
    <div class="wrap top">
      <div>
        <p class="crumb"><a href="services">Services</a><i>/</i>%s</p>
        <span class="eyebrow">%s</span>
        <h1 class="display">%s in <b>Chico, CA</b></h1>
        <p class="lead">%s</p>
        <div class="sprice">
          %s
          <div class="cta">%s</div>
        </div>
      </div>
      <div>
        <div class="shot-wrap">
          %s
          <span class="vert">%s</span>
          %s
        </div>
      </div>
    </div>''' % (n, n, E(p['eyebrow']), n, E(p['lead']), price, cta, shot, E(p['vert']), note)]
    if p.get('facts'):
        o.append('    <div class="wrap">\n      <div class="facts">\n' + ''.join('        <div><strong>%s</strong>%s</div>\n' % (E(a), E(b)) for a, b in p['facts']) + '      </div>\n    </div>')
    o.append('  </section>\n')
    if p.get('groups'):
        g = ''.join('          <div>%s<ul>\n            %s</ul></div>\n' % ('<h4>%s</h4>' % E(h) if h else '', ''.join('<li>%s</li>' % E(i) for i in items)) for h, items in p['groups'])
        o.append('''  <section class="pricing incl" id="included">
    <div class="pricing-in">
      <span class="eyebrow">What you get</span>
      <h2 class="display">%s</h2>
      <div class="pcard full rv">
        <div class="incl-head">
          <h3>%s</h3>
          <p>%s</p>
        </div>
        <div class="groups one">
%s        </div>
      </div>
    </div>
  </section>
''' % (E(p['incl_title']), E(p['incl_head']), E(p['fine']), g))
    if p.get('steps'):
        o.append('''  <section class="sec" style="padding-top:clamp(20px,3vw,50px)">
    <div class="wrap rv">
      <span class="eyebrow">How it works</span>
      <div class="steps">
%s      </div>
    </div>
  </section>
''' % ''.join('        <div><b>0%d</b><h3>%s</h3><p>%s</p></div>\n' % (i + 1, E(t), E(d)) for i, (t, d) in enumerate(p['steps'])))
    if p.get('work'):
        o.append('''  <section class="sec" style="padding-top:0">
    <div class="wrap">
      <div class="work-head rv">
        <div><span class="eyebrow">Our work</span><h2 class="display">%s</h2></div>
        <p>* Every photo is our own work</p>
      </div>
      <div class="grid rv">
%s      </div>
    </div>
  </section>
''' % (E(p.get('work_title', 'Recent jobs')), ''.join('        <figure%s><img src="img/%s" alt="%s" loading="lazy"><figcaption>%s</figcaption></figure>\n' % (' class="wide"' if w else '', f, E(a), E(c)) for f, a, c, w in p['work'])))
    if p.get('review'):
        o.append('''  <section class="sec reviews bigquote">
    <div class="wrap rv">
      <span class="eyebrow">From a customer</span>
      <blockquote>%s</blockquote>
      <footer><span class="stars" aria-label="5 out of 5 stars">★★★★★</span>&nbsp;&nbsp; %s<small>Google review</small></footer>
    </div>
  </section>
''' % (p['review'][0], E(p['review'][1])))
    o.append('''  <section class="sec">
    <div class="wrap rv">
      <span class="eyebrow">Other services</span>
      <h2 class="display">More of what we do</h2>
      <div class="others">
%s      </div>
    </div>
  </section>
''' % ''.join('        <a class="other" href="%s"><h3>%s</h3><p>%s</p><span>%s</span></a>\n' % (s, E(OTHERS[s][0]), E(OTHERS[s][1]), E(OTHERS[s][2])) for s in p['others']))
    if p.get('faq'):
        o.append('''  <section class="sec faq" style="padding-top:0">
    <div class="wrap split">
      <div class="rv">
        <span class="eyebrow">Questions</span>
        <h2 class="display">About %s</h2>
      </div>
      <div class="rv">
%s      </div>
    </div>
  </section>
''' % (E(p['name'].lower()), ''.join('        <details%s><summary>%s</summary><p>%s</p></details>\n' % (' open' if i == 0 else '', E(q), E(a)) for i, (q, a) in enumerate(p['faq']))))
    if p.get('book'):
        o.append('''  <section class="sec quote" id="quote">
    <div class="wrap">
      <div class="rv">
        <span class="eyebrow">Get a quote</span>
        <h2 class="display">%s</h2>
        <a class="bigphone" href="tel:+15305200070">(530) 520-0070</a>
        <p class="contact-lines">Call or text, Monday to Friday, 8 am to 4 pm<br><a href="mailto:topnotchdetailing2024@gmail.com">topnotchdetailing2024@gmail.com</a></p>
      </div>
      <form class="qform rv" id="qform" novalidate>
        <label>Name<input type="text" name="name" autocomplete="name" required></label>
        <label>Phone<input type="tel" name="phone" autocomplete="tel" required></label>
        <label>Service
          <select name="service">
            %s
          </select></label>
        <label>Vehicle<input type="text" name="vehicle" placeholder="Year, make and model"></label>
        <label class="full">Anything we should know?<textarea name="message"></textarea></label>
        <button class="btn btn-red" type="submit">Send Request</button>
        <span class="msg" id="qmsg" role="status"></span>
      </form>
    </div>
  </section>
''' % (E(p['book']), ''.join('<option%s>%s</option>' % (' selected' if x == p['select'] else '', E(x)) for x in OPTS)))
    o.append('''</main>
<div id="chrome-foot"></div>
<script src="shared.js"></script>
<script>renderChrome('services'); initPage();</script>
</body>
</html>
''')
    open(p['slug'] + '.html', 'w').write('\n'.join(o) if False else ''.join(x if x.endswith('\n') else x + '\n' for x in o))
    print('built', p['slug'])

for p in PAGES: page(p)
