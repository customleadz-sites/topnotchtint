// Google Analytics (property "Top Notch Tint & Detailing" in the Custom Leadz account).
// Only runs on the real address, so local previews and the vercel.app copy never count as visits.
(function () {
  var ID = 'G-1MT94DD6M9';
  if (!/(^|\.)topnotchtintanddetailing\.com$/.test(location.hostname)) return;
  var thanks = /^\/thank-you/.test(location.pathname);
  if (thanks && window.top !== window.self) return; // inside the booking window: the full page reloads and counts instead
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', ID);
  var s = document.createElement('script'); s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  // Thank you page = a finished booking request. Counted once per visit, so a refresh does not count twice.
  if (thanks) {
    var seen = false;
    try { seen = sessionStorage.getItem('tn-lead'); sessionStorage.setItem('tn-lead', '1'); } catch (e) {}
    if (!seen) gtag('event', 'generate_lead', { method: 'housecall_pro' });
  }
  // Taps on the call, text and "Request an Appointment" buttons. Booking = opened the form, not a finished booking.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a'); if (!a) return;
    var h = a.getAttribute('href') || '';
    var n = a.hasAttribute('data-book') ? 'click_book' : /^tel:/.test(h) ? 'click_call' : /^sms:/.test(h) ? 'click_text' : /^mailto:/.test(h) ? 'click_email' : '';
    if (n) gtag('event', n);
  }, true);
})();
