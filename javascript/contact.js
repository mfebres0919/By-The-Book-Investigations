/* ==========================================================================
   contact.js: the Contact page only (contact-us/index.html)
   Adds her Calendly "Needs Assessment Call" calendar to the booking section.
   ========================================================================== */

/* ---------- Calendly calendar ----------
   The calendar is a heavy embed (handbook Section 8), so it is not in the HTML. This script:
   a) waits until the page has finished loading, then adds the Calendly frame when the booking
      section comes within about a screen of view, so it never slows the first paint;
   b) grows the frame to the height of Calendly's page, using the size messages Calendly sends,
      so visitors scroll the page, not a small box inside it;
   c) tells Google Analytics (once GA4 is added) when someone books, as a "generate_lead" event.
   Until the frame is ready, the box shows "Loading available times" and a direct link to the
   booking page. Without JavaScript only the link shows. */
(function () {
  var slot = document.querySelector('.booking__calendar');
  if (!slot) return;
  var page = slot.getAttribute('data-calendly');
  var frame = null;

  function addCalendar() {
    if (frame) return;
    frame = document.createElement('iframe');
    // embed_domain and embed_type tell Calendly it is shown inside this page, so it sends the
    // size and booking messages below. hide_event_type_details is off: visitors see what the call is.
    frame.src = page + '?embed_domain=' + encodeURIComponent(window.location.host || 'localhost') +
      '&embed_type=Inline';
    frame.title = 'Book a needs assessment call with By-the-Book Workplace Investigations (Calendly)';
    frame.className = 'booking__frame';
    frame.addEventListener('load', function () { slot.classList.add('is-ready'); });
    slot.appendChild(frame);
  }

  // b) and c): messages from Calendly. Only messages from calendly.com are trusted.
  window.addEventListener('message', function (event) {
    if (event.origin !== 'https://calendly.com' || !event.data || typeof event.data.event !== 'string') return;
    if (event.data.event === 'calendly.page_height' && event.data.payload) {
      var height = parseInt(event.data.payload.height, 10);
      if (height > 0) slot.style.setProperty('--frame-h', height + 'px');
    }
    if (event.data.event === 'calendly.event_scheduled' && typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', { form_name: 'needs_assessment_call' });
    }
  });

  // a) Add the frame once the page has loaded and the section is near the screen
  function watch() {
    if (!('IntersectionObserver' in window)) { addCalendar(); return; }
    var observer = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        observer.disconnect();
        addCalendar();
      }
    }, { rootMargin: '100% 0px' });
    observer.observe(slot);
  }
  if (document.readyState === 'complete') watch();
  else window.addEventListener('load', watch);
})();
