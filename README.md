# Welcome Home Rent Assistance

Informational static website for the Welcome Home Rent Assistance program, presented by Catholic Charities USA in partnership with Private Property Management.

This first release explains the program. It does not accept applications, donations, or payments.

`TODO: confirm exact legal entity and insert approved logos`

## Preview locally

From this project folder (the folder that contains `index.html`):

```bash
python3 -m http.server 8080
```

Then open [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

Stylesheets and scripts use **document-relative** paths (`assets/css/styles.css`), so they load from this local server and also if a root-level HTML file is opened from disk. Previewing from the project root with the command above is still the recommended check.

## Program logos

Original Welcome Home identity (not a partner logo):

- `assets/brand/welcome-home-logo-horizontal.svg` — header on tablet/desktop
- `assets/brand/welcome-home-logo-stacked.svg` — stacked lockup for future use
- `assets/brand/welcome-home-mark.svg` — mobile header and footer
- `assets/brand/welcome-home-mark-monochrome.svg` — single-color mark
- `assets/brand/favicon.svg` — site icon

Do not replace these with Catholic Charities USA or Private Property Management artwork.

## Temporary support email

The public address is currently `placeholder@gmail.com` (`mailto:placeholder@gmail.com`), set in `assets/js/config.js`.

**This mailbox is temporary.** Replace it before public deployment unless the program controls that mailbox. Change `supportEmail` in `assets/js/config.js` and the visible `mailto:` links in the HTML.

## Approved partner logos

Continue using text names and official website links unless authorized files exist in `assets/approved/logos/`.

If partners supply official logos:

1. Place the files in `assets/approved/logos/` without editing proportions, colors, or required clear space.
2. Reference those files in the partnership bar or about page.
3. Do not generate stand-in marks that could be mistaken for official partner logos.

## Recipient photographs

Keep sample records in `data/recipients.js` unpublished until all of the following are true:

- `published: true`
- `photoConsent: true`
- `imagePath` starts with `assets/approved/recipients/` and points at a real local file
- verified name, descriptive `alt` text, and quote or story

Until then, Stories stays out of the navigation and the homepage omits that section. Decorative CSS (`.photo-well`) is used on the stories page only when no publishable records exist.

## Deploy on Netlify and GitHub

1. Push this folder to a GitHub repository.
2. In Netlify, create a site from that repository.
3. Leave the build command empty. Set the publish directory to the repository root (`.`).
4. After the production domain is purchased, replace every `https://TODO-set-production-domain.example` canonical/Open Graph URL, plus the origin in `robots.txt`, `sitemap.xml`, and `assets/js/config.js`.

`netlify.toml` publishes the site root and provides a custom 404 page.

## Editable content

| What | Where |
| --- | --- |
| Support email, production flag, canonical origin | `assets/js/config.js` |
| Recipient records | `data/recipients.js` |
| Page copy | the `.html` files in this folder |
| Visual design | `assets/css/styles.css` |
| Behavior (navigation, calculator, stories gates) | `assets/js/main.js` |
| Program logos | `assets/brand/` |

## Launch blockers

Do not treat the site as public-ready until all of the following are done:

1. Insert the exact authorized Catholic Charities legal entity.
2. Supply approved partner logos into `assets/approved/logos/` if partners require them on this site.
3. Supply and verify real recipient photos, copy, and consents, or keep stories hidden.
4. Replace `placeholder@gmail.com` unless the program controls that mailbox.
5. Set the purchased production domain and canonical URLs.
6. Obtain final partner approval of all public copy.

## What this release does not include

No application form, database, authentication, staff dashboard, payment flow, donation button, donation form, tracking pixels, or analytics.
