# Sonia Feigelson, LMSW: website

A plain HTML/CSS site, ready for GitHub Pages. No build tools needed.

## Images
- `images/sonia-feigelson.jpg` is your portrait (About me page, homepage, and link previews). To replace it, save a new 4:5 photo with the same name.
- `images/children.webp`, `teens.webp`, and `adults.webp` are the three original abstract paintings. They're yours to use. To swap one, save a portrait (4:5) image on a white background with the same name (only use other artists' work with permission).
- Keep images under ~300 KB each (squoosh.app is free) so the site stays fast, which helps with search.

## Launch checklist
- [ ] **Domain.** soniafeigelsontherapy.com is already used throughout the site, and the `CNAME` file tells GitHub Pages to serve it at www.soniafeigelsontherapy.com. In GitHub, go to Settings → Pages and enter `www.soniafeigelsontherapy.com` as the custom domain. Then, in your domain registrar's DNS settings, add:
  - Four **A** records for `@` (the bare domain): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - One **CNAME** record for `www`, pointing to `YOUR-GITHUB-USERNAME.github.io`
  - Once GitHub shows the domain as working (this can take up to a day), tick **Enforce HTTPS**. soniafeigelsontherapy.com will then redirect to www.soniafeigelsontherapy.com automatically.
- [ ] **Contact form.** Already connected to Formspree (form ID `mljnweja`). After launch, send yourself a test message and confirm the form from Formspree's email.
- [ ] **Google and Bing.** Add the site to Google Search Console and Bing Webmaster Tools, and submit `sitemap.xml` to both. Consider a free Google Business Profile with the street address hidden (check with NLG first, since they may already list those offices).
- [ ] **Sitemap dates.** On launch day, change each `<lastmod>` date in `sitemap.xml` to that day's date.
- [ ] **Your profiles.** Add your new website to Psychology Today, Manhattan Alternative, the Women’s Mental Health Consortium, and your NLG page.
- [ ] **Final check.** Open every page on your phone before sharing the link.

## Pages
| Page | File | What's there |
|---|---|---|
| Home | `index.html` | The three groups you see (children, teens, adults), your introduction, specialties, and questions |
| About | `about/index.html` | Your background, approach, types of therapy, communities, and education |
| Services | `services/index.html` | Offices, online therapy, getting started, fees, and insurance |
| Contact | `contact/index.html` | Consultation details, offices, and the contact form |

`sitemap.xml` and `robots.txt` help Google find every page. If you add a page later, add it to `sitemap.xml` too.

## The contact form (on every page)
GitHub Pages can't send email by itself, so the form posts to a form service that emails you each message.

1. Create a free account at formspree.io. The free plan allows 50 messages a month, which is plenty for a private practice.
2. Create a form, set it to send to soniafeigelsontherapy@gmail.com, and copy its endpoint URL (for Formspree it looks like `https://formspree.io/f/abcdwxyz`).
3. Done: every page's form already points to `https://formspree.io/f/mljnweja`.
4. Send yourself a test message from the live site.

The form asks only for name, email, optional phone, who therapy is for, and an optional short note. It includes a hidden spam trap.

## Changing colors or fonts later
- **Link colors:** edit the `COLORS` list at the top of `site.js`. Each link gets the next color in the list.
- **Fonts:** the font names appear in `styles.css`, and the Google Fonts `<link>` in each page loads them.

## How the home page works
"I'm looking for therapy for…" links jump down to the matching section. All three sections are always on the page, so skimmers see every group you work with, and Google reads all of it.
