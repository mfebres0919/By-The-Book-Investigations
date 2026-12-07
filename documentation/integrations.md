# Integrations

Every outside service the site sends data to (handbook Section 13). Update this file whenever one is added or changed.

## Booking → Calendly (Contact page)

| | |
|---|---|
| **Where** | `contact/index.html`, section 02 "It all starts with a needs assessment call" (`#book`) |
| **Service** | Calendly, her own account (meeting-bythebookinvestigations) |
| **Page shown** | https://calendly.com/meeting-bythebookinvestigations/needs-assessment-call ("Needs Assessment Call", 30 min). Her link had `?utm_source=chatgpt.com` on the end; it was left off. |
| **Account owner** | Marquita (her Calendly) |
| **Where bookings go** | Her Calendly account and calendar. Calendly sends the confirmation and reminder emails, from its own settings. Nothing goes through this site. |
| **Cost** | Her Calendly plan. Colour settings and removing the "Powered by Calendly" ribbon depend on her plan. |
| **How it loads** | `javascript/contact.js` adds the Calendly frame once the page has loaded and the section is near the screen (handbook Section 8: heavy embeds never slow the first paint), and resizes it to Calendly's page height. Without JavaScript, or until it loads, a direct link to the booking page shows instead. No Calendly script (widget.js) is used, only the frame. |
| **Cookies** | Calendly shows its own cookie notice inside the frame. It can be turned off in Calendly (`hide_gdpr_banner=1`), but that is her legal call: not done. |
| **Keys or secrets** | None. |
| **Tracking** | When GA4 is added, `contact.js` sends a `generate_lead` event when someone books (Calendly's `calendly.event_scheduled` message). Mark it as a key event in GA4. |

### Before launch
1. Book a test call from the live site and confirm it reaches her calendar and both confirmation emails arrive; then cancel it.
2. Check the calendar on a phone.

## Removed: contact form (Netlify Forms)
The Contact page form was removed on 2026-12-07 (her request: visitors were entering their details twice, once in the form and again in Calendly). Nothing on the site uses Netlify Forms now; if the site is on Netlify, form detection can stay off. The address chosen for it, admin@bythebookinvestigations.com, is no longer used by the site.
