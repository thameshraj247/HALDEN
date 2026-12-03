/* HALDEN STUDIO — HOME Page Bundle (Standalone, photo hero, no WebGL) */

window.Halden = window.Halden || {};

/* Finish labels + hero photographs (one real photo per finish) */
window.Halden.FINISH_PALETTES = {
sand:       { label: "Anodized Sand / Brushed Brass",  photo: "speaker-studio.jpg" },
obsidian:   { label: "Obsidian Slate / Copper Coil",   photo: "speaker-studio.jpg" },
sage:       { label: "Forest Green / Brushed Brass",   photo: "speaker-studio.jpg" },
terracotta: { label: "Terracotta Oxide / Raw Steel",   photo: "speaker-studio.jpg" }
};

function makeSilhouetteThumb(label, bgHex, accentHex) {
var svg =
"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 200'>" +
"<rect width='160' height='200' fill='" + bgHex + "'/>" +
"<circle cx='80' cy='96' r='44' fill='none' stroke='" + accentHex + "' stroke-width='3'/>" +
"<circle cx='80' cy='96' r='16' fill='" + accentHex + "'/>" +
"<text x='80' y='172' text-anchor='middle' font-family='monospace' font-size='12' fill='#191715'>" + label + "</text>" +
"</svg>";
return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

window.Halden.PRODUCTS = [
{
id: "m01",
name: "M-01 Acoustic Monolith",
category: "acoustics",
badge: "Flagship",
price: 1280,
subtitle: "Active Class-AB tabletop monitor",
image: "speaker-studio.jpg",
finishImages: {
sand: "speaker-studio.jpg",
obsidian: "speaker-studio.jpg",
sage: "speaker-studio.jpg",
terracotta: "speaker-studio.jpg"
},
description:
"Machined from a single block of recycled 6061 aluminum with a Danish wool acoustic baffle and fluid-damped brass volume dial. Tuned for near-field warmth and architectural clarity.",
swatches: [
{ key: "sand", name: "Anodized Sand", hex: "#d9cfc0" },
{ key: "obsidian", name: "Obsidian Slate", hex: "#24211f" },
{ key: "sage", name: "Forest Sage", hex: "#4f5d4e" },
{ key: "terracotta", name: "Terracotta Oxide", hex: "#c4512d" }
],
specs: [
{ label: "Output", value: "2 × 85W Class-AB" },
{ label: "Response", value: "42 Hz – 28 kHz" },
{ label: "Connectivity", value: "AirPlay 2 / Optical / Phono" },
{ label: "Mass", value: "6.8 kg Solid Billet" }
]
},
{
id: "t02",
name: "T-02 Belt-Drive Turntable",
category: "acoustics",
badge: "In Stock",
price: 1640,
subtitle: "Smoked walnut & brass tonearm",
image: makeSilhouetteThumb("T-02", "#e4dccd", "#b8965a"),
description:
"A low-resonance vinyl deck pairing a damped aluminum platter with an oil-finished smoked walnut plinth and an unlacquered C360 brass gimbal tonearm.",
swatches: [
{ key: "walnut", name: "Smoked Walnut / Silver", hex: "#5a4534" },
{ key: "obsidian", name: "Ebonized Ash / Brass", hex: "#201e1c" }
],
specs: [
{ label: "Drive", value: "Optical Belt-Drive 33/45" },
{ label: "Platter", value: "3.2 kg Billet Aluminum" },
{ label: "Cartridge", value: "Ortofon Moving Coil" },
{ label: "Plinth", value: "FSC Smoked Walnut" }
]
},
{
id: "h01",
name: "H-01 Planar Studio Headphones",
category: "acoustics",
badge: "Limited",
price: 740,
subtitle: "Open-back olive aluminum",
image: "product-headphones.jpg",
description:
"Ultra-thin 98mm planar magnetic drivers suspended inside bead-blasted sage aluminum earcups, finished with vegetable-tanned espresso leather pads.",
swatches: [
{ key: "sage", name: "Forest Sage / Espresso", hex: "#4f5d4e" },
{ key: "sand", name: "Warm Sand / Cognac", hex: "#d9cfc0" }
],
specs: [
{ label: "Transducer", value: "98 mm Planar Magnetic" },
{ label: "Impedance", value: "38 Ohms" },
{ label: "Cable", value: "Braided OFC 3.5 / 4.4mm" },
{ label: "Weight", value: "365 g" }
]
},
{
id: "l01",
name: "L-01 Spun Shade Desk Lamp",
category: "lighting",
badge: "In Stock",
price: 490,
subtitle: "Terracotta dome & brass dimmer",
image: "product-lamp.jpg",
description:
"Spun steel dome coated in matte iron-oxide terracotta atop a turned solid brass cylinder with a stepless tactile rotary dimmer. Warm 2700K indirect glow.",
swatches: [
{ key: "terracotta", name: "Terracotta / Brass", hex: "#c4512d" },
{ key: "sand", name: "Chalk Bone / Brass", hex: "#e6dfd3" }
],
specs: [
{ label: "Light Source", value: "2700K CRI 97+ LED" },
{ label: "Dimming", value: "Stepless Brass Rotary" },
{ label: "Cord", value: "2.4 m Woven Linen" },
{ label: "Height", value: "340 mm" }
]
},
{
id: "s02",
name: "S-02 Vinyl & Audio Console",
category: "living",
badge: "Made to Order",
price: 2150,
subtitle: "Fumed oak & powder steel",
image: "product-stand.jpg",
description:
"Architectural listening console accommodating up to 240 LPs with concealed cable channels inside powder-coated steel legs and solid fumed Nordic oak shelves.",
swatches: [
{ key: "oak", name: "Fumed Oak / Obsidian", hex: "#433429" },
{ key: "natural", name: "Oiled Oak / Sand", hex: "#b89f7d" }
],
specs: [
{ label: "Capacity", value: "240 Vinyl Records" },
{ label: "Timber", value: "Solid Danish Smoked Oak" },
{ label: "Frame", value: "6mm Laser-Cut Steel" },
{ label: "Dimensions", value: "110 × 44 × 76 cm" }
]
},
{
id: "c04",
name: "C-04 Acoustic Ceramic Vessels",
category: "living",
badge: "In Stock",
price: 220,
subtitle: "Hand-thrown stoneware trio",
image: makeSilhouetteThumb("C-04", "#ebe4d8", "#9f3c1e"),
description:
"Fired in small wood-assisted kilns in Shigaraki. Designed as sculptural desk companions and passive corner sound absorbers for minimalist listening rooms.",
swatches: [
{ key: "terracotta", name: "Burnt Clay & Sand", hex: "#b85535" },
{ key: "ash", name: "Charcoal Ash Glaze", hex: "#4a4642" }
],
specs: [
{ label: "Origin", value: "Shigaraki, Japan" },
{ label: "Clay", value: "Unrefined Stoneware" },
{ label: "Set", value: "3 Sculptural Pieces" },
{ label: "Finish", value: "Raw Mineral Matte" }
]
}
];

/**

HALDEN STUDIO — Storefront, Cart & Checkout Simulation
*/
(function (Halden) {
"use strict";

var STORAGE_KEY = "halden_bag_v1";
var FREE_SHIPPING_THRESHOLD = 1500;

var state = {
category: "all",
sort: "featured",
heroFinish: "sage",
promoApplied: false,
cart: [],
selectedSwatches: {},
activeModalProduct: null,
activeModalFinish: null,
checkoutStep: 1,
customer: { name: "", email: "", address: "", city: "" }
};

function esc(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatMoney(amount) {
return "$" + Number(amount).toLocaleString("en-US");
}

function loadCart() {
try {
var saved = localStorage.getItem(STORAGE_KEY);
if (saved) state.cart = JSON.parse(saved) || [];
} catch (e) {
state.cart = [];
}
}

function saveCart() {
try {
localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
} catch (e) { /* storage unavailable */ }
}

function showToast(message) {
var toast = document.getElementById("toast");
var toastText = document.getElementById("toastText");
if (!toast || !toastText) return;
toastText.textContent = message;
toast.classList.add("is-visible");
clearTimeout(showToast._timer);
showToast._timer = setTimeout(function () {
toast.classList.remove("is-visible");
}, 2600);
}

function getProductById(id) {
return Halden.PRODUCTS.find(function (p) { return p.id === id; });
}

function productImage(product, finishKey) {
return (product.finishImages && product.finishImages[finishKey]) || product.image;
}

function addToCart(productId, finishKey) {
var product = getProductById(productId);
if (!product) return;

var chosenSwatch =
  product.swatches.find(function (s) { return s.key === finishKey; }) ||
  product.swatches[0];

var existing = state.cart.find(function (item) {
  return item.id === product.id && item.finishKey === chosenSwatch.key;
});

if (existing) {
  existing.qty += 1;
} else {
  state.cart.push({
    id: product.id,
    name: product.name,
    price: product.price,
    image: productImage(product, chosenSwatch.key),
    finishKey: chosenSwatch.key,
    finishName: chosenSwatch.name,
    qty: 1
  });
}

saveCart();
renderCart();
if (Halden.playClick) Halden.playClick();
showToast("Added " + product.name + " (" + chosenSwatch.name + ")");

}

/* ---------------- Catalog (only renders if #productGrid exists) ---------------- */
function renderCatalog() {
var grid = document.getElementById("productGrid");
var countEl = document.getElementById("catalogCount");
if (!grid) return;

var items = Halden.PRODUCTS.filter(function (p) {
  return state.category === "all" || p.category === state.category;
});

if (state.sort === "price-asc") {
  items = items.slice().sort(function (a, b) { return a.price - b.price; });
} else if (state.sort === "price-desc") {
  items = items.slice().sort(function (a, b) { return b.price - a.price; });
}

if (countEl) {
  countEl.textContent = "0" + items.length + " Object" + (items.length === 1 ? "" : "s");
}

grid.innerHTML = items.map(function (product) {
  var activeFinish = state.selectedSwatches[product.id] || product.swatches[0].key;
  var swatchesHtml = product.swatches.map(function (s) {
    var cls = s.key === activeFinish ? "mini-swatch is-selected" : "mini-swatch";
    return '<button class="' + cls + '" type="button" data-card-swatch="' + product.id + ":" + s.key + '" style="background:' + s.hex + ';" title="' + esc(s.name) + '" aria-label="Select ' + esc(s.name) + '"></button>';
  }).join("");

  return (
    '<article class="product-card" data-cursor="VIEW">' +
      '<div class="product-card__media">' +
        '<img class="product-card__img" src="' + productImage(product, activeFinish) + '" alt="' + esc(product.name) + '" loading="lazy">' +
        '<span class="product-card__badge">' + esc(product.badge) + '</span>' +
        '<div class="product-card__quickbar">' +
          '<button class="quickbar-btn quickbar-btn--add" type="button" data-quick-add="' + product.id + '">Add to Bag</button>' +
          '<button class="quickbar-btn quickbar-btn--inspect" type="button" data-quick-view="' + product.id + '">Details</button>' +
        '</div>' +
      '</div>' +
      '<div class="product-card__info">' +
        '<div class="product-card__top">' +
          '<h3 class="product-card__title">' + esc(product.name) + '</h3>' +
          '<span class="product-card__price">' + formatMoney(product.price) + '</span>' +
        '</div>' +
        '<p class="product-card__sub">' + esc(product.subtitle) + '</p>' +
        '<div class="product-card__swatches">' + swatchesHtml + '</div>' +
      '</div>' +
    '</article>'
  );
}).join("");

}

/* ---------------- Cart ---------------- */
function calculateTotals() {
var subtotal = state.cart.reduce(function (sum, item) {
return sum + item.price * item.qty;
}, 0);
var discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
return { subtotal: subtotal, discount: discount, total: Math.max(0, subtotal - discount) };
}

function renderCart() {
var countBadge = document.getElementById("cartCount");
var itemsWrap = document.getElementById("cartItems");
var footer = document.getElementById("cartFooter");
var shippingText = document.getElementById("shippingText");
var shippingFill = document.getElementById("shippingFill");
var subtotalEl = document.getElementById("cartSubtotal");
var discountRow = document.getElementById("discountRow");
var discountEl = document.getElementById("cartDiscount");
var totalEl = document.getElementById("cartTotal");

var totalQty = state.cart.reduce(function (s, i) { return s + i.qty; }, 0);
if (countBadge) countBadge.textContent = String(totalQty);

var totals = calculateTotals();
var pct = Math.min(100, Math.round((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100));

if (shippingFill) shippingFill.style.width = pct + "%";
if (shippingText) {
  if (totals.subtotal >= FREE_SHIPPING_THRESHOLD) {
    shippingText.textContent = "Complimentary insured white-glove courier unlocked.";
  } else {
    shippingText.textContent = "Add " + formatMoney(FREE_SHIPPING_THRESHOLD - totals.subtotal) + " more for complimentary white-glove courier";
  }
}

if (!itemsWrap) return;

if (state.cart.length === 0) {
  itemsWrap.innerHTML =
    '<div class="cart-empty">' +
      '<div class="cart-empty__title">Your bag is quiet.</div>' +
      '<p style="font-size:0.9rem;">Explore our numbered Copenhagen editions or order the M-01 Monolith.</p>' +
    '</div>';
  if (footer) footer.style.display = "none";
  return;
}

if (footer) footer.style.display = "flex";

itemsWrap.innerHTML = state.cart.map(function (item, idx) {
  return (
    '<div class="cart-item">' +
      '<img class="cart-item__img" src="' + esc(item.image) + '" alt="' + esc(item.name) + '">' +
      '<div class="cart-item__body">' +
        '<div class="cart-item__top">' +
          '<div>' +
            '<div class="cart-item__name">' + esc(item.name) + '</div>' +
            '<div class="cart-item__variant">' + esc(item.finishName) + '</div>' +
          '</div>' +
          '<span class="font-mono">' + formatMoney(item.price * item.qty) + '</span>' +
        '</div>' +
        '<div class="cart-item__bottom">' +
          '<div class="qty-stepper">' +
            '<button type="button" data-qty-delta="-1" data-idx="' + idx + '" aria-label="Decrease quantity">&minus;</button>' +
            '<span>' + item.qty + '</span>' +
            '<button type="button" data-qty-delta="1" data-idx="' + idx + '" aria-label="Increase quantity">+</button>' +
          '</div>' +
          '<button class="remove-item-btn" type="button" data-remove-idx="' + idx + '">Remove</button>' +
        '</div>' +
      '</div>' +
    '</div>'
  );
}).join("");

if (subtotalEl) subtotalEl.textContent = formatMoney(totals.subtotal);
if (discountRow && discountEl) {
  discountRow.style.display = state.promoApplied ? "flex" : "none";
  discountEl.textContent = "-" + formatMoney(totals.discount);
}
if (totalEl) totalEl.textContent = formatMoney(totals.total);

}

/* ---------------- Overlays ---------------- */
function closeAllOverlays() {
document.getElementById("backdrop").classList.remove("is-open");
["cartDrawer", "productModal", "checkoutModal", "searchOverlay", "mobileDrawer"].forEach(function (id) {
var el = document.getElementById(id);
if (el) {
el.classList.remove("is-open");
el.setAttribute("aria-hidden", "true");
}
});
}

function openCart() {
closeAllOverlays();
document.getElementById("backdrop").classList.add("is-open");
var drawer = document.getElementById("cartDrawer");
drawer.classList.add("is-open");
drawer.setAttribute("aria-hidden", "false");
}

function openProductModal(productId) {
var product = getProductById(productId);
if (!product) return;

state.activeModalProduct = product;
state.activeModalFinish = state.selectedSwatches[product.id] || product.swatches[0].key;

var mediaBox = document.querySelector(".product-modal__media");
if (mediaBox) {
  mediaBox.innerHTML = '<img id="modalImg" src="' + productImage(product, state.activeModalFinish) + '" alt="' + esc(product.name) + '">';
}
document.getElementById("modalCategory").textContent = product.category;
document.getElementById("modalTitle").textContent = product.name;
document.getElementById("modalPrice").textContent = formatMoney(product.price);
document.getElementById("modalDesc").textContent = product.description;

renderModalSwatches();

document.getElementById("modalSpecs").innerHTML = product.specs.map(function (sp) {
  return '<div><span>' + esc(sp.label) + '</span><strong>' + esc(sp.value) + '</strong></div>';
}).join("");

closeAllOverlays();
document.getElementById("backdrop").classList.add("is-open");
var modal = document.getElementById("productModal");
modal.classList.add("is-open");
modal.setAttribute("aria-hidden", "false");

}

function renderModalSwatches() {
var product = state.activeModalProduct;
if (!product) return;
var active = product.swatches.find(function (s) { return s.key === state.activeModalFinish; }) || product.swatches[0];
document.getElementById("modalFinishLabel").textContent = active.name;

var img = document.getElementById("modalImg");
if (img) img.src = productImage(product, active.key);

document.getElementById("modalSwatches").innerHTML = product.swatches.map(function (s) {
  var cls = s.key === active.key ? "swatch-btn is-active" : "swatch-btn";
  return '<button class="' + cls + '" type="button" data-modal-swatch="' + s.key + '" style="background:' + s.hex + ';" aria-label="Select ' + esc(s.name) + '"></button>';
}).join("");

}

/* ---------------- Checkout ---------------- */
function renderCheckoutStep() {
var body = document.getElementById("checkoutBody");
var steps = document.querySelectorAll("#checkoutSteps span");
if (!body) return;

steps.forEach(function (el) {
  el.classList.toggle("is-current", Number(el.getAttribute("data-step")) === state.checkoutStep);
});

var totals = calculateTotals();

if (state.checkoutStep === 1) {
  body.innerHTML =
    '<form id="checkoutStep1Form" class="form-grid">' +
      '<div class="field field--full"><label for="chkName">Full Name</label>' +
        '<input id="chkName" required value="' + esc(state.customer.name) + '" placeholder="Soren Lindqvist"></div>' +
      '<div class="field field--full"><label for="chkEmail">Email Address</label>' +
        '<input id="chkEmail" type="email" required value="' + esc(state.customer.email) + '" placeholder="soren@atelier.dk"></div>' +
      '<div class="field field--full"><label for="chkAddress">Street Address</label>' +
        '<input id="chkAddress" required value="' + esc(state.customer.address) + '" placeholder="Bredgade 45, 2. th"></div>' +
      '<div class="field"><label for="chkCity">City</label>' +
        '<input id="chkCity" required value="' + esc(state.customer.city) + '" placeholder="Copenhagen"></div>' +
      '<div class="field"><label for="chkPost">Postal Code</label>' +
        '<input id="chkPost" required placeholder="1260"></div>' +
      '<div class="field field--full" style="margin-top:0.5rem;">' +
        '<button class="btn btn-primary" type="submit" style="width:100%;">Continue to Courier &amp; Payment — ' + formatMoney(totals.total) + '</button>' +
      '</div>' +
    '</form>';

  document.getElementById("checkoutStep1Form").addEventListener("submit", function (e) {
    e.preventDefault();
    state.customer.name = document.getElementById("chkName").value.trim();
    state.customer.email = document.getElementById("chkEmail").value.trim();
    state.customer.address = document.getElementById("chkAddress").value.trim();
    state.customer.city = document.getElementById("chkCity").value.trim();
    state.checkoutStep = 2;
    renderCheckoutStep();
  });
} else if (state.checkoutStep === 2) {
  body.innerHTML =
    '<form id="checkoutStep2Form" class="form-grid">' +
      '<div class="field field--full" style="padding:0.9rem; background:var(--bg-paper); border-radius:6px;">' +
        '<span class="font-mono" style="color:var(--ink-muted);">SHIPPING TO</span>' +
        '<div style="font-size:0.92rem; margin-top:0.25rem;">' + esc(state.customer.name) + ' — ' + esc(state.customer.address) + ', ' + esc(state.customer.city) + '</div>' +
      '</div>' +
      '<div class="field field--full"><label for="chkCard">Card Number (Demo Simulation)</label>' +
        '<input id="chkCard" required value="4242 •••• •••• 4242"></div>' +
      '<div class="field"><label for="chkExp">Expiry</label><input id="chkExp" required value="09 / 29"></div>' +
      '<div class="field"><label for="chkCvc">CVC</label><input id="chkCvc" required value="884"></div>' +
      '<div class="field"><button class="btn btn-outline" type="button" id="chkBackBtn" style="width:100%;">Back</button></div>' +
      '<div class="field"><button class="btn btn-terracotta" type="submit" style="width:100%;">Authorize ' + formatMoney(totals.total) + '</button></div>' +
    '</form>';

  document.getElementById("chkBackBtn").addEventListener("click", function () {
    state.checkoutStep = 1;
    renderCheckoutStep();
  });

  document.getElementById("checkoutStep2Form").addEventListener("submit", function (e) {
    e.preventDefault();
    state.checkoutStep = 3;
    state.cart = [];
    state.promoApplied = false;
    saveCart();
    renderCart();
    renderCheckoutStep();
  });
} else {
  var orderRef = "HLD-" + Math.floor(100000 + Math.random() * 899999);
  body.innerHTML =
    '<div class="order-confirmation">' +
      '<div class="order-confirmation__badge">&#10003;</div>' +
      '<span class="font-mono" style="color:var(--accent-terracotta);">ORDER REFERENCE ' + orderRef + '</span>' +
      '<h3 class="font-serif" style="font-size:2.2rem; line-height:1.1;">Thank you, ' + esc(state.customer.name || "Collector") + '.</h3>' +
      '<p style="color:var(--ink-secondary); max-width:40ch; font-size:0.94rem;">' +
        'Your Copenhagen workshop build ticket is confirmed. Calibration notes and courier tracking have been prepared for <strong>' + esc(state.customer.email || "your studio") + '</strong>.' +
      '</p>' +
      '<button class="btn btn-primary" type="button" id="chkDoneBtn">Return to Storefront</button>' +
    '</div>';

  document.getElementById("chkDoneBtn").addEventListener("click", closeAllOverlays);
}

}

/* ---------------- Search ---------------- */
function renderSearch(query) {
var container = document.getElementById("searchResults");
if (!container) return;
var q = (query || "").trim().toLowerCase();
var hits = Halden.PRODUCTS.filter(function (p) {
return !q || p.name.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
});

container.innerHTML = hits.map(function (p) {
  return (
    '<button class="search-hit" type="button" data-search-pick="' + p.id + '">' +
      '<img src="' + p.image + '" alt="' + esc(p.name) + '">' +
      '<div>' +
        '<div style="font-family:var(--font-serif); font-size:1.15rem;">' + esc(p.name) + '</div>' +
        '<div class="font-mono" style="color:var(--ink-muted);">' + formatMoney(p.price) + '</div>' +
      '</div>' +
    '</button>'
  );
}).join("");

}

/* ---------------- Hero photo swap ---------------- */
function setHeroPhoto(key) {
var img = document.getElementById("heroPhoto");
var pal = Halden.FINISH_PALETTES[key];
if (!img || !pal || !pal.photo) return;
if (img.getAttribute("src") === pal.photo) return;
var pre = new Image();
pre.onload = function () {
img.classList.add("is-swapping");
setTimeout(function () {
img.src = pal.photo;
img.classList.remove("is-swapping");
}, 300);
};
pre.src = pal.photo;
}

/* ---------------- Init ---------------- */
Halden.initStore = function () {
loadCart();
renderCatalog();
renderCart();
renderSearch("");

// Hero finish switcher (swaps the photograph)
document.querySelectorAll(".swatch-row .swatch-btn[data-finish]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var key = btn.getAttribute("data-finish");
    state.heroFinish = key;
    document.querySelectorAll(".swatch-row .swatch-btn[data-finish]").forEach(function (b) { b.classList.remove("is-active"); });
    btn.classList.add("is-active");
    var pal = Halden.FINISH_PALETTES[key];
    var nameEl = document.getElementById("heroFinishName");
    if (pal && nameEl) nameEl.textContent = pal.label;
    setHeroPhoto(key);
    if (Halden.hero3D && typeof Halden.hero3D.setFinish === "function") Halden.hero3D.setFinish(key);
    if (Halden.playClick) Halden.playClick();
  });
});

var heroOrderBtn = document.getElementById("heroOrderBtn");
if (heroOrderBtn) {
  heroOrderBtn.addEventListener("click", function () {
    addToCart("m01", state.heroFinish);
    openCart();
  });
}

document.querySelectorAll(".filter-tab").forEach(function (tab) {
  tab.addEventListener("click", function () {
    state.category = tab.getAttribute("data-category");
    document.querySelectorAll(".filter-tab").forEach(function (t) { t.classList.remove("is-active"); });
    tab.classList.add("is-active");
    renderCatalog();
    if (Halden.playClick) Halden.playClick();
  });
});

var sortSelect = document.getElementById("sortSelect");
if (sortSelect) {
  sortSelect.addEventListener("change", function () {
    state.sort = sortSelect.value;
    renderCatalog();
  });
}

var grid = document.getElementById("productGrid");
if (grid) {
  grid.addEventListener("click", function (e) {
    var swatchBtn = e.target.closest("[data-card-swatch]");
    if (swatchBtn) {
      var parts = swatchBtn.getAttribute("data-card-swatch").split(":");
      state.selectedSwatches[parts[0]] = parts[1];
      renderCatalog();
      return;
    }
    var addBtn = e.target.closest("[data-quick-add]");
    if (addBtn) {
      var id = addBtn.getAttribute("data-quick-add");
      addToCart(id, state.selectedSwatches[id]);
      openCart();
      return;
    }
    var viewBtn = e.target.closest("[data-quick-view]");
    if (viewBtn) openProductModal(viewBtn.getAttribute("data-quick-view"));
  });
}

document.querySelectorAll(".hotspot").forEach(function (pin) {
  pin.addEventListener("click", function () {
    openProductModal(pin.getAttribute("data-product-id"));
  });
});

document.getElementById("modalSwatches").addEventListener("click", function (e) {
  var btn = e.target.closest("[data-modal-swatch]");
  if (!btn) return;
  state.activeModalFinish = btn.getAttribute("data-modal-swatch");
  renderModalSwatches();
});

document.getElementById("modalAddBtn").addEventListener("click", function () {
  if (!state.activeModalProduct) return;
  addToCart(state.activeModalProduct.id, state.activeModalFinish);
  openCart();
});

document.getElementById("cartItems").addEventListener("click", function (e) {
  var qtyBtn = e.target.closest("[data-qty-delta]");
  if (qtyBtn) {
    var idx = Number(qtyBtn.getAttribute("data-idx"));
    var delta = Number(qtyBtn.getAttribute("data-qty-delta"));
    if (state.cart[idx]) {
      state.cart[idx].qty += delta;
      if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
      saveCart();
      renderCart();
    }
    return;
  }
  var rmBtn = e.target.closest("[data-remove-idx]");
  if (rmBtn) {
    state.cart.splice(Number(rmBtn.getAttribute("data-remove-idx")), 1);
    saveCart();
    renderCart();
  }
});

document.getElementById("promoForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var code = document.getElementById("promoInput").value.trim().toUpperCase();
  if (code === "HALDEN10") {
    state.promoApplied = true;
    renderCart();
    showToast("HALDEN10 applied — 10% studio privilege");
  } else {
    showToast("Try promo code HALDEN10");
  }
});

document.getElementById("cartOpenBtn").addEventListener("click", openCart);
document.getElementById("cartCloseBtn").addEventListener("click", closeAllOverlays);
document.getElementById("modalCloseBtn").addEventListener("click", closeAllOverlays);
document.getElementById("checkoutCloseBtn").addEventListener("click", closeAllOverlays);
document.getElementById("backdrop").addEventListener("click", closeAllOverlays);

document.getElementById("checkoutOpenBtn").addEventListener("click", function () {
  state.checkoutStep = 1;
  renderCheckoutStep();
  closeAllOverlays();
  document.getElementById("backdrop").classList.add("is-open");
  var chk = document.getElementById("checkoutModal");
  chk.classList.add("is-open");
  chk.setAttribute("aria-hidden", "false");
});

document.getElementById("searchOpenBtn").addEventListener("click", function () {
  closeAllOverlays();
  document.getElementById("backdrop").classList.add("is-open");
  var search = document.getElementById("searchOverlay");
  search.classList.add("is-open");
  search.setAttribute("aria-hidden", "false");
  setTimeout(function () { document.getElementById("searchInput").focus(); }, 180);
});
document.getElementById("searchCloseBtn").addEventListener("click", closeAllOverlays);
document.getElementById("searchInput").addEventListener("input", function (e) {
  renderSearch(e.target.value);
});
document.getElementById("searchResults").addEventListener("click", function (e) {
  var pick = e.target.closest("[data-search-pick]");
  if (pick) openProductModal(pick.getAttribute("data-search-pick"));
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeAllOverlays();
});

};
})(window.Halden);

/* ==========================================================================
Shell: audio, cursor, motion, preloader
========================================================================== */
(function (Halden) {
"use strict";

var audioCtx = null, droneOsc = null, droneGain = null, soundEnabled = false;
var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function ensureAudio() {
if (!audioCtx) {
var Ctx = window.AudioContext || window.webkitAudioContext;
if (Ctx) audioCtx = new Ctx();
}
if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
}

Halden.playClick = function () {
if (!soundEnabled) return;
ensureAudio();
if (!audioCtx) return;
var osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
osc.type = "triangle";
osc.frequency.setValueAtTime(520, audioCtx.currentTime);
osc.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + 0.045);
gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.045);
osc.connect(gain); gain.connect(audioCtx.destination);
osc.start(); osc.stop(audioCtx.currentTime + 0.05);
};

function toggleAmbientTone(btn) {
ensureAudio();
if (!audioCtx) return;
soundEnabled = !soundEnabled;
btn.classList.toggle("is-active", soundEnabled);
btn.setAttribute("aria-pressed", String(soundEnabled));
if (soundEnabled) {
droneOsc = audioCtx.createOscillator();
var filter = audioCtx.createBiquadFilter();
droneGain = audioCtx.createGain();
droneOsc.type = "sine"; droneOsc.frequency.value = 110;
filter.type = "lowpass"; filter.frequency.value = 240;
droneGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
droneGain.gain.linearRampToValueAtTime(0.025, audioCtx.currentTime + 0.6);
droneOsc.connect(filter); filter.connect(droneGain); droneGain.connect(audioCtx.destination);
droneOsc.start(); Halden.playClick();
} else if (droneOsc && droneGain) {
droneGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.25);
var oldOsc = droneOsc;
setTimeout(function () { try { oldOsc.stop(); } catch (e) {} }, 280);
droneOsc = null;
}
}

Halden.notify = function (msg) {
var toast = document.getElementById("toast"), toastText = document.getElementById("toastText");
if (toast && toastText) {
toastText.textContent = msg;
toast.classList.add("is-visible");
clearTimeout(Halden.notify._t);
Halden.notify._t = setTimeout(function () { toast.classList.remove("is-visible"); }, 3000);
}
if (Halden.playClick) Halden.playClick();
};

function initCursor() {
var cursor = document.getElementById("studioCursor"), labelEl = document.getElementById("cursorLabel");
if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;
var mx = window.innerWidth / 2, my = window.innerHeight / 2, cx = mx, cy = my;
window.addEventListener("mousemove", function (e) {
mx = e.clientX; my = e.clientY; cursor.classList.add("is-visible");
var labeledTarget = e.target.closest("[data-cursor]");
if (labeledTarget) {
labelEl.textContent = labeledTarget.getAttribute("data-cursor");
cursor.classList.add("is-labeled"); cursor.classList.remove("is-pointer"); return;
}
cursor.classList.remove("is-labeled");
cursor.classList.toggle("is-pointer", Boolean(e.target.closest("a, button, select, input, .chapter-card, .material-row, .process-step")));
});
document.addEventListener("mouseleave", function () { cursor.classList.remove("is-visible"); });
(function follow() { cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2; cursor.style.transform = "translate3d(" + cx + "px, " + cy + "px, 0)"; requestAnimationFrame(follow); })();
}

Halden.playHeroReveal = function () {
if (typeof gsap === "undefined" || reduceMotion) return;
var header = document.getElementById("siteHeader");
if (header) gsap.fromTo(header, { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", clearProps: "transform" });
var lines = document.querySelectorAll(".hero-line");
if (lines.length) gsap.fromTo(lines, { yPercent: 115 }, { yPercent: 0, duration: 1.05, stagger: 0.11, ease: "power3.out", clearProps: "transform" });
var heroMeta = document.querySelectorAll(".hero__meta-row, .hero__lead, .hero-finish, .hero__cta-row");
if (heroMeta.length) gsap.fromTo(heroMeta, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, delay: 0.16, ease: "power2.out", clearProps: "transform,opacity" });
var stage = document.getElementById("heroStage");
var heroCanvas = document.getElementById("heroCanvas");
if (stage) gsap.set(stage, { opacity: 1 });
if (heroCanvas) gsap.set(heroCanvas, { clearProps: "transform" });
};

Halden.initSharedMotionAndShell = function () {
initCursor();
if (typeof Lenis !== "undefined" && !reduceMotion) {
Halden.lenis = new Lenis({ duration: 0.85, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
}
if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined" && !reduceMotion) {
gsap.registerPlugin(ScrollTrigger);
if (Halden.lenis) {
Halden.lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add(function (time) { Halden.lenis.raf(time * 1000); });
gsap.ticker.lagSmoothing(0);
}
var statBoxes = document.querySelectorAll(".stat-box");
if (statBoxes.length) {
gsap.from(statBoxes, { y: 26, opacity: 0, duration: 0.75, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: ".manifesto-band", start: "top 75%", once: true } });
}
document.querySelectorAll(".about-reveal, .reveal-up").forEach(function (block) {
gsap.from(block, { y: 34, opacity: 0, duration: 0.85, ease: "power2.out", scrollTrigger: { trigger: block, start: "top 85%", once: true } });
});
document.querySelectorAll(".reveal-stagger").forEach(function (group) {
if (!group.children.length) return;
gsap.from(group.children, { y: 28, opacity: 0, duration: 0.72, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: group, start: "top 82%", once: true } });
});
} else if (Halden.lenis) {
(function raf(t) { Halden.lenis.raf(t); requestAnimationFrame(raf); })(0);
}

document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener("click", function (e) {
    var href = anchor.getAttribute("href");
    if (!href || href === "#") return;
    var target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    if (Halden.lenis) Halden.lenis.scrollTo(target, { offset: -20 });
    else target.scrollIntoView({ behavior: "smooth" });
  });
});

var header = document.getElementById("siteHeader");
window.addEventListener("scroll", function () { if (header) header.classList.toggle("is-scrolled", window.scrollY > 36); }, { passive: true });
var soundBtn = document.getElementById("soundToggle");
if (soundBtn) soundBtn.addEventListener("click", function () { toggleAmbientTone(soundBtn); });

var mobileDrawer = document.getElementById("mobileDrawer");
var mobileOpenBtn = document.getElementById("mobileMenuBtn");
var mobileCloseBtn = document.getElementById("mobileCloseBtn");
if (mobileOpenBtn && mobileDrawer) mobileOpenBtn.addEventListener("click", function () { mobileDrawer.classList.add("is-open"); mobileDrawer.setAttribute("aria-hidden", "false"); });
if (mobileCloseBtn && mobileDrawer) mobileCloseBtn.addEventListener("click", function () { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); });
document.querySelectorAll(".mobile-link").forEach(function (l) { l.addEventListener("click", function () { if (mobileDrawer) { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); } }); });

var newsletterForm = document.getElementById("newsletterForm");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault(); newsletterForm.reset();
    Halden.notify("Dispatch confirmed — use code HALDEN10 at checkout");
  });
}

};

Halden.runPreloader = function (onFinish) {
var loader = document.getElementById("preloader"), countEl = document.getElementById("preloaderCount"), barEl = document.getElementById("preloaderBar");
if (!loader) { setTimeout(onFinish, 60); return; }
var isFast = loader.getAttribute("data-fast") === "true", progress = 0, finished = false;

function finish() {
  if (finished) return;
  finished = true;
  loader.classList.add("is-done");
  setTimeout(onFinish, 720);
}

var step = setInterval(function () {
  progress = Math.min(100, progress + (isFast ? 22 : Math.floor(Math.random() * 14) + 10));
  if (countEl) countEl.textContent = String(progress).padStart(2, "0");
  if (barEl) barEl.style.width = progress + "%";
  if (progress >= 100) {
    clearInterval(step);
    setTimeout(finish, isFast ? 120 : 180);
  }
}, isFast ? 32 : 48);

// Safety net: never leave the curtain stuck
setTimeout(finish, 4000);

};
})(window.Halden);

/* ==========================================================================
Soundwave lab (2D canvas) + boot
========================================================================== */
(function (Halden) {
"use strict";

function initSoundwaveLab() {
var waveCanvas = document.getElementById("soundwaveCanvas");
var roomSlider = document.getElementById("roomSizeSlider");
var roomVal = document.getElementById("roomSizeVal");
if (!waveCanvas || !roomSlider) return;

var wctx = waveCanvas.getContext("2d");
var roomSqm = Number(roomSlider.value) || 28;
var phase = 0, visible = true, w = 0, h = 0;

roomSlider.addEventListener("input", function () {
  roomSqm = Number(roomSlider.value);
  if (roomVal) roomVal.textContent = roomSqm + " m²";
});

function resizeCanvas() {
  var nw = waveCanvas.offsetWidth, nh = waveCanvas.offsetHeight;
  if (nw !== w || nh !== h) {
    w = waveCanvas.width = nw;
    h = waveCanvas.height = nh;
  }
}

if ("IntersectionObserver" in window) {
  new IntersectionObserver(function (entries) {
    visible = entries[0].isIntersecting;
  }).observe(waveCanvas);
}

(function drawWave() {
  requestAnimationFrame(drawWave);
  if (!visible || document.hidden) return;
  resizeCanvas();
  if (!w || !h) return;
  wctx.clearRect(0, 0, w, h);
  phase += 0.035;
  for (var band = 0; band < 3; band++) {
    wctx.beginPath();
    wctx.strokeStyle = band === 0 ? "#c4512d" : (band === 1 ? "#b8965a" : "rgba(25,23,21,0.35)");
    wctx.lineWidth = band === 0 ? 2.4 : 1.4;
    for (var x = 0; x <= w; x += 6) {
      var amp = (h * 0.24) * (0.6 + roomSqm / 90) * (1 - band * 0.22);
      var freq = (0.012 + band * 0.008) * (1 + (60 - roomSqm) * 0.006);
      var y = h / 2 + Math.sin(x * freq + phase + band * 1.1) * amp * Math.sin((x / w) * Math.PI);
      if (x === 0) wctx.moveTo(x, y); else wctx.lineTo(x, y);
    }
    wctx.stroke();
  }
})();

}

document.addEventListener("DOMContentLoaded", function () {
if (typeof Halden.initHero3D === "function") Halden.initHero3D();
Halden.runPreloader(function () {
  Halden.playHeroReveal();
  if (typeof Halden.triggerHeroSpeakerLanding === "function") Halden.triggerHeroSpeakerLanding();
  if (typeof Halden.triggerHeroHangingLampDrop === "function") Halden.triggerHeroHangingLampDrop();
});
try { Halden.initStore(); } catch (e) { console.error(e); }
try {
  Halden.initSharedMotionAndShell();
  initSoundwaveLab();
} catch (e) { console.error(e); }

});
})(window.Halden);
/* ==========================================================================
HALDEN STUDIO — Luxury Architectural Exhibition PBR 3D Monolith (Three.js)
========================================================================== */
(function (Halden) {
"use strict";
if (typeof THREE === "undefined") return;

var FINISHES = {
sage:       { body: "#263E35", grille: "#C9B89D", accent: "#C5A46D", knob: "#B89656", base: "#DDD0BC", rough: 0.34, metal: 0.16 },
sand:       { body: "#d4c7b3", grille: "#C9B89D", accent: "#C5A46D", knob: "#B89656", base: "#DDD0BC", rough: 0.34, metal: 0.72 },
obsidian:   { body: "#262321", grille: "#312d2a", accent: "#c4663c", knob: "#b85a32", base: "#2a2623", rough: 0.38, metal: 0.72 },
terracotta: { body: "#b24c2d", grille: "#C9B89D", accent: "#C5A46D", knob: "#B89656", base: "#DDD0BC", rough: 0.40, metal: 0.48 }
};

var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function linearColor(hex) {
return new THREE.Color(hex).convertSRGBToLinear();
}

function makeCanvasTex(size, draw, repeat, isSRGB) {
var c = document.createElement("canvas");
c.width = c.height = size;
draw(c.getContext("2d"), size);
var t = new THREE.CanvasTexture(c);
t.wrapS = t.wrapT = THREE.RepeatWrapping;
if (repeat) t.repeat.set(repeat, repeat);
if (isSRGB) t.encoding = THREE.sRGBEncoding;
t.anisotropy = 8;
return t;
}

/* Fine anisotropic bead-blasted / brushed 6061 aluminum micro-grain */
function createBrushedMetalMap() {
return makeCanvasTex(512, function (g, s) {
g.fillStyle = "#8a8a8a";
g.fillRect(0, 0, s, s);
for (var y = 0; y < s; y++) {
var v = 114 + Math.floor(Math.random() * 34);
g.fillStyle = "rgb(" + v + "," + v + "," + v + ")";
g.fillRect(0, y, s, 1);
}
for (var i = 0; i < 650; i++) {
var tone = Math.random() > 0.5 ? 162 : 104;
g.fillStyle = "rgba(" + tone + "," + tone + "," + tone + ",0.18)";
g.fillRect(Math.random() * s, Math.random() * s, 28 + Math.random() * 90, 1);
}
}, 2.5, false);
}

/* Natural woven linen acoustic textile (macro flax warp/weft scaled to avoid mipmap blur) */
function createAcousticWeaveMap() {
return makeCanvasTex(512, function (g, s) {
g.fillStyle = "#dfd2be";
g.fillRect(0, 0, s, s);
var step = 16;
for (var y = 0; y < s; y += step) {
for (var x = 0; x < s; x += step) {
var even = ((x / step) + (y / step)) % 2 === 0;
g.fillStyle = even ? "#f6efe3" : "#b9a385";
g.fillRect(x + 1, y + 1, step - 3, step - 3);
g.fillStyle = even ? "rgba(130, 108, 82, 0.28)" : "rgba(255, 250, 240, 0.35)";
g.fillRect(x, y + Math.floor(step * 0.45), step, 2);
}
}
for (var i = 0; i < 900; i++) {
g.fillStyle = Math.random() > 0.48 ? "rgba(255,252,246,0.34)" : "rgba(112,92,68,0.28)";
g.fillRect(Math.random() * s, Math.random() * s, 2 + Math.random() * 14, 1.5);
}
}, 3.4, true);
}

/* Honed Roman Travertine mineral striations and organic pores */
function createTravertineMap() {
return makeCanvasTex(512, function (g, s) {
g.fillStyle = "#ede3d3";
g.fillRect(0, 0, s, s);
for (var y = 0; y < s; y += 3) {
var tint = Math.sin(y * 0.05) * 11 + (Math.random() - 0.5) * 14;
var v = Math.min(246, Math.max(198, 226 + tint));
g.fillStyle = "rgba(" + Math.round(v) + "," + Math.round(v - 6) + "," + Math.round(v - 14) + ",0.65)";
g.fillRect(0, y, s, 2);
}
for (var i = 0; i < 950; i++) {
g.fillStyle = Math.random() > 0.36 ? "rgba(112,86,58,0.42)" : "rgba(255,250,242,0.36)";
g.fillRect(Math.random() * s, Math.random() * s, 4 + Math.random() * 28, 1.5 + Math.random() * 3);
}
}, 1.0, true);
}

/* Wide soft ambient occlusion grounding disc */
function createAmbientShadowTex() {
var c = document.createElement("canvas");
c.width = c.height = 256;
var g = c.getContext("2d");
var grad = g.createRadialGradient(128, 128, 18, 128, 128, 122);
grad.addColorStop(0, "rgba(20, 17, 14, 0.34)");
grad.addColorStop(0.48, "rgba(20, 17, 14, 0.14)");
grad.addColorStop(1, "rgba(20, 17, 14, 0)");
g.fillStyle = grad;
g.fillRect(0, 0, 256, 256);
return new THREE.CanvasTexture(c);
}

/* Architectural daylight studio light-room for realistic metallic reflections */
function buildExhibitionEnv(renderer) {
var pmrem = new THREE.PMREMGenerator(renderer);
pmrem.compileEquirectangularShader();
var envScene = new THREE.Scene();
envScene.background = new THREE.Color(0x2a2420);

function panel(w, h, hex, mul, pos) {
  var mat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(hex).multiplyScalar(mul),
    side: THREE.DoubleSide
  });
  var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.position.set(pos[0], pos[1], pos[2]);
  m.lookAt(0, 0, 0);
  envScene.add(m);
}

panel(12, 8, 0xfff3e2, 4.4, [-4, 8.5, 4]);      // Upper-left sunlit window diffuser
panel(5, 9, 0xffeed6, 3.2, [8.5, 2.5, 4.5]);    // Warm right fill card
panel(7, 6, 0xffe2b4, 3.0, [-2.4, 3.2, 9.5]);   // Front-upper golden softbox (illuminates gold center cap & brass ring)
panel(5, 6, 0xf7d294, 2.2, [2.8, -0.6, 9.2]);   // Front-right warm antique gold bounce
panel(6, 8, 0xd8e0ea, 1.4, [-8.5, 1.8, -2]);    // Subtle cool architectural skylight bounce
panel(9, 4, 0xd4845a, 1.5, [1.5, 2.5, -8.5]);   // Warm terracotta rim reflection

// Dark negative-fill strips create high-contrast crisp edges on machined brass & aluminum
panel(3.5, 10, 0x151210, 1, [4.5, 1, 7.5]);
panel(3.5, 10, 0x151210, 1, [-5.5, 1, 7]);

var floor = new THREE.Mesh(
  new THREE.PlaneGeometry(36, 36),
  new THREE.MeshBasicMaterial({ color: 0x6c5e50 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -3.2;
envScene.add(floor);

var rt = pmrem.fromScene(envScene, 0.035);
pmrem.dispose();
return rt.texture;

}

function createRoundedShape(w, h, r) {
var s = new THREE.Shape(), x = -w / 2, y = -h / 2;
s.moveTo(x, y + r);
s.lineTo(x, y + h - r);
s.quadraticCurveTo(x, y + h, x + r, y + h);
s.lineTo(x + w - r, y + h);
s.quadraticCurveTo(x + w, y + h, x + w, y + h - r);
s.lineTo(x + w, y + r);
s.quadraticCurveTo(x + w, y, x + w - r, y);
s.lineTo(x + r, y);
s.quadraticCurveTo(x, y, x, y + r);
return s;
}

function buildExhibitionRig(f) {
var root = new THREE.Group();
var brushed = createBrushedMetalMap();
var fabric = createAcousticWeaveMap();
var trav = createTravertineMap();

var bodyMat = new THREE.MeshStandardMaterial({
  color: linearColor(f.body),
  roughness: f.rough,
  metalness: f.metal,
  roughnessMap: brushed,
  bumpMap: brushed,
  bumpScale: 0.005,
  envMapIntensity: 0.92
});

var baseMat = new THREE.MeshStandardMaterial({
  color: linearColor(f.base),
  map: trav,
  bumpMap: trav,
  bumpScale: 0.02,
  roughness: 0.88,
  metalness: 0.02
});

var grilleMat = new THREE.MeshStandardMaterial({
  color: linearColor(f.grille),
  map: fabric,
  bumpMap: fabric,
  bumpScale: 0.068,
  roughness: 0.94,
  metalness: 0.02
});

var brassMat = new THREE.MeshStandardMaterial({
  color: linearColor(f.accent),
  roughness: 0.24,
  metalness: 0.86,
  roughnessMap: brushed,
  bumpMap: brushed,
  bumpScale: 0.003,
  envMapIntensity: 1.55
});

var knobMat = new THREE.MeshStandardMaterial({
  color: linearColor(f.knob || f.accent),
  roughness: 0.25,
  metalness: 0.85,
  roughnessMap: brushed,
  bumpMap: brushed,
  bumpScale: 0.004,
  envMapIntensity: 1.65
});

var seamMat = new THREE.MeshStandardMaterial({
  color: 0x1b1816,
  roughness: 0.55,
  metalness: 0.45
});

// 1. Chamfered Roman Travertine Plinth + Isolation Feet
var baseG = new THREE.Group();
var plinthGeo = new THREE.ExtrudeGeometry(createRoundedShape(2.38, 1.4, 0.05), {
  depth: 0.18,
  bevelEnabled: true,
  bevelSegments: 3,
  steps: 1,
  bevelSize: 0.022,
  bevelThickness: 0.022
});
plinthGeo.center();
var plinth = new THREE.Mesh(plinthGeo, baseMat);
plinth.rotation.x = Math.PI / 2;
plinth.position.y = -1.24;
baseG.add(plinth);

var footGeo = new THREE.CylinderGeometry(0.115, 0.13, 0.105, 32);
[[-0.94, -0.46], [0.94, -0.46], [-0.94, 0.46], [0.94, 0.46]].forEach(function (p) {
  var ft = new THREE.Mesh(footGeo, knobMat);
  ft.position.set(p[0], -1.40, p[1]);
  baseG.add(ft);
});
root.add(baseG);

// 2. CNC Milled 6061 Aluminum Unibody Enclosure
var chassisG = new THREE.Group();
var bodyGeo = new THREE.ExtrudeGeometry(createRoundedShape(2.26, 2.14, 0.24), {
  depth: 1.04,
  bevelEnabled: true,
  bevelSegments: 8,
  steps: 1,
  bevelSize: 0.06,
  bevelThickness: 0.06
});
bodyGeo.center();
chassisG.add(new THREE.Mesh(bodyGeo, bodyMat));

var backPlate = new THREE.Mesh(new THREE.BoxGeometry(1.74, 1.64, 0.06), seamMat);
backPlate.position.set(0, 0, -0.56);
chassisG.add(backPlate);
root.add(chassisG);

// 3. Recessed Shadow-Gap Acoustic Bezel, Woven Grille & Turned Brass Phase Plug
var grilleG = new THREE.Group();
var shadowBezel = new THREE.Mesh(new THREE.TorusGeometry(0.865, 0.022, 16, 72), seamMat);
shadowBezel.position.set(0, -0.02, 0.59);
grilleG.add(shadowBezel);

var disc = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 0.05, 72), grilleMat);
disc.rotation.x = Math.PI / 2;
disc.position.set(0, -0.02, 0.61);
grilleG.add(disc);

var outerTrim = new THREE.Mesh(new THREE.TorusGeometry(0.848, 0.032, 24, 72), brassMat);
outerTrim.position.set(0, -0.02, 0.632);
grilleG.add(outerTrim);

var phaseDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.182, 0.192, 0.042, 64), knobMat);
phaseDisc.rotation.x = Math.PI / 2;
phaseDisc.position.set(0, -0.02, 0.648);
grilleG.add(phaseDisc);

var phaseBevel = new THREE.Mesh(new THREE.TorusGeometry(0.179, 0.009, 16, 64), knobMat);
phaseBevel.position.set(0, -0.02, 0.666);
grilleG.add(phaseBevel);

var plugCollar = new THREE.Mesh(
  new THREE.TorusGeometry(0.193, 0.006, 12, 64),
  new THREE.MeshStandardMaterial({ color: 0x5c4322, roughness: 0.42, metalness: 0.72 })
);
plugCollar.position.set(0, -0.02, 0.635);
grilleG.add(plugCollar);
root.add(grilleG);

// 4. Knurled Antique Gold Rotary Volume Encoder & Push-Push Plunger
var dialG = new THREE.Group();
dialG.position.set(0.66, 1.135, 0.16);
dialG.add(new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.24, 0.036, 40), seamMat));

var dialPlunger = new THREE.Group();
var knob = new THREE.Mesh(new THREE.CylinderGeometry(0.188, 0.188, 0.145, 48), knobMat);
knob.position.y = 0.088;
dialPlunger.add(knob);

var dialHits = [knob];
var ribGeo = new THREE.BoxGeometry(0.01, 0.135, 0.012);
for (var k = 0; k < 32; k++) {
  var ang = (k / 32) * Math.PI * 2;
  var rib = new THREE.Mesh(ribGeo, knobMat);
  rib.position.set(Math.sin(ang) * 0.188, 0.088, Math.cos(ang) * 0.188);
  rib.rotation.y = ang;
  dialPlunger.add(rib);
  dialHits.push(rib);
}

var ind = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.015, 0.11), seamMat);
ind.position.set(0, 0.162, 0.055);
dialPlunger.add(ind);
dialHits.push(ind);

var dialHitProxy = new THREE.Mesh(
  new THREE.CylinderGeometry(0.265, 0.265, 0.24, 16),
  new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
);
dialHitProxy.position.y = 0.095;
dialPlunger.add(dialHitProxy);
dialHits.push(dialHitProxy);

dialG.add(dialPlunger);
root.add(dialG);

// 5. Subtle Architectural Acoustic Resonance Hairline Rings (minimal, non-glowing)
var waveRings = [];
for (var w = 0; w < 2; w++) {
  var wMat = new THREE.MeshBasicMaterial({
    color: f.accent,
    transparent: true,
    opacity: 0,
    depthWrite: false
  });
  var wMesh = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.006, 8, 72), wMat);
  wMesh.position.set(0, -0.02, 0.65);
  root.add(wMesh);
  waveRings.push({ mesh: wMesh, mat: wMat, offset: w * 0.5 });
}

var aoPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(3.8, 2.8),
  new THREE.MeshBasicMaterial({ map: createAmbientShadowTex(), transparent: true, depthWrite: false })
);
aoPlane.rotation.x = -Math.PI / 2;
aoPlane.position.y = -1.435;
root.add(aoPlane);

root.traverse(function (o) {
  if (o.isMesh && o !== aoPlane && o !== dialHitProxy) {
    o.castShadow = true;
    o.receiveShadow = true;
  }
});
waveRings.forEach(function (wr) { wr.mesh.castShadow = false; wr.mesh.receiveShadow = false; });

return {
  root: root,
  dialG: dialG,
  dialPlunger: dialPlunger,
  dialHits: dialHits,
  grilleG: grilleG,
  waveRings: waveRings,
  mats: { body: bodyMat, base: baseMat, grille: grilleMat, brass: brassMat, knob: knobMat }
};
}

function initExhibitionHero() {
var canvas = document.getElementById("heroCanvas");
var stage = document.getElementById("heroStage");
if (!canvas || !stage) return null;

var renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
} catch (e) {
  return null;
}

renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.96;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

var scene = new THREE.Scene();
scene.environment = buildExhibitionEnv(renderer);

var camera = new THREE.PerspectiveCamera(31, 1, 0.1, 100);
camera.position.set(0.04, 0.44, 7.65);
camera.lookAt(0, 0.02, 0);

var heroHemi = new THREE.HemisphereLight(0xfff6e9, 0x9b8d7c, 0.38);
scene.add(heroHemi);

var key = new THREE.DirectionalLight(0xfff1dc, 1.55);
key.position.set(-4.2, 6.4, 4.8);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
key.shadow.camera.left = key.shadow.camera.bottom = -4;
key.shadow.camera.right = key.shadow.camera.top = 4;
key.shadow.camera.far = 22;
key.shadow.radius = 4;
key.shadow.bias = -0.0004;
key.shadow.normalBias = 0.018;
scene.add(key);

var fill = new THREE.DirectionalLight(0xdfe7f0, 0.42);
fill.position.set(4.5, 2.8, 4.0);
scene.add(fill);

var rim = new THREE.DirectionalLight(0xd9845a, 0.62);
rim.position.set(2.5, 3.6, -4.8);
scene.add(rim);

var darkPendantLight = new THREE.PointLight(0xffb44c, 0, 14, 1.25);
darkPendantLight.position.set(0.18, 3.6, 1.5);
scene.add(darkPendantLight);

var speakerStage = new THREE.Group();
scene.add(speakerStage);

var floorMat = new THREE.ShadowMaterial({ opacity: 0.0 });
var floor = new THREE.Mesh(
  new THREE.PlaneGeometry(16, 16),
  floorMat
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -1.435;
floor.receiveShadow = true;
speakerStage.add(floor);

var rig = buildExhibitionRig(FINISHES.sage);
speakerStage.add(rig.root);
speakerStage.position.set(-0.24, -0.06, 0);

function syncHeroSceneTheme() {
  var darkNow = document.documentElement.getAttribute("data-theme") === "dark";
  renderer.toneMappingExposure = darkNow ? 1.04 : 0.96;
  heroHemi.intensity = darkNow ? 0.24 : 0.38;
  heroHemi.groundColor.setHex(darkNow ? 0x261b10 : 0x9b8d7c);
  key.color.setHex(darkNow ? 0xffdbab : 0xfff1dc);
  key.intensity = darkNow ? 1.05 : 1.55;
  fill.color.setHex(darkNow ? 0xffe4bd : 0xdfe7f0);
  fill.intensity = darkNow ? 0.28 : 0.42;
  rim.color.setHex(darkNow ? 0xeb9252 : 0xd9845a);
  rim.intensity = darkNow ? 1.55 : 0.62;
  darkPendantLight.intensity = darkNow ? 5.6 : 0;
}
syncHeroSceneTheme();
if ("MutationObserver" in window) {
  new MutationObserver(syncHeroSceneTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
}

var introStartPx = -Math.max(780, Math.round((window.innerHeight || 900) * 1.05));
var intro = {
  started: false,
  active: false,
  done: false,
  startMs: 0,
  t: 0,
  duration: 1.25,
  offsetPx: introStartPx,
  liftY: 0.34,
  tiltX: -0.11
};
Halden.triggerHeroSpeakerLanding = function () {
  if (intro.started) return;
  intro.started = true;
  intro.active = true;
  intro.startMs = performance.now();
  intro.t = 0;
};
setTimeout(function () {
  if (!intro.started && typeof Halden.triggerHeroSpeakerLanding === "function") {
    Halden.triggerHeroSpeakerLanding();
  }
}, 4200);



var st = {
  drag: false, px: 0, py: 0,
  yaw: -0.34, pitch: 0.08, userYaw: 0, pitchT: 0.08, scrollTilt: 0, scrollDockYaw: 0,
  hoverX: 0, hoverY: 0, finishSpin: 0, dialRot: 0,
  colors: {
    body: linearColor(FINISHES.sage.body),
    grille: linearColor(FINISHES.sage.grille),
    brass: linearColor(FINISHES.sage.accent),
    knob: linearColor(FINISHES.sage.knob),
    base: linearColor(FINISHES.sage.base)
  }
};

var homeSlot = document.getElementById("heroStageHomeSlot");
var spotSlot = document.getElementById("spotlightStageSlot");
var heroCopy = document.querySelector(".hero__copy");
var heroPillars = document.getElementById("heroPillars");
var heroCallouts = document.getElementById("heroCallouts");
var spotlightCopy = document.getElementById("spotlightCopy");
var calloutEls = heroCallouts ? [
  { key: "dial", local: new THREE.Vector3(0.66, 1.24, 0.24), pin: document.getElementById("pinDial"), pill: document.getElementById("pillDial"), line: document.getElementById("calloutLineDial"), end: [70, 15], bend: -8 },
  { key: "body", local: new THREE.Vector3(-0.88, 0.52, 0.60), pin: document.getElementById("pinBody"), pill: document.getElementById("pillBody"), line: document.getElementById("calloutLineBody"), end: [17, 30], bend: -6 },
  { key: "grille", local: new THREE.Vector3(0.46, -0.04, 0.68), pin: document.getElementById("pinGrille"), pill: document.getElementById("pillGrille"), line: document.getElementById("calloutLineGrille"), end: [72, 54], bend: -5 },
  { key: "base", local: new THREE.Vector3(-0.36, -1.24, 0.72), pin: document.getElementById("pinBase"), pill: document.getElementById("pillBase"), line: document.getElementById("calloutLineBase"), end: [58, 86], bend: 6 }
] : [];
var projVec = new THREE.Vector3();

var dialRaycaster = new THREE.Raycaster();
var dialPointerNdc = new THREE.Vector2();
var powerHudBtn = document.getElementById("speakerPowerHud");
var powerHudText = document.getElementById("speakerPowerText");
var pillDialEl = document.getElementById("pillDial");
var pinDialEl = document.getElementById("pinDial");

var speakerMusic = (function () {
  var ctx = null, masterGain = null, filter = null, stepTimer = null, stepIdx = 0, beatAt = 0;
  var chords = [
    [146.83, 220.00, 277.18, 329.63, 440.00], // Dmaj9
    [123.47, 185.00, 220.00, 277.18, 369.99], // Bm9
    [98.00,  185.00, 246.94, 293.66, 369.99], // Gmaj9
    [110.00, 164.81, 220.00, 293.66, 329.63]  // A13sus4
  ];
  var arpPattern = [2, 3, 4, 3, 1, 4];

  function ensure() {
    if (!ctx) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      ctx = new Ctx();
      filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1480;
      filter.Q.value = 0.7;
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;
      filter.connect(masterGain);
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      try { ctx.resume(); } catch (e) {}
    }
    return ctx;
  }

  function playNote(freq, dur, vol, type, startTime) {
    if (!ctx || !filter) return;
    var osc = ctx.createOscillator();
    var g = ctx.createGain();
    osc.type = type || "triangle";
    osc.frequency.setValueAtTime(freq, startTime);
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(vol, startTime + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
    osc.connect(g);
    g.connect(filter);
    osc.start(startTime);
    osc.stop(startTime + dur + 0.05);
  }

  function triggerBar() {
    if (!ctx || !dialPress.playing) return;
    var now = ctx.currentTime;
    var notes = chords[stepIdx % chords.length];
    stepIdx++;
    beatAt = performance.now();
    // Warm fundamental bass + soft lush chord pad
    playNote(notes[0] * 0.5, 2.35, 0.14, "sine", now);
    for (var i = 0; i < notes.length; i++) {
      playNote(notes[i], 2.25, 0.055, i % 2 ? "sine" : "triangle", now + i * 0.025);
    }
    // Delicate Rhodes arpeggio notes inside bar
    for (var a = 0; a < 4; a++) {
      var pick = notes[arpPattern[(stepIdx + a) % arpPattern.length]];
      playNote(pick * 2, 0.9, 0.032, "sine", now + 0.35 + a * 0.52);
    }
  }

  return {
    playMechanicalDetent: function (turningOn) {
      var c = ensure();
      if (!c) return;
      var t0 = c.currentTime;
      // Crisp push-in click + spring latch pop
      [
        { t: t0, f1: 380, f2: 115, v: 0.09 },
        { t: t0 + 0.17, f1: turningOn ? 560 : 460, f2: turningOn ? 220 : 165, v: 0.075 }
      ].forEach(function (ev) {
        var o = c.createOscillator(), g = c.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(ev.f1, ev.t);
        o.frequency.exponentialRampToValueAtTime(ev.f2, ev.t + 0.045);
        g.gain.setValueAtTime(ev.v, ev.t);
        g.gain.exponentialRampToValueAtTime(0.0001, ev.t + 0.05);
        o.connect(g); g.connect(c.destination);
        o.start(ev.t); o.stop(ev.t + 0.06);
      });
    },
    start: function () {
      var c = ensure();
      if (!c || !masterGain) return;
      if (stepTimer) clearInterval(stepTimer);
      stepIdx = 0;
      masterGain.gain.cancelScheduledValues(c.currentTime);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), c.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.42, c.currentTime + 0.24);
      triggerBar();
      stepTimer = setInterval(triggerBar, 2400);
    },
    stop: function () {
      if (stepTimer) { clearInterval(stepTimer); stepTimer = null; }
      if (!ctx || !masterGain) return;
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.22);
    },
    getBeatEnergy: function () {
      if (!dialPress.playing) return 0;
      var elapsed = ((performance.now() - beatAt) % 600) / 600;
      return Math.pow(1 - elapsed, 2) * 0.7 + 0.3 * Math.sin(performance.now() * 0.008);
    }
  };
})();

var dialPress = {
  playing: false,
  t: 1,
  duration: 0.46,
  fromY: 0,
  bottomY: -0.105,
  toY: 0,
  currentY: 0,
  minDipY: 0
};

function easeOutCubic(u) { var q = 1 - Math.max(0, Math.min(1, u)); return 1 - q * q * q; }
function easeOutBack(u) {
  var c1 = 1.70158, c3 = c1 + 1, x = Math.max(0, Math.min(1, u));
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function updateDialHud() {
  var on = dialPress.playing;
  if (powerHudBtn) {
    powerHudBtn.classList.toggle("is-playing", on);
    powerHudBtn.setAttribute("aria-pressed", String(on));
  }
  if (powerHudText) powerHudText.textContent = on ? "M-01 Playing · Pause" : "Press Brass Dial to Play";
  if (pillDialEl) {
    pillDialEl.classList.toggle("is-playing", on);
    pillDialEl.textContent = on ? "Brass Dial · Playing" : "Brass Dial · Play";
  }
  if (pinDialEl) pinDialEl.classList.toggle("is-playing", on);
}

var notesLayer = document.getElementById("speakerMusicNotes");
var NOTE_GLYPHS = ["♪", "♫", "♩", "♬"];
var NOTE_CLASSES = ["music-note-glyph--brass", "music-note-glyph--terracotta", "music-note-glyph--sage"];
var activeNotes = [];
var noteSpawnAccum = 0;

function spawnMusicNote() {
  if (!notesLayer || !dialPress.playing || dock.p > 0.25 || reduceMotion) return;
  var rc = canvas.getBoundingClientRect();
  if (!rc.width || !rc.height) return;
  rig.root.updateMatrixWorld();
  var originLocal = new THREE.Vector3(
    (Math.random() - 0.45) * 0.66,
    0.04 + Math.random() * 0.45,
    0.72
  );
  var projected = originLocal.applyMatrix4(rig.root.matrixWorld).project(camera);
  var startX = (projected.x * 0.5 + 0.5) * rc.width;
  var startY = (-projected.y * 0.5 + 0.5) * rc.height;

  var el = document.createElement("span");
  var glyph = NOTE_GLYPHS[Math.floor(Math.random() * NOTE_GLYPHS.length)];
  var toneCls = NOTE_CLASSES[Math.floor(Math.random() * NOTE_CLASSES.length)];
  el.className = "music-note-glyph " + toneCls;
  el.textContent = glyph;
  el.style.fontSize = (21 + Math.random() * 11).toFixed(0) + "px";
  el.style.opacity = "0";
  notesLayer.appendChild(el);

  activeNotes.push({
    el: el,
    x: startX,
    y: startY,
    vx: -26 + Math.random() * 78,
    vy: 82 + Math.random() * 40,
    age: 0,
    life: 2.35 + Math.random() * 0.65,
    amp: 16 + Math.random() * 16,
    freq: 3.2 + Math.random() * 1.8,
    phase: Math.random() * Math.PI * 2,
    rot0: -14 + Math.random() * 28,
    rotVel: -18 + Math.random() * 36,
    scale0: 0.85 + Math.random() * 0.42
  });
}

function clearMusicNotes() {
  noteSpawnAccum = 0;
  for (var i = 0; i < activeNotes.length; i++) {
    if (activeNotes[i].el && activeNotes[i].el.parentNode) {
      activeNotes[i].el.parentNode.removeChild(activeNotes[i].el);
    }
  }
  activeNotes.length = 0;
}

function updateMusicNotes(dt) {
  if (dialPress.playing && dock.p < 0.25 && !reduceMotion) {
    noteSpawnAccum += dt;
    if (noteSpawnAccum >= 0.34) {
      noteSpawnAccum = 0;
      spawnMusicNote();
    }
  }
  for (var i = activeNotes.length - 1; i >= 0; i--) {
    var n = activeNotes[i];
    n.age += dt;
    var u = n.age / n.life;
    if (u >= 1) {
      if (n.el.parentNode) n.el.parentNode.removeChild(n.el);
      activeNotes.splice(i, 1);
      continue;
    }
    var alpha = u < 0.16 ? (u / 0.16) : (u > 0.68 ? 1 - (u - 0.68) / 0.32 : 1);
    if (!dialPress.playing) alpha *= Math.max(0, 1 - n.age * 2);
    var curX = n.x + n.vx * n.age + Math.sin(n.age * n.freq + n.phase) * n.amp;
    var curY = n.y - n.vy * n.age;
    var sc = n.scale0 * (0.72 + 0.45 * Math.sin(Math.min(1, u * 1.4) * Math.PI * 0.5));
    var rot = n.rot0 + n.rotVel * n.age;
    n.el.style.opacity = (alpha * 0.92).toFixed(3);
    n.el.style.transform = "translate3d(" + curX.toFixed(1) + "px, " + curY.toFixed(1) + "px, 0) rotate(" + rot.toFixed(1) + "deg) scale(" + sc.toFixed(3) + ")";
  }
}

function toggleDialMusic() {
  dialPress.playing = !dialPress.playing;
  dialPress.fromY = dialPress.currentY;
  dialPress.toY = dialPress.playing ? -0.052 : 0.0;
  dialPress.t = 0;
  dialPress.minDipY = dialPress.currentY;
  st.dialRot += dialPress.playing ? 0.55 : -0.55;

  speakerMusic.playMechanicalDetent(dialPress.playing);
  if (dialPress.playing) {
    speakerMusic.start();
    noteSpawnAccum = 0;
    spawnMusicNote();
    setTimeout(function () { if (dialPress.playing) spawnMusicNote(); }, 180);
  } else {
    speakerMusic.stop();
    clearMusicNotes();
  }

  updateDialHud();
  if (Halden.notify) Halden.notify(dialPress.playing ? "M-01 Speaker On — Playing Lounge Session" : "M-01 Speaker Off");
}

if (powerHudBtn) {
  powerHudBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    toggleDialMusic();
  });
}

if (heroCallouts) {
  heroCallouts.addEventListener("click", function (e) {
    var el = e.target.closest("[data-part]");
    if (!el) return;
    var part = el.getAttribute("data-part");
    if (part === "dial") toggleDialMusic();
    else if (part === "body") st.userYaw -= 0.35;
    else if (part === "grille") st.userYaw += 0.28;
    else if (part === "base") st.pitchT = st.pitchT > 0.16 ? 0.08 : 0.24;
  });
}
var dock = {
  dx: 0, dy: 0, w0: 0, h0: 0, w1: 0, h1: 0,
  scrollStart: 0, scrollEnd: 700,
  targetP: 0, p: 0, ready: false, lastAppliedP: -1
};

function smoothstepRange(val, edge0, edge1) {
  var x = Math.max(0, Math.min(1, (val - edge0) / (edge1 - edge0)));
  return x * x * (3 - 2 * x);
}

function measureDock() {
  if (!homeSlot || !spotSlot) {
    dock.ready = false;
    return;
  }
  var r0 = homeSlot.getBoundingClientRect();
  var r1 = spotSlot.getBoundingClientRect();
  var sy = window.scrollY || window.pageYOffset || 0;
  var vh = window.innerHeight || 800;
  if (!r0.width || !r1.width) return;

  dock.dx = (r1.left + r1.width * 0.5) - (r0.left + r0.width * 0.5);
  dock.dy = (r1.top + r1.height * 0.5) - (r0.top + r0.height * 0.5);
  dock.w0 = r0.width;
  dock.h0 = r0.height;
  dock.w1 = r1.width;
  dock.h1 = r1.height;

  var docTop1 = r1.top + sy;
  dock.scrollStart = 0;
  dock.scrollEnd = Math.max(220, docTop1 - Math.max(88, (vh - r1.height) * 0.5));
  dock.lastAppliedP = -1;
  dock.ready = true;
}

function readScrollProgress() {
  if (!dock.ready) return 0;
  var sy = window.scrollY || window.pageYOffset || 0;
  var span = dock.scrollEnd - dock.scrollStart;
  if (span <= 0) return 0;
  return Math.max(0, Math.min(1, (sy - dock.scrollStart) / span));
}

function applyDock(immediate) {
  if (!dock.ready) return;
  dock.targetP = readScrollProgress();
  if (immediate || reduceMotion) {
    dock.p = dock.targetP;
  } else {
    dock.p += (dock.targetP - dock.p) * 0.46;
    if (Math.abs(dock.targetP - dock.p) < 0.0008) dock.p = dock.targetP;
  }
  if (!immediate && !intro.active && intro.done && Math.abs(dock.p - dock.lastAppliedP) < 0.0002) return;
  dock.lastAppliedP = dock.p;

  var p = dock.p;
  var ey = smoothstepRange(p, 0.0, 0.96);
  var ex = smoothstepRange(p, 0.08, 0.92);
  var tx = dock.dx * ex;
  var ty = dock.dy * ey + intro.offsetPx;
  var flipDeg = reduceMotion ? 0 : (-180 * ey);
  var liftScale = reduceMotion ? 1 : (1 - Math.sin(ey * Math.PI) * 0.06);
  var sx = dock.w0 ? (dock.w1 / dock.w0) : 1;
  var syScale = dock.h0 ? (dock.h1 / dock.h0) : 1;
  var targetUniformScale = Math.min(sx, syScale);
  var uniformScale = 1 + (targetUniformScale - 1) * ex;

  stage.classList.toggle("is-docked-card", p > 0.05);
  stage.classList.toggle("is-flipped-half", !reduceMotion && flipDeg <= -90);
  stage.style.transform =
    "translate3d(" + tx.toFixed(2) + "px, " + ty.toFixed(2) + "px, 0) " +
    "perspective(1400px) rotateY(" + flipDeg.toFixed(2) + "deg) " +
    "scale(" + (uniformScale * liftScale).toFixed(4) + ")";

  // Only the 3D speaker travels and recenters smoothly onto the Section 2 gallery pedestal
  var isNarrowHero = window.innerWidth < 960;
  speakerStage.position.x = (isNarrowHero ? 0 : -0.24) * (1 - ex);
  var baseHeroY = isNarrowHero && document.documentElement.getAttribute("data-theme") === "dark" ? -0.44 : (isNarrowHero ? -0.14 : -0.06);
  speakerStage.position.y = baseHeroY + (-0.16 - baseHeroY) * ey;
  if (spotSlot) {
    spotSlot.classList.toggle("is-occupied", p > 0.72);
  }

  // Fade Hero text, callouts, and bottom pillar bar out on scroll; bring Section 2 copy in right away
  var heroAlpha = 1 - smoothstepRange(p, 0.0, 0.20);
  var calloutAlpha = 1 - smoothstepRange(p, 0.0, 0.12);
  var introCalloutFade = intro.done ? 1 : (intro.active ? Math.max(0, Math.min(1, (intro.t - 0.66) / 0.34)) : 0);
  var heroShift = -18 * (1 - heroAlpha);
  if (heroCopy) {
    heroCopy.style.opacity = heroAlpha.toFixed(3);
    heroCopy.style.transform = "translate3d(0, " + heroShift.toFixed(1) + "px, 0)";
    heroCopy.style.pointerEvents = heroAlpha < 0.08 ? "none" : "";
  }
  if (heroPillars) {
    heroPillars.style.opacity = heroAlpha.toFixed(3);
    heroPillars.style.transform = "translate3d(0, " + (14 * (1 - heroAlpha)).toFixed(1) + "px, 0)";
    heroPillars.style.pointerEvents = heroAlpha < 0.08 ? "none" : "";
  }
  if (heroCallouts) {
    heroCallouts.style.opacity = (calloutAlpha * introCalloutFade).toFixed(3);
    heroCallouts.style.pointerEvents = (calloutAlpha * introCalloutFade) < 0.08 ? "none" : "";
  }
  if (spotlightCopy) {
    var spotAlpha = smoothstepRange(p, 0.16, 0.56);
    spotlightCopy.style.opacity = spotAlpha.toFixed(3);
    spotlightCopy.style.transform = "translate3d(0, " + (20 * (1 - spotAlpha)).toFixed(1) + "px, 0)";
    spotlightCopy.style.pointerEvents = spotAlpha < 0.08 ? "none" : "";
  }

  st.scrollDockYaw = ex * 0.56;
  st.scrollTilt = ey * 0.04;
}

function resize() {
  var w = homeSlot ? homeSlot.clientWidth : stage.clientWidth;
  var h = homeSlot ? homeSlot.clientHeight : stage.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  var asp = camera.aspect;
  if (asp < 1.08) {
    camera.position.z = 8.4 + Math.max(0, 1.08 - Math.max(0.65, asp)) * 3.4;
  } else {
    camera.position.z = asp < 1.24 ? 8.0 : (asp < 1.42 ? 7.65 : 7.35);
  }
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}

var syncRaf = 0;
function onViewportChange() {
  measureDock();
  applyDock(true);
  resize();
}
function scheduleViewportSync() {
  if (syncRaf) return;
  syncRaf = requestAnimationFrame(function () {
    syncRaf = 0;
    onViewportChange();
  });
}

onViewportChange();

if ("ResizeObserver" in window && homeSlot) {
  new ResizeObserver(scheduleViewportSync).observe(homeSlot);
}
window.addEventListener("resize", scheduleViewportSync, { passive: true });
window.addEventListener("load", onViewportChange);
window.addEventListener("scroll", function () {
  dock.targetP = readScrollProgress();
  if (!visible) applyDock(true);
}, { passive: true });
if (Halden.lenis && typeof Halden.lenis.on === "function") {
  Halden.lenis.on("scroll", function () {
    dock.targetP = readScrollProgress();
    if (!visible) applyDock(true);
  });
}

// Graceful 1-scroll transition between Hero and Section 2
var snapLockUntil = 0;
function snapScrollTo(targetY) {
  if (Halden.lenis && typeof Halden.lenis.scrollTo === "function" && !reduceMotion) {
    Halden.lenis.scrollTo(targetY, {
      duration: 0.62,
      easing: function (t) { return -(Math.cos(Math.PI * t) - 1) / 2; },
      force: true
    });
  } else {
    window.scrollTo({ top: targetY, behavior: reduceMotion ? "auto" : "smooth" });
  }
}

window.addEventListener("wheel", function (e) {
  if (!dock.ready || e.ctrlKey || Math.abs(e.deltaY) < 4) return;
  if (document.body.classList.contains("no-scroll")) return;
  var sy = window.scrollY || window.pageYOffset || 0;
  var now = Date.now();
  if (now < snapLockUntil && sy <= dock.scrollEnd + 110) {
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  if (e.deltaY > 0 && sy < dock.scrollEnd - 24) {
    snapLockUntil = now + 680;
    e.preventDefault();
    e.stopPropagation();
    snapScrollTo(dock.scrollEnd);
  } else if (e.deltaY < 0 && sy > 8 && sy <= dock.scrollEnd + 110) {
    snapLockUntil = now + 680;
    e.preventDefault();
    e.stopPropagation();
    snapScrollTo(0);
  }
}, { passive: false, capture: true });

var dragStartX = 0, dragStartY = 0, dragMoved = 0;
function testDialHit(clientX, clientY) {
  if (!rig.dialHits || dock.p > 0.2) return false;
  var rc = canvas.getBoundingClientRect();
  if (!rc.width || !rc.height) return false;
  dialPointerNdc.x = ((clientX - rc.left) / rc.width) * 2 - 1;
  dialPointerNdc.y = -((clientY - rc.top) / rc.height) * 2 + 1;
  dialRaycaster.setFromCamera(dialPointerNdc, camera);
  return dialRaycaster.intersectObjects(rig.dialHits, false).length > 0;
}

stage.addEventListener("pointerdown", function (e) {
  if (e.target.closest("button, [data-part]")) return;
  st.drag = true;
  dragStartX = st.px = e.clientX;
  dragStartY = st.py = e.clientY;
  dragMoved = 0;
  try { stage.setPointerCapture(e.pointerId); } catch (err) {}
});
stage.addEventListener("pointermove", function (e) {
  var r = stage.getBoundingClientRect();
  var nx = (e.clientX - r.left) / r.width - 0.5;
  var ny = (e.clientY - r.top) / r.height - 0.5;
  st.hoverX = nx * 0.24;
  st.hoverY = ny * 0.14;
  if (!st.drag) {
    stage.classList.toggle("is-dial-hover", testDialHit(e.clientX, e.clientY));
    return;
  }
  dragMoved = Math.max(dragMoved, Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY));
  var dx = e.clientX - st.px;
  st.userYaw += dx * 0.0075;
  st.dialRot += dx * 0.025;
  st.pitchT = Math.max(-0.22, Math.min(0.42, st.pitchT + (e.clientY - st.py) * 0.0045));
  st.px = e.clientX;
  st.py = e.clientY;
});
function stopDrag(e) {
  var wasDrag = st.drag;
  st.drag = false;
  if (wasDrag && e && dragMoved < 6 && testDialHit(e.clientX, e.clientY)) {
    toggleDialMusic();
  }
}
stage.addEventListener("pointerup", stopDrag);
stage.addEventListener("pointercancel", function () { st.drag = false; });
stage.addEventListener("pointerleave", function () {
  st.hoverX = 0; st.hoverY = 0;
  stage.classList.remove("is-dial-hover");
});

var visState = { stage: true, home: true, spot: false };
var visible = true;
function syncVisible() {
  visible = visState.stage || visState.home || visState.spot;
}
if ("IntersectionObserver" in window) {
  new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.target === stage) visState.stage = en.isIntersecting;
      else if (en.target === homeSlot) visState.home = en.isIntersecting;
      else if (en.target === spotSlot) visState.spot = en.isIntersecting;
    });
    syncVisible();
  }).observe(stage);
  if (homeSlot || spotSlot) {
    var slotIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.target === homeSlot) visState.home = en.isIntersecting;
        else if (en.target === spotSlot) visState.spot = en.isIntersecting;
      });
      syncVisible();
    });
    if (homeSlot) slotIo.observe(homeSlot);
    if (spotSlot) slotIo.observe(spotSlot);
  }
}

var clock = new THREE.Clock();
(function tick() {
  requestAnimationFrame(tick);
  var dt = Math.min(clock.getDelta(), 0.05);
  var t = clock.elapsedTime;

  if (intro.active && !intro.done) {
    intro.t = Math.min(1, (performance.now() - intro.startMs) / (intro.duration * 1000));
    var q = intro.t;
    var dropEase = 1 - Math.pow(1 - q, 3.8);
    var cushionPx = q < 0.72 ? 0 : Math.sin(((q - 0.72) / 0.28) * Math.PI) * 6.5;
    intro.offsetPx = introStartPx * (1 - dropEase) + cushionPx;
    intro.liftY = (1 - dropEase) * 0.34;
    intro.tiltX = (1 - dropEase) * -0.11;
    floorMat.opacity = 0.24 * Math.pow(Math.max(0, (q - 0.50) / 0.50), 1.3);
    if (intro.t >= 1) {
      intro.active = false;
      intro.done = true;
      intro.offsetPx = 0;
      intro.liftY = 0;
      intro.tiltX = 0;
      floorMat.opacity = 0.24;
    }
    applyDock(true);
  } else {
    applyDock(false);
  }

  if ((!visible && !intro.active) || document.hidden) return;

  var autoYaw = reduceMotion ? -0.28 : -0.28 + Math.sin(t * 0.34) * 0.14;
  var targetYaw = autoYaw + st.userYaw + st.finishSpin + st.hoverX + st.scrollDockYaw;
  st.yaw += (targetYaw - st.yaw) * 0.055;
  st.pitch += (st.pitchT + st.scrollTilt + st.hoverY + intro.tiltX - st.pitch) * 0.08;

  rig.root.position.y = intro.liftY;
  rig.root.rotation.y = st.yaw;
  rig.root.rotation.x = st.pitch;

  // Mechanical two-phase push-push plunger travel: goes deep INSIDE -> springs back UP (half-in when ON, full-out when OFF)
  if (dialPress.t < 1) {
    dialPress.t = Math.min(1, dialPress.t + (reduceMotion ? 1 : dt / dialPress.duration));
    if (dialPress.t < 0.42) {
      var uDown = easeOutCubic(dialPress.t / 0.42);
      dialPress.currentY = dialPress.fromY + (dialPress.bottomY - dialPress.fromY) * uDown;
    } else {
      var uUp = easeOutBack((dialPress.t - 0.42) / 0.58);
      dialPress.currentY = dialPress.bottomY + (dialPress.toY - dialPress.bottomY) * uUp;
    }
    if (dialPress.currentY < dialPress.minDipY) dialPress.minDipY = dialPress.currentY;
  } else {
    dialPress.currentY = dialPress.toY;
  }
  if (rig.dialPlunger) {
    rig.dialPlunger.position.y = dialPress.currentY;
  }

  // Tactile rotation of top knurled brass volume dial
  var targetDial = (reduceMotion ? 0 : Math.sin(t * (dialPress.playing ? 0.95 : 0.5)) * 0.45) + st.dialRot + st.hoverX * 1.4;
  rig.dialG.rotation.y += (targetDial - rig.dialG.rotation.y) * 0.08;

  // Beat energy for woofer cone & acoustic rings when speaker music is playing
  var beat = speakerMusic.getBeatEnergy();
  if (rig.grilleG && !reduceMotion) {
    rig.grilleG.position.z = dialPress.playing ? beat * 0.016 : rig.grilleG.position.z * 0.85;
  }

  // Grazing sunlight rim highlight drift across brushed aluminum chamfer
  if (!reduceMotion) {
    key.position.x = -4.2 + Math.sin(t * 0.28) * 1.4;
  }

  // Subtle architectural acoustic wave ripples (brighten smoothly when music plays)
  if (!reduceMotion && rig.waveRings) {
    var ringSpeed = dialPress.playing ? 0.62 : 0.24;
    var ringAmp = dialPress.playing ? (0.18 + beat * 0.16) : 0.08;
    rig.waveRings.forEach(function (wr) {
      var p = ((t * ringSpeed) + wr.offset) % 1;
      var sc = 1 + p * (dialPress.playing ? 0.65 : 0.42);
      wr.mesh.scale.set(sc, sc, 1);
      wr.mesh.position.z = 0.65 + p * 0.36;
      wr.mat.opacity = Math.sin(p * Math.PI) * ringAmp;
    });
  }

  if (calloutEls.length) {
    calloutEls[0].local.y = 1.24 + dialPress.currentY;
  }

  updateMusicNotes(dt);

  rig.mats.body.color.lerp(st.colors.body, 0.08);
  rig.mats.grille.color.lerp(st.colors.grille, 0.08);
  rig.mats.brass.color.lerp(st.colors.brass, 0.08);
  rig.mats.knob.color.lerp(st.colors.knob, 0.08);
  rig.mats.base.color.lerp(st.colors.base, 0.08);

  renderer.render(scene, camera);

  if (calloutEls.length && dock.p < 0.14) {
    rig.root.updateMatrixWorld();
    for (var cIdx = 0; cIdx < calloutEls.length; cIdx++) {
      var c = calloutEls[cIdx];
      if (!c.pin || !c.pill || !c.line) continue;
      projVec.copy(c.local).applyMatrix4(rig.root.matrixWorld).project(camera);
      var px = (projVec.x * 0.5 + 0.5) * 100;
      var py = (-projVec.y * 0.5 + 0.5) * 100;
      c.pin.style.left = px.toFixed(2) + "%";
      c.pin.style.top = py.toFixed(2) + "%";
      var exPt = c.end[0];
      var eyPt = c.end[1];
      c.pill.style.left = exPt + "%";
      c.pill.style.top = eyPt + "%";
      var cx = (px + exPt) * 0.5;
      var cy = (py + eyPt) * 0.5 + c.bend;
      c.line.setAttribute("d", "M " + px.toFixed(1) + " " + py.toFixed(1) + " Q " + cx.toFixed(1) + " " + cy.toFixed(1) + " " + exPt + " " + eyPt);
    }
  }
})();

return {
  setFinish: function (keyName) {
    var f = FINISHES[keyName];
    if (!f) return;
    st.colors.body.copy(linearColor(f.body));
    st.colors.grille.copy(linearColor(f.grille));
    st.colors.brass.copy(linearColor(f.accent));
    st.colors.knob.copy(linearColor(f.knob || f.accent));
    st.colors.base.copy(linearColor(f.base));
    rig.mats.body.roughness = f.rough;
    rig.mats.body.metalness = f.metal;
    // Showcase turn when previewing a new finish
    if (!reduceMotion) st.finishSpin += Math.PI * 2;
  },
  setScrollTilt: function (progress) {
    st.scrollTilt = progress * 0.22;
  },
  toggleDial: function () {
    toggleDialMusic();
  },
  getDialState: function () {
    return {
      playing: dialPress.playing,
      plungerY: Number(dialPress.currentY.toFixed(4)),
      minDipY: Number(dialPress.minDipY.toFixed(4)),
      strokeT: Number(dialPress.t.toFixed(3)),
      activeNotesCount: activeNotes.length
    };
  },
  getDialScreenPos: function () {
    rig.root.updateMatrixWorld();
    var p = new THREE.Vector3(0.66, 1.24 + dialPress.currentY, 0.16).applyMatrix4(rig.root.matrixWorld).project(camera);
    var rc = canvas.getBoundingClientRect();
    return {
      x: rc.left + (p.x * 0.5 + 0.5) * rc.width,
      y: rc.top + (-p.y * 0.5 + 0.5) * rc.height
    };
  }
};

}

function initHomeSection4Showcase() {
  var canvas = document.getElementById("homeSec4PendantCanvas");
  if (canvas && typeof THREE !== "undefined") {
    try {
      var rdr = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
      rdr.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      rdr.outputEncoding = THREE.sRGBEncoding;
      rdr.toneMapping = THREE.ACESFilmicToneMapping;
      rdr.toneMappingExposure = 1.12;
      var sc = new THREE.Scene();
      sc.environment = buildExhibitionEnv(rdr);
      var cam = new THREE.PerspectiveCamera(27, 1, 0.1, 40);
      cam.position.set(0, -0.02, 4.18);
      cam.lookAt(0, -0.06, 0);

      sc.add(new THREE.HemisphereLight(0xfff6e8, 0x2d2116, 0.72));
      var kL = new THREE.DirectionalLight(0xfff1d6, 2.35); kL.position.set(-2.6, 3.8, 3.2); sc.add(kL);
      var rL = new THREE.DirectionalLight(0xe5a55e, 1.45); rL.position.set(2.8, 1.4, 2.4); sc.add(rL);
      var rimTop = new THREE.DirectionalLight(0xffffff, 1.1); rimTop.position.set(0.4, 2.5, -2.5); sc.add(rimTop);

      // Procedural brushed brass + smoked walnut textures for tactile realism
      var brassCanvas = document.createElement("canvas"); brassCanvas.width = 256; brassCanvas.height = 128;
      var bCtx = brassCanvas.getContext("2d"); bCtx.fillStyle = "#8a8a8a"; bCtx.fillRect(0, 0, 256, 128);
      for (var by = 0; by < 128; by++) {
        var tone = 112 + Math.floor(Math.random() * 44);
        bCtx.fillStyle = "rgb(" + tone + "," + tone + "," + tone + ")";
        bCtx.fillRect(0, by, 256, 1);
      }
      var brassBump = new THREE.CanvasTexture(brassCanvas);
      brassBump.wrapS = brassBump.wrapT = THREE.RepeatWrapping;

      var woodCanvas = document.createElement("canvas"); woodCanvas.width = 256; woodCanvas.height = 256;
      var wCtx = woodCanvas.getContext("2d"); wCtx.fillStyle = "#5f3b21"; wCtx.fillRect(0, 0, 256, 256);
      for (var wy = 0; wy < 256; wy += 3) {
        wCtx.fillStyle = wy % 6 === 0 ? "rgba(38,20,8,0.28)" : "rgba(135,92,55,0.2)";
        wCtx.fillRect(0, wy, 256, 2);
      }
      var woodTex = new THREE.CanvasTexture(woodCanvas); woodTex.encoding = THREE.sRGBEncoding;

      var lamp = new THREE.Group();
      var brassM = new THREE.MeshStandardMaterial({
        color: linearColor("#cfa04f"),
        roughness: 0.22,
        metalness: 0.92,
        bumpMap: brassBump,
        bumpScale: 0.004,
        envMapIntensity: 1.55
      });
      var innerEnamelM = new THREE.MeshStandardMaterial({
        color: linearColor("#fff2d4"),
        emissive: linearColor("#ffb24a"),
        emissiveIntensity: 0.45,
        roughness: 0.55,
        metalness: 0.05,
        side: THREE.BackSide
      });
      var walnutM = new THREE.MeshStandardMaterial({
        color: linearColor("#684126"),
        map: woodTex,
        bumpMap: woodTex,
        bumpScale: 0.008,
        roughness: 0.46,
        metalness: 0.06
      });
      var cordM = new THREE.MeshStandardMaterial({ color: 0x22201d, bumpMap: brassBump, bumpScale: 0.014, roughness: 0.85, metalness: 0.08 });
      var bulbGlassM = new THREE.MeshStandardMaterial({ color: 0xfff3d0, emissive: linearColor("#ffb848"), emissiveIntensity: 1.6, roughness: 0.22 });

      // Ceiling rosette canopy + strain relief gland
      var canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.165, 0.075, 40), brassM);
      canopy.position.y = 0.77; lamp.add(canopy);
      var canopyNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.055, 0.065, 24), brassM);
      canopyNeck.position.y = 0.705; lamp.add(canopyNeck);

      // Woven fabric cord
      var cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.56, 16), cordM);
      cord.position.y = 0.41; lamp.add(cord);

      // Turned multi-stepped walnut wood collar + solid brass ferrule ring
      var topFerrule = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 0.055, 32), brassM);
      topFerrule.position.y = 0.145; lamp.add(topFerrule);
      var collarPts = [
        new THREE.Vector2(0.082, 0.12),
        new THREE.Vector2(0.175, 0.10),
        new THREE.Vector2(0.195, 0.02),
        new THREE.Vector2(0.205, -0.07),
        new THREE.Vector2(0.185, -0.10)
      ];
      var collar = new THREE.Mesh(new THREE.LatheGeometry(collarPts, 48), walnutM);
      collar.position.y = 0.01; lamp.add(collar);
      var midRing = new THREE.Mesh(new THREE.TorusGeometry(0.198, 0.014, 16, 48), brassM);
      midRing.rotation.x = Math.PI / 2; midRing.position.y = -0.085; lamp.add(midRing);

      // Exterior spun-brass architectural dome + rolled bottom lip (bottom-to-top profile = outward normals)
      var shadePts = [
        new THREE.Vector2(0.575, -0.565),
        new THREE.Vector2(0.555, -0.455),
        new THREE.Vector2(0.505, -0.285),
        new THREE.Vector2(0.415, -0.125),
        new THREE.Vector2(0.295, -0.028),
        new THREE.Vector2(0.195, 0.0)
      ];
      var outerShade = new THREE.Mesh(new THREE.LatheGeometry(shadePts, 64), brassM);
      outerShade.position.y = -0.085; lamp.add(outerShade);

      // Warm enameled inner reflector lining + rolled rim bead
      var innerReflector = new THREE.Mesh(new THREE.LatheGeometry(shadePts, 64), innerEnamelM);
      innerReflector.scale.set(0.975, 0.99, 0.975);
      innerReflector.position.y = -0.088; lamp.add(innerReflector);
      var lipBead = new THREE.Mesh(new THREE.TorusGeometry(0.572, 0.016, 16, 64), brassM);
      lipBead.rotation.x = Math.PI / 2; lipBead.position.y = -0.648; lamp.add(lipBead);

      // Visible frosted glass opal bulb diffuser inside shade + warm downward glow
      var socket = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.054, 0.09, 24), brassM);
      socket.position.y = -0.34; lamp.add(socket);
      var opalBulb = new THREE.Mesh(new THREE.SphereGeometry(0.125, 32, 24), bulbGlassM);
      opalBulb.scale.set(1, 1.12, 1);
      opalBulb.position.y = -0.52; lamp.add(opalBulb);
      var innerGlow = new THREE.PointLight(0xffb856, 2.2, 3.6);
      innerGlow.position.set(0, -0.58, 0.14); lamp.add(innerGlow);

      // Volumetric golden downward beam cone reflecting downwards (feathers smoothly to 100% transparent)
      var beamCanvas = document.createElement("canvas"); beamCanvas.width = 128; beamCanvas.height = 256;
      var beamCtx = beamCanvas.getContext("2d");
      var imgData = beamCtx.createImageData(128, 256);
      for (var py = 0; py < 256; py++) {
        var vNorm = Math.min(1, py / (256 * 0.80));
        var falloff = py >= 256 * 0.80 ? 0 : Math.pow(1 - vNorm, 3.0);
        var aByte = Math.round(falloff * 210);
        for (var px = 0; px < 128; px++) {
          var idx = (py * 128 + px) * 4;
          imgData.data[idx] = 255;
          imgData.data[idx + 1] = 204;
          imgData.data[idx + 2] = 112;
          imgData.data[idx + 3] = aByte;
        }
      }
      beamCtx.putImageData(imgData, 0, 0);
      var beamTex = new THREE.CanvasTexture(beamCanvas);
      var beamMat = new THREE.MeshBasicMaterial({
        map: beamTex,
        color: 0xffc66e,
        transparent: true,
        opacity: 0.12,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      var beamCone = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.96, 1.02, 36, 1, true), beamMat);
      beamCone.position.y = -1.10; lamp.add(beamCone);

      function syncLampTheme() {
        var dark = document.documentElement.getAttribute("data-theme") === "dark";
        rdr.toneMappingExposure = dark ? 1.02 : 1.12;
        kL.intensity = dark ? 1.35 : 2.35;
        rL.intensity = dark ? 2.15 : 1.45;
        bulbGlassM.emissiveIntensity = dark ? 3.8 : 1.4;
        innerEnamelM.emissiveIntensity = dark ? 1.35 : 0.35;
        innerGlow.intensity = dark ? 4.4 : 1.8;
        beamCone.visible = dark;
        beamMat.opacity = dark ? 0.52 : 0;
      }
      syncLampTheme();
      if ("MutationObserver" in window) {
        new MutationObserver(syncLampTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      }

      sc.add(lamp);
      function sizePendant() {
        var box = canvas.parentElement.getBoundingClientRect();
        if (!box.width || !box.height) return;
        rdr.setSize(box.width, box.height, false);
        cam.aspect = box.width / box.height;
        cam.updateProjectionMatrix();
      }
      sizePendant();
      window.addEventListener("resize", sizePendant);

      var pClock = new THREE.Clock();
      (function loopLamp() {
        requestAnimationFrame(loopLamp);
        var t = pClock.getElapsedTime();
        lamp.rotation.y = Math.sin(t * 0.45) * 0.35;
        lamp.rotation.z = Math.sin(t * 0.72) * 0.022;
        rdr.render(sc, cam);
      })();
    } catch (e) {}
  }

  var lenses = [
    {
      city: "Refshaleøen",
      sub: "Copenhagen · Kyoto",
      statVal: "12",
      statLabel: "Year repair archive",
      thumbLabel: "Inside the studio",
      thumbImg: "card-engineering.jpg",
      eyebrow: "01 / ENGINEERING ARCHITECTURE",
      title: "Acoustic craft, <em>designed around your space.</em>",
      subtitle: "Instruments built to open",
      desc: "Every Halden headphone, turntable, and amplifier is engineered around serviceable 6061 aluminum chassis and unlacquered C360 brass controls—crafted between Copenhagen and Kyoto.",
      promiseTop: "Complimentary guidance",
      promiseBold: "Room acoustic calibration & private listening",
      ctaLabel: "Explore engineering",
      href: "engineering.html"
    },
    {
      city: "Frederiksberg",
      sub: "Architectural Lookbook",
      statVal: "04",
      statLabel: "Inhabited spatial studies",
      thumbLabel: "Living rooms",
      thumbImg: "card-lookbook.jpg",
      eyebrow: "02 / SPATIAL LOOKBOOK",
      title: "Sound objects placed <em>inside Nordic daylight.</em>",
      subtitle: "See real interiors",
      desc: "Tour inhabited Copenhagen apartments, sweep natural afternoon shadows across honed travertine walls, and shop every piece directly in its architectural setting.",
      promiseTop: "Spatial planning",
      promiseBold: "CAD elevations & placement presets",
      ctaLabel: "Explore lookbook",
      href: "lookbook.html"
    },
    {
      city: "Nakagyo Ward",
      sub: "Direct Studio Concierge",
      statVal: "24h",
      statLabel: "Engineer reply window",
      thumbLabel: "Private salons",
      thumbImg: "home-sec4-concierge.jpg",
      eyebrow: "03 / SALONS & CONCIERGE",
      title: "Book a listening room <em>with the makers directly.</em>",
      subtitle: "Copenhagen & Kyoto desks",
      desc: "Reserve unhurried sixty-minute vinyl auditions with your own pressings, request architectural trade kits, or consult our modular spare-parts workbench.",
      promiseTop: "By private appointment",
      promiseBold: "Copenhagen machine shop & Kyoto kiln",
      ctaLabel: "Contact studio",
      href: "contact.html"
    }
  ];

  var railBtns = document.querySelectorAll(".showcase-rail__btn[data-lens-idx]");
  var dotBtns = document.querySelectorAll(".showcase-dot[data-lens-idx]");
  function setLens(idx) {
    var d = lenses[idx] || lenses[0];
    railBtns.forEach(function (b, i) { b.classList.toggle("is-active", i === idx); b.setAttribute("aria-selected", String(i === idx)); });
    dotBtns.forEach(function (b, i) { b.classList.toggle("is-active", i === idx); });
    var map = {
      showcaseLeftCity: d.city, showcaseLeftSub: d.sub, showcaseStatVal: d.statVal,
      showcaseStatLabel: d.statLabel, showcaseThumbLabel: d.thumbLabel, showcaseEyebrow: d.eyebrow,
      showcaseSubtitle: d.subtitle, showcaseDesc: d.desc, showcasePromiseTop: d.promiseTop,
      showcasePromiseBold: d.promiseBold, showcaseCtaLabel: d.ctaLabel
    };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = map[id];
    });
    var titleEl = document.getElementById("showcaseTitle");
    if (titleEl) titleEl.innerHTML = d.title;
    var imgEl = document.getElementById("showcaseThumbImg");
    if (imgEl) imgEl.src = d.thumbImg;
    var ctaEl = document.getElementById("showcaseCtaBtn");
    if (ctaEl) ctaEl.href = d.href;
  }

  railBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLens(Number(btn.getAttribute("data-lens-idx")) || 0);
      if (Halden.playClick) Halden.playClick();
    });
  });
  dotBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLens(Number(btn.getAttribute("data-lens-idx")) || 0);
      if (Halden.playClick) Halden.playClick();
    });
  });
}

function initHeroHangingLamp() {
  var canvas = document.getElementById("heroHangingLampCanvas");
  var heroSection = document.querySelector(".hero");
  if (!canvas || !heroSection) return null;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  var scene = new THREE.Scene();
  scene.environment = buildExhibitionEnv(renderer);

  var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0, 10);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.HemisphereLight(0xffdfb0, 0x24180c, 0.58));
  var bulbPoint = new THREE.PointLight(0xffb44c, 4.5, 14, 1.3);
  bulbPoint.position.set(1.6, 1.4, 1.2);
  scene.add(bulbPoint);
  var keyRim = new THREE.DirectionalLight(0xffcb7a, 1.45);
  keyRim.position.set(-2.5, 3.2, 3.8);
  scene.add(keyRim);

  // Procedural Twisted Hemp/Textile Rope Texture
  var ropeC = document.createElement("canvas"); ropeC.width = 64; ropeC.height = 256;
  var rCtx = ropeC.getContext("2d");
  rCtx.fillStyle = "#26211c"; rCtx.fillRect(0, 0, 64, 256);
  for (var ry = 0; ry < 256; ry += 4) {
    rCtx.strokeStyle = ry % 8 === 0 ? "rgba(92, 78, 60, 0.7)" : "rgba(18, 15, 12, 0.72)";
    rCtx.lineWidth = 2.5;
    rCtx.beginPath(); rCtx.moveTo(0, ry); rCtx.lineTo(64, ry + 8); rCtx.stroke();
  }
  var ropeTex = new THREE.CanvasTexture(ropeC);
  ropeTex.wrapS = ropeTex.wrapT = THREE.RepeatWrapping;
  ropeTex.repeat.set(1, 22);

  // Procedural Open-Lattice Woven Rattan/Bamboo Texture + Alpha Cutout Mask
  var ratC = document.createElement("canvas"); ratC.width = 512; ratC.height = 512;
  var ratCtx = ratC.getContext("2d");
  ratCtx.fillStyle = "#3a1b07"; ratCtx.fillRect(0, 0, 512, 512);
  var ratAlphaC = document.createElement("canvas"); ratAlphaC.width = 512; ratAlphaC.height = 512;
  var raCtx = ratAlphaC.getContext("2d");
  raCtx.fillStyle = "#000000"; raCtx.fillRect(0, 0, 512, 512);
  var ratEmitC = document.createElement("canvas"); ratEmitC.width = 512; ratEmitC.height = 512;
  var reCtx = ratEmitC.getContext("2d");
  var coreGrad = reCtx.createLinearGradient(0, 0, 0, 512);
  coreGrad.addColorStop(0.0, "#ffaa3d");
  coreGrad.addColorStop(0.30, "#ffe494");
  coreGrad.addColorStop(0.62, "#ffae3d");
  coreGrad.addColorStop(1.0, "#682606");
  reCtx.fillStyle = coreGrad;
  reCtx.fillRect(0, 0, 512, 512);
  for (var rx = 0; rx < 512; rx += 16) {
    ratCtx.fillStyle = rx % 32 === 0 ? "#82451c" : "#5e2f11";
    ratCtx.fillRect(rx, 0, 9, 512);
    raCtx.fillStyle = "#ffffff";
    raCtx.fillRect(rx, 0, 8, 512);
    reCtx.fillStyle = "rgba(42, 16, 4, 0.72)";
    reCtx.fillRect(rx + 1, 0, 7, 512);
  }
  for (var rry = 0; rry < 512; rry += 16) {
    ratCtx.fillStyle = rry % 32 === 0 ? "rgba(156, 92, 42, 0.92)" : "rgba(48, 22, 8, 0.92)";
    ratCtx.fillRect(0, rry, 512, 7);
    raCtx.fillStyle = "#ffffff";
    raCtx.fillRect(0, rry, 512, 7);
    reCtx.fillStyle = "rgba(38, 15, 4, 0.68)";
    reCtx.fillRect(0, rry + 1, 512, 5);
  }
  raCtx.fillStyle = "#ffffff";
  raCtx.fillRect(0, 0, 512, 26);
  raCtx.fillRect(0, 445, 512, 67);

  var ratTex = new THREE.CanvasTexture(ratC); ratTex.encoding = THREE.sRGBEncoding; ratTex.wrapS = ratTex.wrapT = THREE.RepeatWrapping; ratTex.repeat.set(2, 1);
  var ratAlphaTex = new THREE.CanvasTexture(ratAlphaC); ratAlphaTex.wrapS = ratAlphaTex.wrapT = THREE.RepeatWrapping; ratAlphaTex.repeat.set(2, 1);
  var ratEmitTex = new THREE.CanvasTexture(ratEmitC); ratEmitTex.encoding = THREE.sRGBEncoding; ratEmitTex.wrapS = ratEmitTex.wrapT = THREE.RepeatWrapping; ratEmitTex.repeat.set(2, 1);

  var ropeMat = new THREE.MeshStandardMaterial({ color: 0x2a231c, map: ropeTex, bumpMap: ropeTex, bumpScale: 0.032, roughness: 0.82 });
  var brassMat = new THREE.MeshStandardMaterial({ color: linearColor("#d4af68"), roughness: 0.20, metalness: 0.95, envMapIntensity: 1.6 });
  var walnutMat = new THREE.MeshStandardMaterial({ color: linearColor("#4c2e19"), roughness: 0.44, metalness: 0.05 });
  var ribBambooMat = new THREE.MeshStandardMaterial({ color: linearColor("#8d5021"), emissive: linearColor("#c96b1a"), emissiveIntensity: 0.32, roughness: 0.50, metalness: 0.04 });
  var shadeWovenMat = new THREE.MeshStandardMaterial({
    color: linearColor("#a86329"),
    map: ratTex,
    alphaMap: ratAlphaTex,
    alphaTest: 0.36,
    emissive: linearColor("#ffb042"),
    emissiveMap: ratEmitTex,
    emissiveIntensity: 1.45,
    bumpMap: ratTex,
    bumpScale: 0.025,
    roughness: 0.58,
    side: THREE.DoubleSide
  });
  var bulbGlassMat = new THREE.MeshStandardMaterial({
    color: linearColor("#ffe7b3"),
    emissive: linearColor("#ffaa3b"),
    emissiveIntensity: 1.25,
    roughness: 0.06,
    metalness: 0.12,
    envMapIntensity: 2.0,
    transparent: true,
    opacity: 0.58
  });
  var filamentMat = new THREE.MeshStandardMaterial({
    color: 0xfff9e6,
    emissive: 0xffd77a,
    emissiveIntensity: 9.5,
    roughness: 0.08
  });

  // Zero-edge Gaussian exponential aura shader (strictly 0.000 alpha before quad border — no hard disk outline)
  var glowHaloMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(0xffbd58) },
      uOpacity: { value: 0.52 }
    },
    vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: [
      "uniform vec3 uColor;",
      "uniform float uOpacity;",
      "varying vec2 vUv;",
      "void main() {",
      "  float d = length(vUv - 0.5) * 2.0;",
      "  float mask = smoothstep(0.88, 0.02, d);",
      "  float glow = (exp(-d * d * 6.2) * 0.68 + exp(-d * d * 2.5) * 0.32) * mask * mask;",
      "  gl_FragColor = vec4(uColor, glow * uOpacity);",
      "}"
    ].join("\n")
  });

  // Silhouette-feathered volumetric downward slatted golden beam
  var beamMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(0xffbe5c) },
      uOpacity: { value: 0.30 }
    },
    vertexShader: [
      "varying vec2 vUv;",
      "varying vec3 vNormalW;",
      "varying vec3 vViewDir;",
      "void main() {",
      "  vUv = uv;",
      "  vec4 worldPos = modelMatrix * vec4(position, 1.0);",
      "  vNormalW = normalize(mat3(modelMatrix) * normal);",
      "  vViewDir = normalize(cameraPosition - worldPos.xyz);",
      "  gl_Position = projectionMatrix * viewMatrix * worldPos;",
      "}"
    ].join("\n"),
    fragmentShader: [
      "uniform vec3 uColor;",
      "uniform float uOpacity;",
      "varying vec2 vUv;",
      "varying vec3 vNormalW;",
      "varying vec3 vViewDir;",
      "void main() {",
      "  float vFade = smoothstep(0.08, 0.86, vUv.y) * smoothstep(1.0, 0.88, vUv.y);",
      "  float edge = pow(clamp(abs(dot(normalize(vNormalW), normalize(vViewDir))), 0.0, 1.0), 2.5);",
      "  float rays = 0.88 + 0.12 * sin(vUv.x * 150.796);",
      "  float alpha = vFade * vFade * edge * rays * uOpacity;",
      "  gl_FragColor = vec4(uColor, alpha);",
      "}"
    ].join("\n")
  });

  // Shared Geometries Reused Across All 4 Aligned Pendants (lightweight GPU footprint)
  var bellPts = [
    new THREE.Vector2(0.39, -0.79),
    new THREE.Vector2(0.415, -0.66),
    new THREE.Vector2(0.395, -0.46),
    new THREE.Vector2(0.335, -0.27),
    new THREE.Vector2(0.245, -0.14),
    new THREE.Vector2(0.142, -0.095)
  ];
  var shadeGeo = new THREE.LatheGeometry(bellPts, 40);
  var ribGeos = [];
  for (var ri = 0; ri < 12; ri++) {
    var ang = (ri / 12) * Math.PI * 2;
    var curvePts = bellPts.map(function (pt) {
      return new THREE.Vector3(Math.cos(ang) * (pt.x + 0.007), pt.y, Math.sin(ang) * (pt.x + 0.007));
    });
    ribGeos.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePts), 10, 0.008, 5, false));
  }
  var ringGeos = [
    { y: -0.22, geo: new THREE.TorusGeometry(0.30, 0.0085, 8, 36), mat: ribBambooMat },
    { y: -0.455, geo: new THREE.TorusGeometry(0.396, 0.010, 8, 40), mat: brassMat },
    { y: -0.788, geo: new THREE.TorusGeometry(0.394, 0.015, 10, 40), mat: brassMat }
  ];
  var bulbPts = [
    new THREE.Vector2(0.001, -0.66),
    new THREE.Vector2(0.056, -0.648),
    new THREE.Vector2(0.112, -0.595),
    new THREE.Vector2(0.128, -0.51),
    new THREE.Vector2(0.104, -0.42),
    new THREE.Vector2(0.066, -0.35),
    new THREE.Vector2(0.054, -0.32)
  ];
  var bulbGeo = new THREE.LatheGeometry(bulbPts, 32);
  var filPts = [
    new THREE.Vector3(-0.018, -0.40, 0),
    new THREE.Vector3(-0.054, -0.51, 0.018),
    new THREE.Vector3(-0.024, -0.585, 0.032),
    new THREE.Vector3(0.0, -0.605, 0.0),
    new THREE.Vector3(0.024, -0.585, -0.032),
    new THREE.Vector3(0.054, -0.51, -0.018),
    new THREE.Vector3(0.018, -0.40, 0)
  ];
  var filGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(filPts), 28, 0.0075, 8, false);
  var ropeGeo = new THREE.CylinderGeometry(0.018, 0.018, 1, 14);
  ropeGeo.translate(0, -0.5, 0);
  var cordGripGeo = new THREE.CylinderGeometry(0.028, 0.038, 0.075, 20);
  var hexNutGeo = new THREE.CylinderGeometry(0.044, 0.044, 0.024, 6);
  var collarGeo = new THREE.CylinderGeometry(0.066, 0.118, 0.082, 28);
  var crownGeo = new THREE.CylinderGeometry(0.118, 0.148, 0.04, 32);
  var switchStemGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.055, 10);
  var switchPaddleGeo = new THREE.BoxGeometry(0.008, 0.034, 0.018);
  var socketCupGeo = new THREE.CylinderGeometry(0.054, 0.066, 0.14, 20);
  var socketRimGeo = new THREE.TorusGeometry(0.062, 0.008, 8, 24);
  var stemGeo = new THREE.CylinderGeometry(0.008, 0.015, 0.16, 10);
  var haloGeo = new THREE.PlaneGeometry(3.1, 2.9);
  var beamGeo = new THREE.CylinderGeometry(0.36, 1.44, 1.95, 44, 1, true);

  var clusterRoot = new THREE.Group();
  scene.add(clusterRoot);

  function buildPendantUnit(idx) {
    var pivot = new THREE.Group();
    clusterRoot.add(pivot);
    var ropeMesh = new THREE.Mesh(ropeGeo, ropeMat);
    pivot.add(ropeMesh);
    var head = new THREE.Group();
    pivot.add(head);

    var cordGrip = new THREE.Mesh(cordGripGeo, brassMat); cordGrip.position.y = 0.048; head.add(cordGrip);
    var hexNut = new THREE.Mesh(hexNutGeo, brassMat); hexNut.position.y = 0.01; head.add(hexNut);
    var upperCollar = new THREE.Mesh(collarGeo, walnutMat); upperCollar.position.y = -0.042; head.add(upperCollar);
    var brassCrown = new THREE.Mesh(crownGeo, brassMat); brassCrown.position.y = -0.095; head.add(brassCrown);
    var switchStem = new THREE.Mesh(switchStemGeo, brassMat); switchStem.rotation.z = Math.PI / 2; switchStem.position.set(0.082, -0.25, 0); head.add(switchStem);
    var switchPaddle = new THREE.Mesh(switchPaddleGeo, brassMat); switchPaddle.position.set(0.112, -0.25, 0); head.add(switchPaddle);

    head.add(new THREE.Mesh(shadeGeo, shadeWovenMat));
    for (var i = 0; i < ribGeos.length; i++) head.add(new THREE.Mesh(ribGeos[i], ribBambooMat));
    ringGeos.forEach(function (rg) {
      var m = new THREE.Mesh(rg.geo, rg.mat);
      m.rotation.x = Math.PI / 2;
      m.position.y = rg.y;
      head.add(m);
    });

    var socketCup = new THREE.Mesh(socketCupGeo, brassMat); socketCup.position.y = -0.26; head.add(socketCup);
    var socketRim = new THREE.Mesh(socketRimGeo, brassMat); socketRim.rotation.x = Math.PI / 2; socketRim.position.y = -0.33; head.add(socketRim);
    head.add(new THREE.Mesh(bulbGeo, bulbGlassMat));
    var innerStem = new THREE.Mesh(stemGeo, filamentMat); innerStem.position.y = -0.44; head.add(innerStem);
    head.add(new THREE.Mesh(filGeo, filamentMat));

    var haloPlane = new THREE.Mesh(haloGeo, glowHaloMat);
    haloPlane.position.set(0, -0.50, -0.18);
    head.add(haloPlane);

    var beamCone = new THREE.Mesh(beamGeo, beamMat);
    beamCone.position.y = -1.68;
    head.add(beamCone);

    return {
      idx: idx,
      pivot: pivot,
      ropeMesh: ropeMesh,
      head: head,
      haloPlane: haloPlane,
      targetRopeLen: 1.2,
      headScale: 0.78,
      delay: idx * 0.11,
      phase: idx * 1.35,
      swayAmp: 0.011 + (idx % 2) * 0.003
    };
  }

  var lamps = [0, 1, 2, 3].map(buildPendantUnit);
  var lampDrop = { active: false, done: false, startMs: 0, duration: 1.55 };

  function applySingleLampDrop(lamp, len) {
    lamp.ropeMesh.scale.y = Math.max(0.04, len);
    lamp.head.position.y = -len;
  }
  function resetAllLamps() {
    lamps.forEach(function (l) {
      applySingleLampDrop(l, 0.04);
      l.pivot.rotation.z = 0;
    });
  }
  resetAllLamps();

  Halden.triggerHeroHangingLampDrop = function () {
    if (document.documentElement.getAttribute("data-theme") !== "dark") return;
    lampDrop.active = true;
    lampDrop.done = false;
    lampDrop.startMs = performance.now();
  };

  function syncHangingVisibility() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    clusterRoot.visible = dark;
    if (dark && !lampDrop.active && !lampDrop.done) {
      Halden.triggerHeroHangingLampDrop();
    } else if (!dark) {
      lampDrop.active = false;
      lampDrop.done = false;
      resetAllLamps();
    }
  }
  if ("MutationObserver" in window) {
    new MutationObserver(syncHangingVisibility).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  var stageSlot = document.querySelector(".hero-stage-slot");
  function resizeLamp() {
    var r = heroSection.getBoundingClientRect();
    if (!r.width || !r.height) return;
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    camera.updateProjectionMatrix();

    var halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * camera.position.z;
    var halfW = halfH * camera.aspect;
    var anchorY = halfH + 0.14;

    if (r.width >= 960) {
      // Desktop: 4 staggered hanging lights aligned neatly across upper-right studio bay
      var deskSpecs = [
        { xFrac: 0.13, len: 0.96, scale: 0.66 },
        { xFrac: 0.34, len: 1.40, scale: 0.78 },
        { xFrac: 0.56, len: 1.06, scale: 0.70 },
        { xFrac: 0.80, len: 1.48, scale: 0.84 }
      ];
      lamps.forEach(function (lamp, idx) {
        var sp = deskSpecs[idx];
        lamp.pivot.position.set(halfW * sp.xFrac, anchorY, -idx * 0.08);
        lamp.targetRopeLen = sp.len;
        lamp.headScale = sp.scale;
        lamp.head.scale.setScalar(sp.scale);
        lamp.ropeMesh.scale.x = lamp.ropeMesh.scale.z = 0.88;
        if (lampDrop.done) applySingleLampDrop(lamp, lamp.targetRopeLen);
      });
    } else {
      // Mobile / Tablet: hang all 4 scaled lights cleanly from top border down just above the M-01 stage
      var slotTopFrac = 0.50;
      if (stageSlot) {
        var sr = stageSlot.getBoundingClientRect();
        slotTopFrac = Math.max(0.28, Math.min(0.68, (sr.top - r.top) / r.height));
      }
      var slotTopWorldY = halfH * (1 - 2 * slotTopFrac);
      var dropToStage = Math.max(0.95, anchorY - slotTopWorldY);
      var isPhone = r.width < 560;
      var xOffsets = isPhone ? [-0.60, -0.20, 0.20, 0.60] : [-0.54, -0.18, 0.18, 0.54];
      var spreadW = Math.min(halfW * 0.80, isPhone ? 1.55 : 2.35);
      var lenStaggers = isPhone ? [0.12, 0.30, 0.16, 0.32] : [-0.14, 0.08, -0.08, 0.14];
      var scales = isPhone ? [0.40, 0.48, 0.42, 0.50] : [0.54, 0.64, 0.56, 0.68];

      lamps.forEach(function (lamp, idx) {
        lamp.pivot.position.set(xOffsets[idx] * spreadW, anchorY, -idx * 0.06);
        lamp.targetRopeLen = dropToStage + lenStaggers[idx];
        lamp.headScale = scales[idx];
        lamp.head.scale.setScalar(scales[idx]);
        lamp.ropeMesh.scale.x = lamp.ropeMesh.scale.z = isPhone ? 0.68 : 0.78;
        if (lampDrop.done) applySingleLampDrop(lamp, lamp.targetRopeLen);
      });
    }
  }
  resizeLamp();
  window.addEventListener("resize", resizeLamp);
  window.addEventListener("load", resizeLamp);

  var clock = new THREE.Clock();
  (function tickLamp() {
    requestAnimationFrame(tickLamp);
    if (!clusterRoot.visible || document.hidden) return;
    var elapsed = clock.elapsedTime;
    clock.getDelta();

    if (lampDrop.active && !lampDrop.done) {
      var nowSec = (performance.now() - lampDrop.startMs) / 1000;
      var allDone = true;
      lamps.forEach(function (lamp) {
        var q = Math.max(0, Math.min(1, (nowSec - lamp.delay) / (lampDrop.duration - 0.25)));
        if (q < 1) allDone = false;
        var dropEase = 1 - Math.pow(1 - q, 3.3);
        var len = 0.04 + (lamp.targetRopeLen - 0.04) * dropEase;
        applySingleLampDrop(lamp, len);
        lamp.pivot.rotation.z = Math.sin(q * Math.PI * 2.5 + lamp.phase * 0.3) * (1 - q) * 0.055;
      });
      if (allDone) {
        lampDrop.active = false;
        lampDrop.done = true;
        lamps.forEach(function (lamp) { applySingleLampDrop(lamp, lamp.targetRopeLen); });
      }
    } else {
      lamps.forEach(function (lamp) {
        lamp.pivot.rotation.z = Math.sin(elapsed * 0.92 + lamp.phase) * lamp.swayAmp;
        lamp.head.rotation.y = Math.sin(elapsed * 0.38 + lamp.phase) * 0.14;
      });
      var shimmer = 1.0 + Math.sin(elapsed * 3.1) * 0.06;
      glowHaloMat.uniforms.uOpacity.value = 0.50 * shimmer;
      shadeWovenMat.emissiveIntensity = 1.45 + Math.sin(elapsed * 3.1) * 0.12;
    }
    renderer.render(scene, camera);
  })();

  clusterRoot.visible = document.documentElement.getAttribute("data-theme") === "dark";
  // Start immediately on Dark load after preloader completes, or right away if already past loader
  if (clusterRoot.visible) {
    var pre = document.getElementById("preloader");
    if (!pre || pre.classList.contains("is-done")) {
      Halden.triggerHeroHangingLampDrop();
    }
  }
  return { sync: syncHangingVisibility };
}

Halden.initHero3D = function () {
try {
  Halden.heroHangingLamp = initHeroHangingLamp();
  Halden.hero3D = initExhibitionHero();
  initHomeSection4Showcase();
if (!Halden.hero3D) return;

  var activeFinish = document.querySelector(".hero .swatch-btn.is-active[data-finish]");
  if (activeFinish && activeFinish.getAttribute("data-finish") !== "sage") {
    Halden.hero3D.setFinish(activeFinish.getAttribute("data-finish"));
  }

  if (typeof ScrollTrigger !== "undefined") {
    ScrollTrigger.create({
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: function (trigger) {
        Halden.hero3D.setScrollTilt(trigger.progress);
      }
    });
  }
} catch (error) {
  console.error("Could not initialize the 3D hero:", error);
}

};
})(window.Halden);