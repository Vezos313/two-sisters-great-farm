# How to update the website

Hi! 👋 This guide is for **non-technical people** who want to change text, phone numbers, breeds, services, testimonials or any other content on the **Two Sisters Great Farm** website.

You **do not need to know coding**. You just need to:

1. Have a GitHub account
2. Open one file
3. Change some text
4. Click "Commit"

That's it. The website updates automatically.

---

## ⚡ Where everything lives

All the editable content of the website is in **ONE file**:

```
content.json
```

If you open it on GitHub, you'll see something like this:

```json
{
  "brand": {
    "shortName": "Two Sisters",
    "fullName": "Two Sisters Great Farm",
    "tagline": "Great Farm · Karnataka"
  },
  ...
}
```

You can change any value **between the quotation marks** (`"..."`). The website will update next time someone visits.

---

## 🪜 Step-by-step: Editing on GitHub

1. **Go to your repository on GitHub** (the link your developer gave you).
2. Click on the file named **`content.json`**.
3. In the top-right of that file, click the **✏️ pencil icon** (says "Edit this file").
4. The file opens in an editor — like a Word document, but with code.
5. **Find the text you want to change**, click on it, and type the new version.
   - For example, to update the phone number: find `"+91 77956 61881"` and replace the numbers inside the quotes.
6. Scroll to the bottom and click the green **"Commit changes…"** button.
7. Add a short message like "Updated phone number" and click **"Commit changes"** again.

Done. The website is updated.

---

## ✅ The Golden Rules (very important)

When editing the file, please follow these three rules to avoid breaking the website:

1. **Don't remove the quotation marks `" "`** around text. Only change the text *inside* them.
   - ✅ `"phoneDisplay": "+91 99999 88888"`
   - ❌ `"phoneDisplay": +91 99999 88888` (missing quotes — site breaks)

2. **Don't remove the commas `,`** at the end of lines.
   - ✅ `"shortName": "Two Sisters",`
   - ❌ `"shortName": "Two Sisters"` (missing comma — site breaks)

3. **Don't touch the brackets `{ }` or `[ ]`** — they hold things together.

If you accidentally break something, GitHub keeps a history. Click the **"History"** button on the file to revert to a previous version.

---

## 🎯 What you can change — section by section

### 1. Farm name and tagline

```json
"brand": {
  "shortName": "Two Sisters",
  "fullName": "Two Sisters Great Farm",
  "tagline": "Great Farm · Karnataka",
  "browserTitle": "Two Sisters Great Farm — Goat Breeding & Bakrid Goats · Karnataka",
  "metaDescription": "..."
}
```

- `shortName`: shown in the top-left header (small).
- `fullName`: shown in the footer and used for accessibility.
- `tagline`: small text under the logo.
- `browserTitle`: the title that shows in the browser tab.
- `metaDescription`: shown in Google search results.

### 2. Contact info

```json
"contact": {
  "phoneDisplay":  "+91 77956 61881",
  "phoneTel":      "+917795661881",
  "whatsappNumber":"917795661881",
  "email":         "syed9331@gmail.com",
  "addressLines":  ["Line 1,", "Line 2,", "Line 3"],
  "hours":         "Every day · 7:00 AM – 7:00 PM",
  "mapEmbedUrl":   "...",
  "mapLinkUrl":    "..."
}
```

- `phoneDisplay`: how the phone number looks on the page (with spaces).
- `phoneTel`: same number, **no spaces**, with country code and `+`. Used when someone taps "Call".
- `whatsappNumber`: same number, **no `+`, no spaces** — just digits. Used for WhatsApp.
- `addressLines`: each line of the address as a separate item.
- `mapEmbedUrl`: the embed link from Google Maps (Share → Embed a map).
- `mapLinkUrl`: the normal Google Maps link to your place.

### 3. Top announcement bar

```json
"topbar": {
  "message":  "Open year-round for farmers...",
  "linkText": "Enquire now →",
  "linkHref": "#booking"
}
```

The thin green strip at the very top. Change the message any time — e.g. seasonal offers, holidays.

### 4. Hero (the big top section)

```json
"hero": {
  "eyebrow":          "بسم الله الرحمن الرحيم",
  "headingMain":      "A Year-Round Goat Breeding Farm",
  "headingHighlight": "for Farmers & Families",
  "lead":             "...",
  "stats":            [...],
  "trustBadges":      [...]
}
```

- `headingMain` + `headingHighlight` make the big title (highlight shows in gold).
- `stats`: the three little cards. To **add a stat**, copy one of the items:
  ```json
  { "value": "5000+", "label": "Happy customers" }
  ```
  Add a comma after the previous one and paste a new one.

### 5. The enquiry form

```json
"form": {
  "web3FormsAccessKey": "....",
  "purposes": [...],
  "breeds":   [...],
  "weights":  [...]
}
```

- `web3FormsAccessKey`: the secret key that lets the form email you. **Don't share this publicly.** If it stops working, get a new one at https://web3forms.com.
- `purposes`: the chip selector at the top of the form ("Breeding / Stud / Bakrid / Visit").
- `breeds`: the breed dropdown. **To add a new breed**, add a new line like `"New Breed Name",`
- `weights`: the weight/age dropdown.

### 6. About paragraph

```json
"about": {
  "paragraphs": [
    "First paragraph...",
    "Second paragraph..."
  ],
  "checks": [
    "First bullet point",
    "Second bullet point"
  ]
}
```

To **add a paragraph or bullet**, copy a line, paste it below, and edit it. **Always end with a comma except the last one.**

### 7. Services

```json
"services": {
  "groups": [
    {
      "label": "For Farmers & Breeders",
      "items": [
        { "icon": "🧬", "title": "...", "description": "..." },
        ...
      ]
    },
    {
      "label": "For Bakrid & Qurbani",
      "alt":  true,
      "items": [...]
    }
  ]
}
```

To **add a new service**, copy one of the `{ "icon": ..., "title": ..., "description": ... }` lines and paste it in the right group. You can use any emoji as the icon.

### 8. Gallery

```json
"gallery": {
  "items": [
    { "label": "Bannur · 50 kg", "color1": "#fff", "color2": "#d9c19a" },
    ...
  ]
}
```

Each item is one tile in the gallery. `color1` and `color2` are the gradient colours.

**Tip:** when you have real photos, ask your developer to swap these colour tiles for actual photos.

### 9. Testimonials

```json
"testimonials": {
  "items": [
    {
      "quote":  "What the customer said...",
      "author": "— Customer Name, City"
    },
    ...
  ]
}
```

To **add a testimonial**, copy one of the blocks, paste below, edit. Don't forget the comma between items.

### 10. Footer

```json
"footer": {
  "blurb": "A year-round goat breeding farm in Kollegala...",
  "tagline": "Built with love for the Two Sisters family."
}
```

---

## 🧪 Test before commit

GitHub's editor has a **"Preview changes"** tab. Click it before committing to see if anything looks off (it'll highlight broken JSON in red).

If you want to be extra safe, paste your edited JSON into https://jsonlint.com — it will tell you if there's a typo.

---

## 🆘 Help, I broke something!

Don't panic. Every edit on GitHub is saved as a separate version. To roll back:

1. Open `content.json` on GitHub.
2. Click the **"History"** button (top-right).
3. Pick the last version that worked.
4. Click the **"..."** menu → **"Revert"** → commit.

Site is back to normal in under a minute.

---

## 📞 Still stuck?

Ping your developer — they can usually fix any breakage in 2 minutes. 🙏
