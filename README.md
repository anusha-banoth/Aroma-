# Aroma of Jasmine — Website

A full restaurant website with menu, search, veg/non-veg filters, cart, and
Stripe card payments.

```
restaurant/
├── index.html          ← main site
├── css/style.css
├── js/
│   ├── menu-data.js     ← all 160+ menu items (edit prices/items here)
│   ├── config.js        ← set your backend URL here after deploying
│   └── app.js
└── server/               ← payment backend (Node + Express + Stripe)
    ├── server.js
    ├── package.json
    └── .env.example
```

---

## 1. Deploy the website (frontend) — Netlify, ~2 minutes

1. Go to **https://app.netlify.com/drop**
2. Drag the whole `restaurant` folder (the one containing `index.html`)
   onto the page.
3. Netlify gives you a live link instantly, e.g.
   `https://aroma-of-jasmine-123.netlify.app`

   (For a permanent project you can later create a free Netlify account
   and connect it to GitHub, but drag-and-drop works immediately.)

Your site is now live — but the **Pay Now** button needs the backend
below to actually create a payment.

---

## 2. Set up Stripe (takes ~5 minutes)

1. Create a free account at **https://dashboard.stripe.com/register**
2. Once logged in, go to **Developers → API keys**
3. Copy the **Secret key** (starts with `sk_test_...` for testing)

---

## 3. Deploy the payment backend — Render, ~5 minutes

1. Create a free account at **https://render.com**
2. Click **New → Web Service**
3. Choose **"Public Git repository"** and paste your repo URL
   (push the `server` folder to a GitHub repo first), OR use
   **"Upload"** if Render offers it / use Railway as an alternative
   (https://railway.app — also free, drag-and-drop friendly)
4. Settings:
   - **Root directory:** `server`
   - **Build command:** `npm install`
   - **Start command:** `npm start`
5. Add environment variables (Render → Environment tab):
   - `STRIPE_SECRET_KEY` → your Stripe secret key from step 2
   - `FRONTEND_URL` → your Netlify URL from step 1
   - `PORT` → leave blank (Render sets this automatically)
6. Deploy. Render will give you a URL like
   `https://aroma-of-jasmine-api.onrender.com`

---

## 4. Connect frontend to backend

Open `js/config.js` and change:

```js
const CONFIG = {
  API_BASE_URL: "http://localhost:4242",   // ← change this
  ...
};
```

to your Render URL:

```js
const CONFIG = {
  API_BASE_URL: "https://aroma-of-jasmine-api.onrender.com",
  ...
};
```

Then re-upload the `restaurant` folder to Netlify (drag-and-drop again,
or redeploy).

---

## 5. Go live with real payments

While testing, Stripe test mode lets you "pay" with card number
`4242 4242 4242 4242`, any future expiry date, any CVC.

When ready for real customers:

1. In Stripe, complete account activation (business details, bank account).
2. Switch from **test keys** to **live keys** (Developers → API keys →
   toggle "Viewing test data" off).
3. Replace `STRIPE_SECRET_KEY` on Render with your **live** secret key
   (`sk_live_...`).

---

## Editing the menu

Everything is in `js/menu-data.js`. Each category looks like:

```js
{
  id: "snacks",
  name: "Snacks",
  icon: "🥨",
  items: [
    { n: "Masala Kulcha", p: 99, v: true },   // v: true = vegetarian
    ...
  ]
}
```

Add, remove, or edit items/prices here — the site rebuilds the menu
automatically.

## Adding real food photos

Right now every dish shows an automatically-matched stock photo. To use
your own photos:

1. Add your image files to an `assets/` folder (already created).
2. In `js/app.js`, find the `imageFor()` function and point it to your
   image based on `item.id`, e.g.:

```js
const CUSTOM_IMAGES = {
  "biryani-12": "assets/chicken-dum-biryani.jpg"
};
function imageFor(item) {
  if (CUSTOM_IMAGES[item.id]) return CUSTOM_IMAGES[item.id];
  // ...existing code
}
```

---

## Restaurant details (already in the site)

- **Name:** Aroma of Jasmine
- **Address:** Shankarpalli–Hyderabad Road, IBS, Donthanpalle, Telangana 501203
- **Phone / WhatsApp:** 097000 97444
- **Hours:** Daily, 7:00 AM – 11:00 PM
