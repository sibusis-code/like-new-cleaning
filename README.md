# LikeNew Cleaning Services Website

A modern, responsive 5-page website for **LikeNew Cleaning Services** &mdash; a professional deep cleaning, painting and property maintenance company serving Midrand, Vorna Valley and surrounding areas.

Built with HTML5, Tailwind CSS, vanilla JavaScript, AOS scroll animations and Swiper.js. Optimized for fast loading, SEO and lead generation (WhatsApp, phone & contact form).

---

## 1. Project Overview

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero, why choose us, services preview, before/after slider, testimonials, CTA |
| About | `about.html` | Company story, problem/solution, timeline, mission/vision/values, team |
| Services | `services.html` | All 10 services with descriptions and FAQ accordion |
| Gallery | `gallery.html` | Filterable masonry gallery, lightbox, project stats |
| Contact | `contact.html` | Contact form, business info, map, WhatsApp CTA |

Shared assets: `assets/css/style.css` (theme/components), `assets/css/animations.css` (animation keyframes/utilities), `assets/js/main.js` (nav, AOS, counters, FAQ, before/after slider, testimonial carousel).

---

## 2. Folder Structure

```
likenew-cleaning/
├── index.html
├── about.html
├── services.html
├── gallery.html
├── contact.html
├── 404.html
│
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── animations.css
│   ├── js/
│   │   ├── main.js        (shared: nav, AOS, counters, FAQ, sliders)
│   │   ├── gallery.js      (gallery page: filters + lightbox)
│   │   └── contact.js      (contact page: form validation + AJAX)
│   └── images/
│       ├── hero/           (page hero backgrounds)
│       ├── gallery/         (project photos, project-01.jpg ... project-82.jpg)
│       ├── before-after/   (before-1/2.jpg, after-1/2.jpg)
│       ├── services/       (one image per service)
│       ├── team/           (team member photos)
│       └── logo/           (logo, logo-white, icon)
│
├── forms/
│   └── contact.php          (form handler: validates, sanitizes, emails)
│
├── .htaccess                (HTTPS, security headers, caching, gzip, hotlink protection)
├── robots.txt
├── sitemap.xml
└── README.md
```

> **Note on `includes/`:** the pages are fully self-contained static HTML (header, nav and footer are repeated in each file). This avoids any dependency on server-side includes and works on any shared host. If you'd like to switch to PHP includes for the header/footer/nav to avoid duplication, extract those blocks into `includes/header.html`, `includes/navigation.html` and `includes/footer.html`, rename pages to `.php`, and use `<?php include 'includes/header.html'; ?>`.

---

## 3. Deployment to Xneelo Shared Hosting

1. **Log in to cPanel** for your Xneelo hosting account.
2. Open **File Manager** and navigate to `public_html` (or the document root for your domain).
3. Upload the **entire contents** of the `likenew-cleaning/` folder (not the folder itself) directly into `public_html`, so that `index.html` sits at the root.
4. If you uploaded a `.zip`, use cPanel's "Extract" feature, then move the extracted files up to `public_html` if needed.
5. Confirm `.htaccess` was uploaded (it's a hidden file &mdash; enable "Show Hidden Files" in File Manager settings if you don't see it).
6. In cPanel, ensure **SSL/TLS (AutoSSL)** is enabled for your domain so the HTTPS redirect in `.htaccess` works correctly.
7. Update the canonical URLs, Open Graph URLs and Schema.org `url` fields in each HTML `<head>` and in `sitemap.xml`/`robots.txt` if your live domain differs from `https://www.likenewcleaning.co.za/`.
8. Visit your domain and test all 5 pages, the contact form, WhatsApp links and the floating buttons on mobile.

### Email sending (contact form)

`forms/contact.php` uses PHP's built-in `mail()` function, which works out of the box on most cPanel/Xneelo hosting (mail is sent from an address like `noreply@yourdomain.co.za`). If emails don't arrive:

- Check your **Spam/Junk** folder for `likenewcleaningsa@gmail.com`.
- In cPanel, check **Email Deliverability** for your domain and fix any missing SPF/DKIM records.
- As an alternative, configure an SMTP-based mailer (e.g. PHPMailer with your cPanel email account's SMTP credentials) inside `forms/contact.php`.

---

## 4. Replacing Images

All images live under `assets/images/`. To replace an image, **upload a new file with the same filename and path** so no HTML needs to change, e.g.:

- Logo: `assets/images/logo/logo.jpg`, `logo-white.jpg`, `icon.jpg`
- Hero banners: `assets/images/hero/hero-home.jpg`, `hero-about.jpg`, `hero-services.jpg`, `hero-gallery.jpg`, `hero-contact.jpg`
- Service images: `assets/images/services/*.jpg` (one per service, named after the service)
- Before/after: `assets/images/before-after/before-1.jpg`, `after-1.jpg`, `before-2.jpg`, `after-2.jpg`
- Team: `assets/images/team/team-1.jpg`, `team-2.jpg`, `team-3.jpg`
- Gallery: `assets/images/gallery/project-01.jpg` ... `project-82.jpg`

**Recommendations:**
- Use `.jpg`/`.webp`, compressed (e.g. via [Squoosh](https://squoosh.app)) to keep pages fast.
- Hero images: ~1920x1080px. Gallery/service images: ~1200x900px. Team photos: ~800x1000px (portrait).
- Always keep an `alt` attribute describing the image for accessibility and SEO.

---

## 5. Updating Text Content

All page content is plain HTML &mdash; open the relevant `.html` file in any text editor and edit the text between tags directly. Key areas:

- **Headlines & taglines:** `<h1>`/`<h2>` tags near the top of each section.
- **Contact details:** phone (`074 998 9523`), email (`likenewcleaningsa@gmail.com`) and service areas (Midrand, Vorna Valley) appear in the header/footer of every page and in `contact.html`. Use Find & Replace across all `.html` files to update these consistently.
- **WhatsApp number:** the link `https://wa.me/27749989523` appears in the nav, floating button, footer and contact page. Replace `27749989523` with the new number in international format (no `+`, no spaces) everywhere it appears.

---

## 6. Adding New Gallery Items

Edit `gallery.html` and add a new `.gallery-item` block inside `#gallery-grid`:

```html
<div class="gallery-item mb-4 break-inside-avoid" data-category="cleaning" data-aos="fade-up">
  <img src="assets/images/gallery/project-83.jpg" alt="Description of the project" class="w-full h-auto" loading="lazy" width="600" height="450">
  <div class="gallery-overlay">
    <div class="text-white">
      <p class="font-heading font-semibold">Title</p>
      <p class="text-xs text-white/70">Subtitle / location</p>
    </div>
  </div>
</div>
```

- `data-category` must be one of: `all` (don't use this on items), `cleaning`, `painting`, `maintenance`, `before-after`. This controls which filter button shows the item (`assets/js/gallery.js`).
- Upload the matching image to `assets/images/gallery/`.
- The lightbox and filters work automatically &mdash; no JS changes needed.

---

## 7. Modifying Services

Services are listed in two places:

1. **`index.html`** &mdash; "Services Preview" section (6 featured services).
2. **`services.html`** &mdash; full list of all 10 services with descriptions, icons and a "Get a Quote" button. Each service card has an `id` (e.g. `id="kitchen-cleaning"`) used for footer deep-links.

To add/edit a service:
- Duplicate a `.card` block in `services.html`, update the `id`, image (`assets/images/services/...`), Font Awesome icon class, title and description.
- Add the service name as an `<option>` in the "Service Required" dropdown on `contact.html`.
- Optionally add it to the footer's "Services" quick-links list (in every page's footer) and to `index.html`'s services preview.

---

## 8. Configuring the Contact Form

- The form in `contact.html` posts to `forms/contact.php` via AJAX (`assets/js/contact.js`), with a normal-form fallback if JavaScript is disabled.
- **Recipient email:** change `$recipientEmail` at the top of `forms/contact.php`.
- **Spam protection:** a hidden "honeypot" field (`#website`) traps basic bots. Submissions are also validated and sanitized server-side (name, phone, email, service, message).
- **Service options:** keep the `<option>` values in `contact.html`'s `#service` select in sync with the services listed on `services.html`.

---

## 9. SEO Maintenance Tips

- Each page has unique `<title>`, meta description, Open Graph and Twitter Card tags &mdash; update these if page content changes significantly.
- `sitemap.xml` lists all 5 main pages. Add new pages here and re-submit the sitemap in Google Search Console after major changes.
- `robots.txt` allows indexing of the whole site except `/forms/`, `/includes/` and `/uploads/`.
- The Schema.org `LocalBusiness` JSON-LD block (in every page's `<head>`) should reflect the current name, phone, email, address and service areas &mdash; update all pages together if these change.
- Always add descriptive `alt` text to new images.

---

## 10. General Maintenance Guidelines

- **Test after every change:** open each page in a browser (desktop + mobile width) and click through the navigation, WhatsApp links, and contact form.
- **Keep CDNs pinned:** Tailwind, Font Awesome, AOS and Swiper are loaded via CDN `<script>`/`<link>` tags in the `<head>`/before `</body>`. If you need to pin specific versions for stability, update the version numbers in the URLs consistently across all pages.
- **Cache busting:** if you edit `style.css`, `animations.css`, `main.js`, `gallery.js` or `contact.js` and don't see changes live, hard-refresh (Ctrl+F5) &mdash; browser caching is enabled via `.htaccess`.
- **Backups:** before uploading changes to `public_html`, keep a local copy or use cPanel's backup tool.
