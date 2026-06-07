# Two Sisters Great Farm — Website

A modern, fully responsive single-page website for **Two Sisters Great Farm** — a year-round goat breeding farm in Kollegala, Karnataka, specialising in **Bannur**, **Boer (Boyar)** and other exotic breeds for both farmers and Bakrid qurbani customers.

Built as a **plain static site** — no build step, no dependencies. Just HTML, CSS and a sprinkle of vanilla JS. Open `index.html` in any browser and it works.

---

## Contact / business details wired in

| What | Value |
| --- | --- |
| Farm | Two Sisters Great Farm |
| Address | Kunagalli – Surapura Road, Bannisarige, Kunagalli, Kollegala, Karnataka 571442 |
| Phone / WhatsApp | +91 77956 61881 |
| Email | syed9331@gmail.com |
| Map | Embedded Google Maps (live, with directions button) |

If any of these change, search-and-replace in `index.html` and update `WHATSAPP_NUMBER` in `js/main.js`.

---

## Sections

- **Hero** — year-round breeding + Bakrid positioning
- **Trust strip** — five quick promises
- **Audiences callout** — "For Farmers & Breeders" vs "For Bakrid & Qurbani"
- **About** the farm
- **Breeds** — featured cards for Bannur & Boer/Boyar + 9 more (Karnataka & Rajasthan specials tagged)
- **Services** — split into "For Farmers" (6) and "For Bakrid" (4) groups
- **Gallery** placeholder tiles
- **Enquiry form** — selectable purpose (breeding / stud / Bakrid / farm visit), opens WhatsApp pre-filled
- **Testimonials**
- **Contact** — address, phone, email, hours, embedded Google Map, "Get directions" button
- **Floating WhatsApp button**

---

## Run it locally

```bash
# from the project root
python3 -m http.server 8080
# then visit http://localhost:8080
```

Or just double-click `index.html`.

---

## Enquiry form — how it works

When a customer submits the form:

1. The form validates required fields client-side.
2. It builds a pre-formatted WhatsApp message with the customer's name, phone, city, enquiry type (breeding stock / stud service / Bakrid / farm visit), preferred breed and weight range.
3. It opens `https://wa.me/917795661881?text=...` in a new tab → customer hits "send" in WhatsApp → message arrives in the farm owner's WhatsApp chat.

### Adding email delivery (Web3Forms)

To **also** receive enquiries by email at `syed9331@gmail.com` (in addition to WhatsApp), get a free [Web3Forms](https://web3forms.com) access key and paste it into the `WEB3FORMS_ACCESS_KEY` constant in `js/main.js`. The form will then send to both destinations.

---

## Deploying (free options)

Static files, so anywhere works:

- **Netlify Drop** — drag the folder onto https://app.netlify.com/drop
- **GitHub Pages** — push to a repo, enable Pages
- **Cloudflare Pages** — connect a Git repo
- **Vercel** — `vercel deploy` from this folder

---

## File structure

```
goat-farm-website/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── icons/
│   │   └── favicon.svg
│   └── img/        (drop real goat photos here)
└── README.md
```

---

## Customising

- **Colour palette** — CSS variables in `css/styles.css` (`:root` block).
- **Logo** — inline SVG in the header (`.brand__mark`) and `assets/icons/favicon.svg`.
- **Photos** — drop into `assets/img/`. Replace gallery `.gallery__item` divs with `<img>` tags.
- **Testimonials** — edit text and authors directly in `index.html`.
