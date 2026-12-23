# Dinda Veterinary Clinic and PetShop — demonstration institutional website

A single-page, responsive website with no build step, created as a **commercial demonstration** for presentation to Dinda Veterinary Clinic and PetShop. The project was developed by **EventHorizon** and uses only HTML5, CSS3, and vanilla JavaScript, with fonts and images hosted locally.

> **Important:** This is a demonstration website. Services, descriptions, address, hours, and the Instagram link are editable or illustrative content and must be confirmed by the clinic before any official publication. See [Credits and notices](creditos.html) or the `creditos.html` file.

***

## Overview

- Single page in Brazilian Portuguese with the following sections, in this order: **Hero → About → Services → Highlights → Reviews → Gallery → Appointment → Contact/Footer**.
- Its own visual identity: deep green, soft green, cream, white, and discreet gold; editorial typography (Fraunces + Manrope); a paw symbol with a heart.
- Primary action: **appointment scheduling via WhatsApp**. The form organizes the data into a message and opens WhatsApp with the text ready. This is a **time request**, not an automatic confirmation.
- Reputation displayed using only the data provided: **4.7 out of 5** and **266 reviews**, with no invented testimonials or stories.
- Contact: WhatsApp **(14) 98233-1309** (`https://wa.me/5514982331309`).
- No back end, database, analytics cookies, or trackers.

## What is included

| File | Purpose |
| --- | --- |
| `index.html` | Main page with all content and semantic markup. |
| `creditos.html` | Photo and font credits, demonstration notices, and privacy information. |
| `assets/css/styles.css` | Visual identity, components, animations, and responsiveness (approximately 320px to wide screens). |
| `assets/js/config.js` | **Editable settings**: WhatsApp, Instagram, address, hours, and default message. |
| `assets/js/main.js` | Interactions: header, mobile menu, reveal animations, active navigation, form, lightbox, and floating button. |
| `assets/fonts/` | Fraunces (regular and italic) and Manrope in WOFF2, Latin subset. |
| `assets/images/` | Optimized WebP photos, favicon, touch icons, and the `og-dinda.png` share image (1200 × 630). |
| `_headers` | Suggested security and cache headers for Netlify / Cloudflare Pages (optional). |
| `robots.txt` | Basic guidelines for search engines. |

## How to view locally

We recommend serving the folder over local HTTP so that fonts and images load exactly as they would in production:

```powershell
# In the project folder (requires Node.js)
npx serve .
```

Or use the **Live Server** extension for VS Code, or any static server (Apache, Nginx, XAMPP, etc.). You can also open `index.html` directly in the browser; in that case, some browsers may block local font loading due to origin policy and display fallback fonts.

## How to customize

### 1. General settings — `assets/js/config.js`

Open the file and adjust:

| Field | What it is for |
| --- | --- |
| `whatsappNumber` | Number in international format, digits only (`5514982331309`). |
| `whatsappDisplay` | How the number appears on screen (`(14) 98233-1309`). |
| `instagramUrl` | Link to the official Instagram profile. Leave empty (`''`) to hide the Instagram links. |
| `address` | Address displayed in the footer. Use `\n` to separate lines. |
| `hours` | Days and opening hours. Use `\n` to separate lines. |
| `defaultMessage` | Initial text for the direct WhatsApp contact buttons. |

`main.js` applies these values to elements marked with `data-config`, `data-wa-default`, and `data-year`.

> **When changing the WhatsApp number:** in addition to `config.js`, update the static references to the number in `index.html` — search for `5514982331309` and `(14) 98233-1309` in the HTML (fallback links, `<noscript>`, form fallback link, and the phone number in the JSON-LD). JavaScript rewrites links marked with `data-wa-default`, but fallback text without JavaScript continues to use the HTML value.

### 2. Content and placeholders — `index.html`

- **Address and hours:** these are in the footer with `data-config="address"` and `data-config="hours"`. The initial text is an editable template.
- **Services:** the five cards (Veterinary consultations, Preventive care, Veterinary exams, Care for dogs and cats, Products and accessories) are **demonstrative** and are identified as such on the page. Validate the actual list with the clinic.
- **Highlights:** the four principles (individualized care, close attention, welcoming service, commitment to well-being) are not promises of results or certifications.
- **Reviews:** 4.7 and 266 reviews were provided by the company. There are no fictional testimonials. If the clinic has an official profile on a review platform, you can add a link to it in the section.
- **Instagram:** the texts “Dinda's Profile” and “Configurable link to the official profile” can be adjusted once the real profile is provided.
- **Gallery:** the six photos are illustrative. Replace the files in `assets/images/` while keeping the names, or update `src`, `srcset`, `data-full`, `data-alt`, `alt`, and the caption in the HTML.

### 3. Services and form

The **Desired service** field has fixed options in the HTML (`#service`). The “Request appointment” buttons on the cards use `data-service-link="..."` to preselect the service and scroll to the form. When changing a service name, update both places (the `<select>` option and the `data-service-link` attribute) and also the file name, if necessary.

Form fields: **Owner's name**, **Pet's name**, **Species**, **Desired service**, **Preferred date**, **Preferred time**, and **Notes (optional)**.

## How scheduling works

1. The form validates required fields in the browser, with messages in Portuguese, focuses the first invalid field, and sets the minimum date to the current day.
2. With valid data, the website builds an organized message with the information provided and opens `https://wa.me/<number>?text=...` in a new tab.
3. The confirmation screen explains that the message has been **prepared** and offers a button to open WhatsApp manually in case the new tab is blocked by the browser.
4. The text makes it clear that the contact is an **appointment request** and that the time is only confirmed after the team responds.

No form data is sent to a server, stored, or shared by the website. Sending only happens when the user completes the message send within WhatsApp.

## Accessibility, performance, and SEO

- Semantic HTML, heading hierarchy, a “Skip to content” link, and descriptive alternative text for images.
- Keyboard navigation: mobile menu with focus trapped within open items, closing with `Esc`, and focus returning to the button; lightbox with focus returned to the originating thumbnail.
- Reveal animations and smooth scrolling respect `prefers-reduced-motion`.
- Images with `width`/`height`, `srcset`, `loading="lazy"` (except the main hero photo), and `alt`; local fonts with `font-display: swap` and preloading of the main fonts.
- SEO: title and description, Open Graph, Twitter Card, `VeterinaryCare` structured data with `AggregateRating` (4.7 / 266), and `theme-color`.
- No external dependencies for JavaScript, CSS, fonts, or images — everything needed is served from the website's own domain.

## Before publishing (checklist)

- [ ] Update `assets/js/config.js`: official Instagram, address, hours, and default message.
- [ ] Review and validate all service texts, highlights, and numbers with the clinic.
- [ ] Replace or confirm the illustrative photographs and keep the required credits for the CC BY 2.0 photos in `creditos.html` and in the gallery footer.
- [ ] Change `og:image` and `twitter:image` from the relative path (`assets/images/og-dinda.png`) to the **absolute URL** once the domain is live, for example `https://www.yourdomain.com.br/assets/images/og-dinda.png`.
- [ ] Add `<link rel="canonical" href="https://...">`, `<meta property="og:url" content="https://...">` and, if desired, `"url"` in the JSON-LD and the sitemap in `robots.txt`.
- [ ] Review the “demonstrative” labels (footer, gallery, services, reviews) and decide what remains in the official version.
- [ ] If using Netlify/Cloudflare Pages, check the `_headers` file; on other servers, configure equivalent headers.
- [ ] Test form submission on mobile and desktop, including browser pop-up blocking.

## Credits and licenses

- **Unsplash photographs:** Unsplash license; source links listed in `creditos.html`.
- **Wikimedia Commons photographs:** “Close-up of a veterinarian examining a maltese dog,” by **Shixart1985**, CC BY 2.0; “Close-up of a veterinarian examining a maltese dog with a stethoscope.,” by **Nenad Stojkovic**, CC BY 2.0. Both were cropped, resized, and converted to WebP. Attribution must be maintained.
- **Fonts:** Fraunces and Manrope, SIL Open Font License 1.1.
- **Brand, icons, and vector illustrations:** created for this project.
- **Original code and texts:** EventHorizon.

## Known limitations

- There is no administrative panel or email sending; scheduling depends on WhatsApp.
- The gallery does not include real photos of the clinic (not provided).
- The `_headers` file is only interpreted by hosting providers that support this format.
- The share image requires an absolute URL to work fully on social networks.
