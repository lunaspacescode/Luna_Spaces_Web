# Luna Spaces website

A responsive, multi-page hospitality website for Luna Spaces: Hotel Bela Goa in Panjim, Luna Spaces Blues in Mumbai, and Luna Spaces Riva in Thane. It uses plain HTML, CSS, and JavaScript with no build step or runtime dependencies. Google Fonts are the only external design dependency.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. Keep the existing root and `pages/`, `css/`, `js/`, and `images/` folders in place. No package install or build command is required.

## Edit the site content

`js/config.js` is the central source for property facts, rates, contact details, FAQs, policies, review samples, recommendations, property locations, arrival/departure times, address-based map embeds, and the image map.

- Replace remaining bracketed ADD and CONFIRM markers with approved information before publishing; the domain, unknown rates, room details, and reviews intentionally remain placeholders.
- Unresolved config items include the domain, rates, Superior Room description/details, guest review names/content/property labels, cancellation and house rules, monthly rates, Blues and Riva nearby places, contact hours, accessibility, distances, facility availability, identification requirements, and unconfirmed room/occupancy details.
- Keep unverified room capacity, amenities, distances, rates, and policies marked for confirmation until they are known.
- The site intentionally does not promise online payment or instant booking. Guests enquire first; availability and price are confirmed directly.
- The `siteUrl` value in `js/config.js` is used as the central record of the production origin. Static sitemap and robots files must also contain the final origin as described below.

### Change the phone and WhatsApp details

In `js/config.js`, update:

- `contact.phone` is displayed as `+91 93214 81028`; telephone links normalize it to `tel:+919321481028`.
- `contact.whatsappNumber` contains digits only: `919321481028`.
- `contact.email` is `lunaspaces01@gmail.com`; `contact.hours` remains marked for confirmation.
- Each property's address, city, state, postal code, check-in/check-out times, and `MAP_EMBED_URL` are stored in that property's `booking.propertyTypes` entry.

The shared header, footer, floating contact controls, enquiry page, and contact page read from this configuration. Once the number is set, phone links use `tel:` and WhatsApp links open a prefilled message.

### Connect enquiry submission

The enquiry page validates the guest details and opens WhatsApp with the enquiry ready to send. The guest must send the WhatsApp message; displaying the draft alone does not deliver it.

To connect a backend or email provider later, edit the clearly marked `submitEnquiry(values)` hook in `js/enquiry.js`. Suitable static-site integrations include Formspree or Netlify Forms. Keep the WhatsApp flow or replace it deliberately, and never treat an enquiry as a confirmed booking or payment.

## Replace the photography

Replace the matching placeholder files in `images/` with approved photos, then edit the corresponding path in `LUNA_CONFIG.images` in `js/config.js`. The Luna Spaces Blues photos supplied for this update are included below.

| Photo slot | File(s) | Recommended size |
|---|---|---|
| Hero slides | `hero-1.svg`, `hero-2.svg`, `hero-3.svg` | 1920 × 1080 |
| About | `about-1.svg`, `about-2.svg` | 1200 × 800 |
| Hotel Bela Goa exterior and lobby | `bela-exterior.svg`, `bela-lobby.svg` | 1200 × 800 |
| Hotel Bela Goa 1 Bedroom Kitchen | `bela-kitchen-1.svg`, `bela-kitchen-2.svg`, `bela-kitchen-3.svg` | 1200 × 800 |
| Hotel Bela Goa Premium Room | `bela-premium-1.svg`, `bela-premium-2.svg`, `bela-premium-3.svg` | 1200 × 800 |
| Hotel Bela Goa Deluxe Room | `bela-deluxe-1.svg`, `bela-deluxe-2.svg`, `bela-deluxe-3.svg` | 1200 × 800 |
| Hotel Bela Goa Superior Room | `bela-superior-1.svg`, `bela-superior-2.svg`, `bela-superior-3.svg` | 1200 × 800 |
| Luna Spaces Blues | `blues-room-101.jpeg`, `blues-room-102.jpeg`, `blues-attached-bathroom.jpeg`, `blues-bedroom.jpeg` | Supplied property photos |
| Luna Spaces Riva | `riva-1.svg`, `riva-2.svg`, `riva-3.svg` | 1200 × 800 |
| Gallery - Hotel Bela Goa | `gallery-01.svg` through `gallery-06.svg` | 1200 × 800 |
| Gallery - Luna Spaces Blues | `gallery-07.svg` through `gallery-10.svg` | 1200 × 800 |
| Gallery - Luna Spaces Riva | `gallery-11.svg` through `gallery-13.svg` | 1200 × 800 |
| Open Graph share image | `og-share.svg` | 1200 × 630 |

Use descriptive, approved alt text in the gallery image map when the real photos are added. Compress large photos to WebP or optimized JPEG before publishing. If you change a filename or format, update only its matching entry in `js/config.js` (plus its gallery alt text if needed).

## Publish

Upload the entire project folder while preserving relative paths. There is no build output directory.

- **Netlify:** drag and drop the project folder, or connect the repository and publish the folder containing `index.html`.
- **Vercel:** import the project as a static site; no framework preset or build command is needed. Set the project root to this folder.
- **Regular static hosting:** upload `index.html`, `404.html`, `pages/`, `css/`, `js/`, `images/`, `robots.txt`, and `sitemap.xml` to the site root.

Before publishing, provide the production domain:

3. Check that the host serves `404.html` as its custom not-found page.
4. Open the live site and test mobile navigation, theme switching, enquiry validation, telephone and WhatsApp links, and every photo.

## Before launch

- Replace remaining approved-information placeholders in `js/config.js`, including rates, unknown room details, and approved guest-review content.
- Replace every placeholder image in `images/` with approved photos.
- Verify the approved room descriptions, rates, capacity, facilities, addresses, distances, timings, policies, and contact details.
- Check that genuine guest review text is used only with permission.
# Luna Spaces

Plain HTML, CSS and JavaScript website. No build step is required.

## Supabase enquiry setup

1. Create a Supabase project.
2. Open **SQL Editor** and create the enquiry table:

```sql
create table public.enquiries (
  id bigint generated by default as identity primary key,
  name text not null,
  phone text not null,
  email text,
  property text,
  room_type text,
  check_in date,
  check_out date,
  guests integer,
  message text,
  source_page text,
  status text
);

alter table public.enquiries enable row level security;

create policy "Allow anonymous enquiry insert"
on public.enquiries
for insert
to anon
with check (true);
```

3. In Supabase, open **Project Settings > API** to copy the Project URL and `anon` public key. Never copy or use a `service_role` key in this website.
4. Paste both values into `js/config.js` as `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
5. Open the Table Editor to view new enquiry rows. The website is deliberately configured not to read or select from the table.

## Deploy to Netlify and connect lunaspaces.com

### Drag-and-drop route

1. Zip or drag the project folder into Netlify's **Add new site > Deploy manually** page.
2. Ensure the published folder contains `index.html`, `404.html`, `pages/`, `css/`, `js/`, and `images/`.

### Git route

1. Push this project to GitHub.
2. In Netlify choose **Add new site > Import an existing project** and select the repository.
3. Set publish directory to `.` and leave the build command blank.

### Custom domain and DNS

1. In Netlify open **Domain management** and add `lunaspaces.com`.
2. Set the domain provider DNS records as Netlify instructs. Typically add Netlify's DNS nameservers or configure the provided A/AAAA/CNAME records for the apex and `www` host.
3. Enable HTTPS and wait for the certificate.
4. Set `lunaspaces.com` as the primary domain. The included redirect sends `www` to the canonical host.
