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
| **Cookies** | Calendly shows its own cookie notice inside the frame. Marquita chose to keep it on (2026-12-11); the Privacy Policy's Cookies section names Calendly and links its privacy notice. |
| **Keys or secrets** | None. |
| **Tracking** | When GA4 is added, `contact.js` sends a `generate_lead` event when someone books (Calendly's `calendly.event_scheduled` message). Mark it as a key event in GA4. |

### Before launch
1. Book a test call from the live site and confirm it reaches her calendar and both confirmation emails arrive; then cancel it.
2. Check the calendar on a phone.

## Analytics → HubSpot (every page)

| | |
|---|---|
| **Where** | `javascript/global.js`, part 10. Same tracking code as her old Squarespace site. |
| **Service** | HubSpot, portal 243084810 (script `js-na2.hs-scripts.com/243084810.js`) |
| **Account owner** | Marquita (her HubSpot). She confirmed on 2026-12-11 that she still uses it; Hotjar and the LinkedIn Insight Tag from the old site were **not** carried over. |
| **How it loads** | Only on bythebookinvestigations.com (any subdomain), never on the GitHub preview or a local copy. Added after the page has loaded, when the browser is idle. |
| **Cookies** | HubSpot sets tracking cookies. Any HubSpot cookie banner or chat widget is controlled in her HubSpot settings, not in the code. If a chat widget is on, it sits bottom-right, where the back-to-top button is: move one of them. |
| **Keys or secrets** | None (the portal ID is public by design). |

### After launch
1. Open the live site, then check HubSpot (Reports or Contacts > website activity) to confirm visits arrive.
2. Run PageSpeed on mobile again: HubSpot is the only third-party script on most pages.

## Removed: contact form (Netlify Forms)
The Contact page form was removed on 2026-12-07 (her request: visitors were entering their details twice, once in the form and again in Calendly). Nothing on the site uses Netlify Forms now; if the site is on Netlify, form detection can stay off. The address chosen for it, admin@bythebookinvestigations.com, is no longer used by the site.
