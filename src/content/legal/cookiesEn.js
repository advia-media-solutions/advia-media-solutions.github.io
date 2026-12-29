/**
 * Cookie Policy · English version.
 *
 * Traducción de la política publicada en castellano (cookies.js). El texto
 * español es el que rige; esta versión se publica para quien lee la web en
 * inglés.
 */

export default `This Policy applies to users of the Advia Media Solutions website located at the following URL: [www.advia.tech](https://www.advia.tech), including its mobile version.

## What are Cookies?

Cookies are small storage and retrieval devices that are downloaded to the user's computer, tablet or phone and record information about the use made of a web page or app.

## Types of Cookies

### First-party cookies

Those sent to the user's computer or device from equipment or a domain managed by the publisher itself.

### Third-party cookies

Those sent from equipment or a domain managed by another entity.

### Session cookies

Designed to collect and store data while the user accesses a web page.

### Persistent cookies

They store data for a period defined by the party responsible for the cookie.

## Cookies used on this site

| Type | Cookie | Description | Duration |
| --- | --- | --- | --- |
| Technical | \`cookieConsent\` (localStorage) | Stores your consent preferences so you are not asked again. It is not a cookie: it is kept in the browser's local storage. | Until you clear your browser data |
| Technical | \`advia_optout\` | Records that this browser has opted out. Advia's ad server then stops recording this browser's events, and Advia's SSP requests ads without personal data and does not synchronise the \`uids\` cookie. Its entire content is the value \`1\`: it contains no identifier. It is only set if you request it. | 1 year, renewed while you remain opted out |
| Technical | \`NEXT_LOCALE\` | Remembers the language you chose in the language selector (\`es\` or \`en\`), so the site is shown in that language on your next visits. It contains no identifier. It is only set if you change the language. | 1 year |
| Analytics (subject to consent) | \`_ga\`, \`_ga_*\` | Google Analytics, loaded through Google Tag Manager. Analysis of site traffic patterns. Only set if you accept analytics cookies. | 2 years |
| Technical (third-party) | \`_GRECAPTCHA\` | Google reCAPTCHA. Only on job offer pages: protects the application form by telling people apart from automated programs. Set by Google (\`google.com\`). | 6 months |
| Advertising (subject to consent) | \`advia_uid\` | **Not active yet:** Advia declares it but does not write it today. It will be a pseudonymous identifier of Advia's ad server, used to deduplicate impressions, and will only be used with your consent for TCF Purpose 1. It will be set on \`*.advia.tech\`. | 1 year, renewed on each interaction with Advia's domains |
| Advertising (subject to consent) | \`uids\` | Cookie of Advia's SSP (Prebid Server), on \`ssp.advia.tech\`. Stores the identifiers that ad exchanges assign to this browser, so that they and the DSPs they work with can recognise it and choose the ad, and to measure performance. Only written with your consent for TCF Purpose 1. | 90 days, renewed at each sync |

The \`advia_uid\` and \`uids\` cookies do not belong to this website: they belong to Advia's advertising services on other publishers' websites, and consent for them is requested in the consent window of each of those websites. They are described in detail in the [Privacy Policy](/privacy-policy).

## How to opt out

You can opt out immediately and without providing any data at [advia.tech/opt-out](/opt-out). Advia's ad server stops recording this browser's events, Advia's SSP requests ads without personal data, and this site's traffic measurement stops. The same page explains what is still counted and in which browsers it does not work, and lets you reverse the opt-out.

You can also configure your browser to block or delete cookies, and manage industry interest-based advertising at [www.youronlinechoices.eu](https://www.youronlinechoices.eu).


## Further information

For more information about cookies you can visit [www.allaboutcookies.org](https://www.allaboutcookies.org) and [www.youronlinechoices.eu](https://www.youronlinechoices.eu).`;
