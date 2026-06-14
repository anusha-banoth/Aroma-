/* ============================================================
   AROMA OF JASMINE — PAYMENT BACKEND
   Simple Express server that creates Stripe Checkout Sessions.

   Run locally:
     1. cd server
     2. npm install
     3. copy .env.example to .env and fill in your Stripe key
     4. npm start

   Deploy: see README.md (Render / Railway instructions)
============================================================ */

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const Stripe = require("stripe");

const app = express();

const PORT = process.env.PORT || 4242;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";
const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;

if (!STRIPE_SECRET_KEY) {
  console.warn(
    "⚠️  STRIPE_SECRET_KEY is not set. Add it to your .env file (see .env.example)."
  );
}

const stripe = Stripe(STRIPE_SECRET_KEY || "sk_test_placeholder");

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", service: "Aroma of Jasmine API" });
});

/**
 * Create a Stripe Checkout Session from the cart sent by the frontend.
 * Body: { items: [{ id, name, price, qty }], orderType: "pickup" | "delivery", currency }
 */
app.post("/create-checkout-session", async (req, res) => {
  try {
    const { items, orderType, currency } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Cart is empty." });
    }

    // Build Stripe line items. Prices are sent in rupees (whole units);
    // Stripe expects the smallest currency unit (paise for INR), so * 100.
    const line_items = items.map(item => ({
      price_data: {
        currency: currency || "inr",
        product_data: { name: item.name },
        unit_amount: Math.round(item.price * 100)
      },
      quantity: item.qty
    }));

    // Optional flat delivery fee — adjust as needed.
    if (orderType === "delivery") {
      line_items.push({
        price_data: {
          currency: currency || "inr",
          product_data: { name: "Delivery Fee" },
          unit_amount: 4000 // ₹40.00
        },
        quantity: 1
      });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items,
      success_url: `${FRONTEND_URL}/?payment=success`,
      cancel_url: `${FRONTEND_URL}/?payment=cancelled`,
      metadata: {
        orderType: orderType || "pickup",
        restaurant: "Aroma of Jasmine"
      }
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe error:", err.message);
    res.status(500).json({ error: "Unable to create checkout session." });
  }
});

app.listen(PORT, () => {
  console.log(`Aroma of Jasmine API running on port ${PORT}`);
});
