/* ============================================================
   AROMA OF JASMINE — APP LOGIC
   - Renders menu from MENU (menu-data.js)
   - Search + veg/non-veg filter
   - Cart (persisted in localStorage)
   - Stripe checkout via backend (config.js -> CONFIG.API_BASE_URL)
============================================================ */

(function () {
  "use strict";

  /* ---------- Helpers ---------- */

  // Build a food-photo URL for an item. Uses a free, key-less image
  // service (LoremFlickr) so every dish gets a relevant-looking photo
  // out of the box. Replace src in markup later with real photos if
  // you have them — just swap the <img src> per item.
  function imageFor(item) {
    const clean = item.n
      .replace(/\(.*?\)/g, "")
      .replace(/[^a-zA-Z\s]/g, "")
      .trim()
      .toLowerCase();
    const words = clean.split(/\s+/).filter(Boolean);
    const stop = new Set(["with", "and", "pieces", "piece", "single", "egg", "eggs"]);
    const keywords = words.filter(w => !stop.has(w)).slice(0, 2);
    if (keywords.length === 0) keywords.push("indian");
    const tags = encodeURIComponent(keywords.join(",") + ",indianfood");
    // lock= keeps the same photo for the same item on every reload
    const lock = Math.abs(hashCode(item.id)) % 1000;
    return `https://loremflickr.com/320/240/${tags}?lock=${lock}`;
  }

  function hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return hash;
  }

  function formatPrice(amount) {
    return "₹" + amount.toLocaleString("en-IN");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  /* ---------- Cart state ---------- */

  const CART_KEY = "aoj_cart_v1";
  let cart = loadCart();
  let orderType = "pickup";

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  function getQty(id) {
    return cart[id] || 0;
  }

  function setQty(id, qty) {
    if (qty <= 0) {
      delete cart[id];
    } else {
      cart[id] = qty;
    }
    saveCart();
    renderCart();
    renderMenu(); // keep steppers in sync across re-renders
  }

  function addToCart(id) {
    setQty(id, getQty(id) + 1);
    const item = MENU_BY_ID[id];
    showToast(`${item.n} added to cart`);
  }

  function cartCount() {
    return Object.values(cart).reduce((sum, q) => sum + q, 0);
  }

  function cartSubtotal() {
    return Object.entries(cart).reduce((sum, [id, q]) => {
      const item = MENU_BY_ID[id];
      return item ? sum + item.p * q : sum;
    }, 0);
  }

  /* ---------- Render: category tabs ---------- */

  function renderTabs() {
    const tabsEl = document.getElementById("category-tabs");
    tabsEl.innerHTML = "";
    MENU.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = "cat-tab";
      btn.dataset.cat = cat.id;
      btn.innerHTML = `<span class="cat-icon">${cat.icon}</span>${cat.name}`;
      btn.addEventListener("click", () => {
        document.getElementById(`cat-${cat.id}`).scrollIntoView({ behavior: "smooth", block: "start" });
      });
      tabsEl.appendChild(btn);
    });
  }

  /* ---------- Render: menu ---------- */

  let activeDiet = "all";
  let searchTerm = "";

  function itemMatches(item) {
    if (activeDiet === "veg" && !item.v) return false;
    if (activeDiet === "nonveg" && item.v) return false;
    if (searchTerm && !item.n.toLowerCase().includes(searchTerm)) return false;
    return true;
  }

  function renderMenu() {
    const listsEl = document.getElementById("menu-lists");
    const noResults = document.getElementById("no-results");
    listsEl.innerHTML = "";

    let totalVisible = 0;

    MENU.forEach(cat => {
      const visibleItems = cat.items.filter(itemMatches);
      if (visibleItems.length === 0) return;
      totalVisible += visibleItems.length;

      const section = document.createElement("div");
      section.className = "menu-category";
      section.id = `cat-${cat.id}`;

      const title = document.createElement("h3");
      title.className = "menu-category-title";
      title.innerHTML = `<span>${cat.icon}</span> ${cat.name}`;
      section.appendChild(title);

      const grid = document.createElement("div");
      grid.className = "menu-grid";

      visibleItems.forEach(item => {
        grid.appendChild(renderMenuItem(item));
      });

      section.appendChild(grid);
      listsEl.appendChild(section);
    });

    noResults.hidden = totalVisible > 0;
    observeCategories();
  }

  function renderMenuItem(item) {
    const card = document.createElement("div");
    card.className = "menu-item";

    const qty = getQty(item.id);
    const dietDot = item.v ? "dot-veg" : "dot-nonveg";

    card.innerHTML = `
      <div class="menu-item-img">
        <img src="${imageFor(item)}" alt="${item.n}" loading="lazy" />
      </div>
      <div class="menu-item-body">
        <div class="menu-item-top">
          <span class="menu-item-name">
            <span class="veg-dot ${dietDot}" title="${item.v ? 'Vegetarian' : 'Non-Vegetarian'}"></span>
            ${item.n}
          </span>
          <span class="menu-item-leader"></span>
          <span class="menu-item-price">${formatPrice(item.p)}</span>
        </div>
        <div class="menu-item-actions">
          ${qty > 0 ? stepperHTML(item.id, qty) : `<button class="add-btn" data-add="${item.id}">Add</button>`}
        </div>
      </div>
    `;

    const addBtn = card.querySelector("[data-add]");
    if (addBtn) addBtn.addEventListener("click", () => addToCart(item.id));

    const stepper = card.querySelector(".qty-stepper");
    if (stepper) bindStepper(stepper, item.id);

    return card;
  }

  function stepperHTML(id, qty) {
    return `
      <div class="qty-stepper" data-id="${id}">
        <button data-action="dec" aria-label="Decrease quantity">&minus;</button>
        <span>${qty}</span>
        <button data-action="inc" aria-label="Increase quantity">&plus;</button>
      </div>
    `;
  }

  function bindStepper(stepper, id) {
    stepper.querySelector('[data-action="inc"]').addEventListener("click", () => setQty(id, getQty(id) + 1));
    stepper.querySelector('[data-action="dec"]').addEventListener("click", () => setQty(id, getQty(id) - 1));
  }

  /* ---------- Render: cart drawer ---------- */

  function renderCart() {
    const itemsEl = document.getElementById("cart-items");
    const emptyEl = document.getElementById("cart-empty");
    const footerEl = document.getElementById("cart-footer");
    const countEl = document.getElementById("cart-count");
    const subtotalEl = document.getElementById("cart-subtotal");
    const totalEl = document.getElementById("checkout-total");
    const checkoutBtn = document.getElementById("checkout-btn");

    const entries = Object.entries(cart);
    countEl.textContent = cartCount();

    itemsEl.innerHTML = "";

    if (entries.length === 0) {
      emptyEl.hidden = false;
      footerEl.hidden = true;
      checkoutBtn.disabled = true;
      return;
    }

    emptyEl.hidden = true;
    footerEl.hidden = false;
    checkoutBtn.disabled = false;

    entries.forEach(([id, qty]) => {
      const item = MENU_BY_ID[id];
      if (!item) return;
      const li = document.createElement("li");
      li.className = "cart-item";
      li.innerHTML = `
        <div class="cart-item-img"><img src="${imageFor(item)}" alt="${item.n}" loading="lazy" /></div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.n}</div>
          <div class="cart-item-price">${formatPrice(item.p)} &times; ${qty} = ${formatPrice(item.p * qty)}</div>
          <div class="qty-stepper" data-id="${id}" style="margin-top:6px;">
            <button data-action="dec" aria-label="Decrease quantity">&minus;</button>
            <span>${qty}</span>
            <button data-action="inc" aria-label="Increase quantity">&plus;</button>
          </div>
        </div>
        <button class="cart-item-remove" data-remove="${id}" aria-label="Remove item">&times;</button>
      `;
      bindStepper(li.querySelector(".qty-stepper"), id);
      li.querySelector("[data-remove]").addEventListener("click", () => setQty(id, 0));
      itemsEl.appendChild(li);
    });

    const subtotal = cartSubtotal();
    subtotalEl.textContent = formatPrice(subtotal);
    totalEl.textContent = formatPrice(subtotal);
  }

  /* ---------- Cart drawer open/close ---------- */

  function openCart() {
    document.getElementById("cart-drawer").classList.add("open");
    document.getElementById("cart-overlay").classList.add("open");
    document.getElementById("cart-drawer").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    document.getElementById("cart-drawer").classList.remove("open");
    document.getElementById("cart-overlay").classList.remove("open");
    document.getElementById("cart-drawer").setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ---------- Checkout (Stripe) ---------- */

  async function startCheckout() {
    const entries = Object.entries(cart);
    if (entries.length === 0) return;

    const checkoutBtn = document.getElementById("checkout-btn");
    checkoutBtn.disabled = true;
    const originalText = checkoutBtn.innerHTML;
    checkoutBtn.innerHTML = "Redirecting to payment...";

    const items = entries.map(([id, qty]) => {
      const item = MENU_BY_ID[id];
      return { id: item.id, name: item.n, price: item.p, qty };
    });

    try {
      const res = await fetch(`${CONFIG.API_BASE_URL}/create-checkout-session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, orderType, currency: CONFIG.CURRENCY })
      });

      if (!res.ok) throw new Error("Server error");
      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (err) {
      console.error(err);
      showToast("Could not start payment. Please try again.");
      checkoutBtn.disabled = false;
      checkoutBtn.innerHTML = originalText;
    }
  }

  /* ---------- Scroll animation ---------- */

  let observer;
  function observeCategories() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".menu-category").forEach(el => el.classList.add("in-view"));
      return;
    }
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".menu-category").forEach(el => observer.observe(el));
  }

  /* ---------- Init ---------- */

  function init() {
    document.getElementById("year").textContent = new Date().getFullYear();

    renderTabs();
    renderMenu();
    renderCart();

    // Cart open/close
    document.getElementById("cart-toggle").addEventListener("click", openCart);
    document.getElementById("cart-close").addEventListener("click", closeCart);
    document.getElementById("cart-overlay").addEventListener("click", closeCart);

    // Checkout
    document.getElementById("checkout-btn").addEventListener("click", startCheckout);

    // Order type toggle
    document.querySelectorAll(".order-type-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".order-type-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        orderType = btn.dataset.type;
      });
    });

    // Search
    const searchInput = document.getElementById("menu-search");
    searchInput.addEventListener("input", e => {
      searchTerm = e.target.value.trim().toLowerCase();
      renderMenu();
    });

    // Diet filter
    document.querySelectorAll(".diet-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".diet-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeDiet = btn.dataset.diet;
        renderMenu();
      });
    });

    // Mobile nav
    document.getElementById("menu-toggle").addEventListener("click", () => {
      document.getElementById("main-nav").classList.toggle("open");
    });
    document.querySelectorAll(".main-nav a").forEach(a => {
      a.addEventListener("click", () => document.getElementById("main-nav").classList.remove("open"));
    });

    // Highlight active category tab on scroll
    window.addEventListener("scroll", highlightActiveTab, { passive: true });
  }

  function highlightActiveTab() {
    const tabs = document.querySelectorAll(".cat-tab");
    let current = null;
    MENU.forEach(cat => {
      const section = document.getElementById(`cat-${cat.id}`);
      if (!section) return;
      const rect = section.getBoundingClientRect();
      if (rect.top <= 150) current = cat.id;
    });
    tabs.forEach(tab => tab.classList.toggle("active", tab.dataset.cat === current));
  }

  document.addEventListener("DOMContentLoaded", init);
})();
