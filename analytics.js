// Google Analytics (property "Top Notch Tint & Detailing" in the Custom Leadz account).
// Only runs on the real address, so local previews and the vercel.app copy never count as visits.
(function () {
  var ID = 'G-1MT94DD6M9';
  if (!/(^|\.)topnotchtintanddetailing\.com$/.test(location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', ID);
  var s = document.createElement('script'); s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  // Taps on the call, text and "Request an Appointment" buttons. Booking = opened the form, not a finished booking.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a'); if (!a) return;
    var h = a.getAttribute('href') || '';
    var n = a.hasAttribute('data-book') ? 'click_book' : /^tel:/.test(h) ? 'click_call' : /^sms:/.test(h) ? 'click_text' : /^mailto:/.test(h) ? 'click_email' : '';
    if (n) gtag('event', n);
  }, true);
})();
