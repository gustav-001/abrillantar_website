# abrillantar.be

Website for **Abrillantar**, a window cleaning company in Sleidinge (Evergem), Belgium.

It's a plain HTML/CSS site with no WordPress, no build step and no database. It replaces the old WordPress site and reuses its text, logos and photos.

```
index.html              the whole site in English (one page: About, Services, Sectors, Regions, Gallery, Contact)
nl/index.html           the same page in Dutch (served at /nl/)
contact/index.html      redirect so the old /contact/ link keeps working
404.html                "page not found"
assets/css/style.css    all styling (colours at the top)
assets/js/main.js       mobile menu + photo lightbox
assets/img/brand/       logo, favicon
assets/img/work/        job photos (resized, location data removed)
assets/img/clients/     client logos
robots.txt, sitemap.xml for Google
```

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Changing things

- **Text, phone numbers, email:** edit `index.html` (search for the text you want to change). Make the same change in `nl/index.html` so both languages stay in step.
- **Colours:** the variables at the top of `assets/css/style.css`.
- **Add a photo:** put it in `assets/img/work/` (max ~1400 px wide), then copy one of the `<a>…</a>` lines in the Gallery section, in both `index.html` and `nl/index.html` (in the Dutch page the paths start with `../`).

Push to GitHub and the site updates automatically (once hosting is connected, see below).

## Putting it on GitHub

```sh
cd abrillantar-website
git init -b main
git add .
git commit -m "First version of the static site"
# create an empty repo on github.com (no README), then:
git remote add origin https://github.com/<your-account>/abrillantar-website.git
git push -u origin main
```

## Going live (free hosting)

Pick **one**:

**GitHub Pages** (simplest if the repo is on GitHub)
1. Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
2. Custom domain: `www.abrillantar.be` → tick *Enforce HTTPS* once it's available.

**Cloudflare Pages or Netlify**: connect the GitHub repo. Leave the build command empty and set the output folder to `/`.

### DNS: don't break the email

The domain and **email (info@abrillantar.be)** are with **Webdata** (nameservers `ns1/ns2.iezie.eu`). The mailbox is on the same server as the old WordPress site.

In Webdata's DNS settings, change **only the website records**:

| Record | Now | New (GitHub Pages) |
|---|---|---|
| `www` | A 37.252.121.212 | CNAME `<your-account>.github.io` |
| `@` (abrillantar.be) | A 37.252.121.212 | A 185.199.108.153, .109.153, .110.153, .111.153 |

**Leave the `MX` record and `mail` record untouched.** Email keeps working.
Don't cancel the Webdata hosting package until email has been moved or the package has been downgraded to "domain + email". Ask Webdata which options they offer.

## To check before going live

- [ ] **Company number (ondernemingsnummer/BTW)**: Belgian law requires it on the website. Add it in the footer (`index.html`, commented-out line).
- [ ] **Texts**: I wrote the About, Services, Sectors and Regions texts from the photos and the old site. Check that the services and regions are correct.
- [ ] **Client logos**: confirm these are (still) clients and that showing their logo is OK.
- [ ] **WhatsApp**: buttons for Serge and Julian. Remove them if they don't use WhatsApp for work.
- [ ] **Dutch texts** (`nl/index.html`): have a native speaker read them through.
- [ ] **Default language**: English is at `/` and Dutch at `/nl/`. Most customers in Oost-Vlaanderen search in Dutch, so consider swapping them (Dutch at `/`, English at `/en/`).
