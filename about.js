/* HALDEN STUDIO — ABOUT Page Bundle (Standalone) */

/**
 * HALDEN STUDIO — Product Catalog & Finish Definitions
 * Note: m01, t02, and c04 render live interactive Three.js 3D models on cards
 * so photography across the 6 pages never repeats.
 */
window.Halden = window.Halden || {};

window.Halden.FINISH_PALETTES = {
  sand: {
    label: "Anodized Sand / Brushed Brass",
    bodyHex: "#d9cfc0",
    grilleHex: "#9b8b7a",
    accentHex: "#b8965a",
    baseHex: "#c9beae",
    roughness: 0.34,
    metalness: 0.62
  },
  obsidian: {
    label: "Obsidian Slate / Copper Coil",
    bodyHex: "#24211f",
    grilleHex: "#36322f",
    accentHex: "#c4512d",
    baseHex: "#171513",
    roughness: 0.42,
    metalness: 0.55
  },
  sage: {
    label: "Forest Sage / Champagne Brass",
    bodyHex: "#4f5d4e",
    grilleHex: "#3d483c",
    accentHex: "#c8b282",
    baseHex: "#2f352e",
    roughness: 0.38,
    metalness: 0.52
  },
  terracotta: {
    label: "Terracotta Oxide / Raw Steel",
    bodyHex: "#b84d2b",
    grilleHex: "#7b331d",
    accentHex: "#d6cec2",
    baseHex: "#2b2623",
    roughness: 0.46,
    metalness: 0.44
  }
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
    badge: "Live 3D",
    price: 1280,
    subtitle: "Active Class-AB tabletop monitor",
    useLive3D: true,
    image: makeSilhouetteThumb("M-01 3D", "#ebe4d8", "#c4512d"),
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
    badge: "Live 3D",
    price: 1640,
    subtitle: "Smoked walnut & brass tonearm",
    useLive3D: true,
    image: makeSilhouetteThumb("T-02 3D", "#e4dccd", "#b8965a"),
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
    useLive3D: false,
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
    useLive3D: false,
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
    useLive3D: false,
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
    badge: "Live 3D",
    price: 220,
    subtitle: "Hand-thrown stoneware trio",
    useLive3D: true,
    image: makeSilhouetteThumb("C-04 3D", "#ebe4d8", "#9f3c1e"),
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
 * HALDEN STUDIO — End-to-End E-Commerce Storefront, Cart & Checkout Simulation
 */
window.Halden = window.Halden || {};

(function (Halden) {
  "use strict";

  var STORAGE_KEY = "halden_bag_v1";
  var FREE_SHIPPING_THRESHOLD = 1500;

  var state = {
    category: "all",
    sort: "featured",
    heroFinish: "sand",
    promoApplied: false,
    cart: [],
    selectedSwatches: {},
    activeModalProduct: null,
    activeModalFinish: null,
    checkoutStep: 1,
    customer: {
      name: "",
      email: "",
      address: "",
      city: ""
    }
  };

  function formatMoney(amount) {
    return "$" + Number(amount).toLocaleString("en-US");
  }

  function loadCart() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved) state.cart = JSON.parse(saved);
    } catch (e) {
      state.cart = [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch (e) {
      // Ignore storage limits in private mode
    }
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
        image: product.image,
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

  /* ------------------------------------------------------------------------
     Catalog Grid Rendering, Filtering & Sorting
     ------------------------------------------------------------------------ */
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
        return '<button class="' + cls + '" type="button" data-card-swatch="' + product.id + ":" + s.key + '" style="background:' + s.hex + ';" title="' + s.name + '" aria-label="Select ' + s.name + '"></button>';
      }).join("");

      var mediaInner = product.useLive3D
        ? '<canvas class="card-3d-canvas" data-card-3d="' + product.id + '" data-finish="' + activeFinish + '" aria-label="' + product.name + ' 3D preview"></canvas>'
        : '<img class="product-card__img" src="' + product.image + '" alt="' + product.name + '" loading="lazy">';

      return (
        '<article class="product-card" data-cursor="VIEW">' +
          '<div class="product-card__media">' +
            mediaInner +
            '<span class="product-card__badge">' + product.badge + '</span>' +
            '<div class="product-card__quickbar">' +
              '<button class="quickbar-btn quickbar-btn--add" type="button" data-quick-add="' + product.id + '">Add to Bag</button>' +
              '<button class="quickbar-btn quickbar-btn--inspect" type="button" data-quick-view="' + product.id + '">Configure</button>' +
            '</div>' +
          '</div>' +
          '<div class="product-card__info">' +
            '<div class="product-card__top">' +
              '<h3 class="product-card__title">' + product.name + '</h3>' +
              '<span class="product-card__price">' + formatMoney(product.price) + '</span>' +
            '</div>' +
            '<p class="product-card__sub">' + product.subtitle + '</p>' +
            '<div class="product-card__swatches">' + swatchesHtml + '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    // Mount live 3D WebGL stages on 3D product cards
    if (Halden.mountCard3D) {
      grid.querySelectorAll("[data-card-3d]").forEach(function (cvs) {
        Halden.mountCard3D(cvs, cvs.getAttribute("data-card-3d"), cvs.getAttribute("data-finish"));
      });
    }
  }

  /* ------------------------------------------------------------------------
     Cart Drawer Rendering & Totals
     ------------------------------------------------------------------------ */
  function calculateTotals() {
    var subtotal = state.cart.reduce(function (sum, item) {
      return sum + item.price * item.qty;
    }, 0);
    var discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
    return {
      subtotal: subtotal,
      discount: discount,
      total: Math.max(0, subtotal - discount)
    };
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
        var remaining = FREE_SHIPPING_THRESHOLD - totals.subtotal;
        shippingText.textContent = "Add " + formatMoney(remaining) + " more for complimentary white-glove courier";
      }
    }

    if (!itemsWrap) return;

    if (state.cart.length === 0) {
      itemsWrap.innerHTML =
        '<div class="cart-empty">' +
          '<div class="cart-empty__title">Your bag is quiet.</div>' +
          '<p style="font-size:0.9rem;">Explore our numbered Copenhagen editions or configure the M-01 Monolith in 3D.</p>' +
        '</div>';
      if (footer) footer.style.display = "none";
      return;
    }

    if (footer) footer.style.display = "flex";

    itemsWrap.innerHTML = state.cart.map(function (item, idx) {
      return (
        '<div class="cart-item">' +
          '<img class="cart-item__img" src="' + item.image + '" alt="' + item.name + '">' +
          '<div class="cart-item__body">' +
            '<div class="cart-item__top">' +
              '<div>' +
                '<div class="cart-item__name">' + item.name + '</div>' +
                '<div class="cart-item__variant">' + item.finishName + '</div>' +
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

  /* ------------------------------------------------------------------------
     Overlay Helpers (Backdrop, Cart Drawer, Quick-View, Search, Checkout)
     ------------------------------------------------------------------------ */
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
      if (product.useLive3D && Halden.mountCard3D) {
        mediaBox.innerHTML = '<canvas id="modal3DCanvas" style="width:100%;height:100%;display:block;"></canvas>';
      } else {
        mediaBox.innerHTML = '<img id="modalImg" src="' + product.image + '" alt="' + product.name + '">';
      }
    }
    document.getElementById("modalCategory").textContent = product.category;
    document.getElementById("modalTitle").textContent = product.name;
    document.getElementById("modalPrice").textContent = formatMoney(product.price);
    document.getElementById("modalDesc").textContent = product.description;

    renderModalSwatches();

    document.getElementById("modalSpecs").innerHTML = product.specs.map(function (sp) {
      return '<div><span>' + sp.label + '</span><strong>' + sp.value + '</strong></div>';
    }).join("");

    closeAllOverlays();
    document.getElementById("backdrop").classList.add("is-open");
    var modal = document.getElementById("productModal");
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");

    if (product.useLive3D && Halden.mountCard3D) {
      setTimeout(function () {
        Halden.mountCard3D(document.getElementById("modal3DCanvas"), product.id, state.activeModalFinish);
      }, 60);
    }
  }

  function renderModalSwatches() {
    var product = state.activeModalProduct;
    if (!product) return;
    var active = product.swatches.find(function (s) { return s.key === state.activeModalFinish; }) || product.swatches[0];
    document.getElementById("modalFinishLabel").textContent = active.name;

    document.getElementById("modalSwatches").innerHTML = product.swatches.map(function (s) {
      var cls = s.key === active.key ? "swatch-btn is-active" : "swatch-btn";
      return '<button class="' + cls + '" type="button" data-modal-swatch="' + s.key + '" style="background:' + s.hex + ';" aria-label="Select ' + s.name + '"></button>';
    }).join("");
  }

  /* ------------------------------------------------------------------------
     Multi-Step Checkout Flow
     ------------------------------------------------------------------------ */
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
          '<div class="field field--full">' +
            '<label for="chkName">Full Name</label>' +
            '<input id="chkName" required value="' + state.customer.name + '" placeholder="Soren Lindqvist">' +
          '</div>' +
          '<div class="field field--full">' +
            '<label for="chkEmail">Email Address</label>' +
            '<input id="chkEmail" type="email" required value="' + state.customer.email + '" placeholder="soren@atelier.dk">' +
          '</div>' +
          '<div class="field field--full">' +
            '<label for="chkAddress">Street Address</label>' +
            '<input id="chkAddress" required value="' + state.customer.address + '" placeholder="Bredgade 45, 2. th">' +
          '</div>' +
          '<div class="field">' +
            '<label for="chkCity">City</label>' +
            '<input id="chkCity" required value="' + state.customer.city + '" placeholder="Copenhagen">' +
          '</div>' +
          '<div class="field">' +
            '<label for="chkPost">Postal Code</label>' +
            '<input id="chkPost" required placeholder="1260">' +
          '</div>' +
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
            '<div style="font-size:0.92rem; margin-top:0.25rem;">' + state.customer.name + ' — ' + state.customer.address + ', ' + state.customer.city + '</div>' +
          '</div>' +
          '<div class="field field--full">' +
            '<label for="chkCard">Card Number (Demo Simulation)</label>' +
            '<input id="chkCard" required value="4242 •••• •••• 4242">' +
          '</div>' +
          '<div class="field">' +
            '<label for="chkExp">Expiry</label>' +
            '<input id="chkExp" required value="09 / 29">' +
          '</div>' +
          '<div class="field">' +
            '<label for="chkCvc">CVC</label>' +
            '<input id="chkCvc" required value="884">' +
          '</div>' +
          '<div class="field">' +
            '<button class="btn btn-outline" type="button" id="chkBackBtn" style="width:100%;">Back</button>' +
          '</div>' +
          '<div class="field">' +
            '<button class="btn btn-terracotta" type="submit" style="width:100%;">Authorize ' + formatMoney(totals.total) + '</button>' +
          '</div>' +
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
          '<h3 class="font-serif" style="font-size:2.2rem; line-height:1.1;">Thank you, ' + (state.customer.name || "Collector") + '.</h3>' +
          '<p style="color:var(--ink-secondary); max-width:40ch; font-size:0.94rem;">' +
            'Your Copenhagen workshop build ticket is confirmed. Calibration notes and courier tracking have been prepared for <strong>' + (state.customer.email || "your studio") + '</strong>.' +
          '</p>' +
          '<button class="btn btn-primary" type="button" id="chkDoneBtn">Return to Storefront</button>' +
        '</div>';

      document.getElementById("chkDoneBtn").addEventListener("click", closeAllOverlays);
    }
  }

  /* ------------------------------------------------------------------------
     Search Overlay
     ------------------------------------------------------------------------ */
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
          '<img src="' + p.image + '" alt="' + p.name + '">' +
          '<div>' +
            '<div style="font-family:var(--font-serif); font-size:1.15rem;">' + p.name + '</div>' +
            '<div class="font-mono" style="color:var(--ink-muted);">' + formatMoney(p.price) + '</div>' +
          '</div>' +
        '</button>'
      );
    }).join("");
  }

  /* ------------------------------------------------------------------------
     Event Delegation & Initialization
     ------------------------------------------------------------------------ */
  Halden.initStore = function () {
    loadCart();
    renderCatalog();
    renderCart();
    renderSearch("");

    // Hero 3D Finish Switcher
    document.querySelectorAll("[data-finish]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-finish");
        state.heroFinish = key;
        document.querySelectorAll("[data-finish]").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var pal = Halden.FINISH_PALETTES[key];
        if (pal) document.getElementById("heroFinishName").textContent = pal.label;
        if (Halden.hero3D) Halden.hero3D.setFinish(key);
        if (Halden.playClick) Halden.playClick();
      });
    });

    // Hero primary CTA adds M-01 with current 3D finish
    var heroOrderBtn = document.getElementById("heroOrderBtn");
    if (heroOrderBtn) {
      heroOrderBtn.addEventListener("click", function () {
        addToCart("m01", state.heroFinish);
        openCart();
      });
    }

    // Category filter tabs
    document.querySelectorAll(".filter-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        state.category = tab.getAttribute("data-category");
        document.querySelectorAll(".filter-tab").forEach(function (t) { t.classList.remove("is-active"); });
        tab.classList.add("is-active");
        renderCatalog();
        if (Halden.playClick) Halden.playClick();
      });
    });

    // Sort select
    var sortSelect = document.getElementById("sortSelect");
    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        state.sort = sortSelect.value;
        renderCatalog();
      });
    }

    // Delegated Product Grid clicks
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
        if (viewBtn) {
          openProductModal(viewBtn.getAttribute("data-quick-view"));
        }
      });
    }

    // Lookbook Hotspots
    document.querySelectorAll(".hotspot").forEach(function (pin) {
      pin.addEventListener("click", function () {
        openProductModal(pin.getAttribute("data-product-id"));
      });
    });

    // Modal swatch & add clicks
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

    // Cart Qty & Remove controls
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
        var rIdx = Number(rmBtn.getAttribute("data-remove-idx"));
        state.cart.splice(rIdx, 1);
        saveCart();
        renderCart();
      }
    });

    // Promo Form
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

    // Overlay Open/Close bindings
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

    // Search bindings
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

(function (Halden) {
  "use strict";

  var audioCtx = null, droneOsc = null, droneGain = null, soundEnabled = false;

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
    var hero = document.querySelector(".page-hero");
    if (typeof Halden.startAboutBuild === "function") Halden.startAboutBuild();
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    hero.querySelectorAll(".about-callout-path").forEach(function (path) {
      path.setAttribute("pathLength", "1");
    });
    hero.classList.add("is-revealing");
    if (typeof gsap === "undefined") return;
    var tl = gsap.timeline({ defaults: { overwrite: "auto" } });
    var header = document.getElementById("siteHeader");
    if (header) tl.fromTo(header, { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, ease: "power3.out", clearProps: "transform" }, 0);
    var lines = document.querySelectorAll(".hero-line");
    if (lines.length) tl.fromTo(lines, { yPercent: 115 }, { yPercent: 0, duration: 1.05, stagger: 0.11, ease: "power4.out", clearProps: "transform" }, 0.04);
    var heroMeta = document.querySelectorAll(".about-hero-eyebrow, .about-hero-rule, .page-hero__lead, .hero__cta-row, .hero-studio-controls");
    if (heroMeta.length) tl.fromTo(heroMeta, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.82, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity" }, 0.14);
    var stage = document.querySelector("#aboutDioramaStage, .page-hero__stage");
    if (stage) tl.fromTo(stage, { scale: 0.94, y: 24, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 1.05, ease: "power3.out", clearProps: "transform,opacity" }, 0.06);
    var rail = document.getElementById("aboutSectionRail");
    if (rail) tl.fromTo(rail, { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity" }, 0.32);
  };

  Halden.initSharedMotionAndShell = function () {
    initCursor();
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof Lenis !== "undefined" && !reduced) {
      Halden.lenis = new Lenis({
        duration: 1.25,
        lerp: 0.085,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        smoothWheel: true,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.4
      });
    }

    var progressWrap = document.getElementById("aboutScrollProgress");
    function updateScrollProgress() {
      if (!progressWrap) return;
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var pct = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      progressWrap.style.setProperty("--about-scroll-pct", pct.toFixed(4));
    }
    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    if (Halden.lenis) Halden.lenis.on("scroll", updateScrollProgress);

    var railBtns = Array.prototype.slice.call(document.querySelectorAll("#aboutSectionRail .eng-rail-btn[data-scroll-target]"));
    function setActiveRail(id) {
      railBtns.forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-scroll-target") === "#" + id);
      });
    }
    railBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sel = btn.getAttribute("data-scroll-target");
        var target = sel ? document.querySelector(sel) : null;
        if (!target) return;
        if (Halden.lenis) Halden.lenis.scrollTo(target, { offset: -24, duration: 1.15 });
        else target.scrollIntoView({ behavior: "smooth" });
        if (Halden.playClick) Halden.playClick();
      });
    });

    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
      if (Halden.lenis) {
        Halden.lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(function (time) { Halden.lenis.raf(time * 1000); });
        gsap.ticker.lagSmoothing(0);
      }

      document.querySelectorAll("[data-about-section]").forEach(function (sec) {
        var sid = sec.getAttribute("data-about-section");
        ScrollTrigger.create({
          trigger: sec,
          start: "top 48%",
          end: "bottom 48%",
          onEnter: function () { setActiveRail(sid); },
          onEnterBack: function () { setActiveRail(sid); }
        });
      });

      if (!reduced) {
        var statBoxes = document.querySelectorAll(".stat-box");
        if (statBoxes.length) {
          gsap.from(statBoxes, { y: 26, opacity: 0, duration: 0.75, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: ".manifesto-band", start: "top 75%", once: true } });
        }
        document.querySelectorAll(".about-reveal, .reveal-up").forEach(function (block) {
          gsap.from(block, {
            y: 38, opacity: 0, scale: 0.985, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity",
            scrollTrigger: { trigger: block, start: "top 86%", once: true }
          });
        });
        document.querySelectorAll(".reveal-stagger").forEach(function (group) {
          if (!group.children.length) return;
          gsap.from(group.children, {
            y: 30, opacity: 0, scale: 0.97, duration: 0.78, stagger: 0.11, ease: "power3.out", clearProps: "transform,opacity",
            scrollTrigger: { trigger: group, start: "top 84%", once: true }
          });
        });
        document.querySelectorAll(".process-step").forEach(function (step, idx) {
          gsap.from(step, {
            x: 24, opacity: 0, duration: 0.7, delay: idx * 0.08, ease: "power3.out", clearProps: "transform,opacity",
            scrollTrigger: { trigger: ".process-steps", start: "top 84%", once: true }
          });
        });
        document.querySelectorAll(".charter-metric").forEach(function (card, idx) {
          gsap.from(card, {
            y: 26, opacity: 0, scale: 0.96, duration: 0.72, delay: idx * 0.08, ease: "power3.out", clearProps: "transform,opacity",
            scrollTrigger: { trigger: ".charter-metrics", start: "top 84%", once: true }
          });
        });
        document.querySelectorAll(".city-card__media img, .process-visual, .about-cta-card").forEach(function (el) {
          gsap.fromTo(el, { y: 12 }, {
            y: -12, ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 }
          });
        });
      }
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
        if (Halden.lenis) Halden.lenis.scrollTo(target, { offset: -20, duration: 1.1 });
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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      loader.classList.add("is-done");
      onFinish();
      return;
    }
    var isFast = loader.getAttribute("data-fast") === "true", progress = 0;
    var step = setInterval(function () {
      progress = Math.min(100, progress + (isFast ? 22 : Math.floor(Math.random() * 14) + 10));
      if (countEl) countEl.textContent = String(progress).padStart(2, "0");
      if (barEl) barEl.style.width = progress + "%";
      if (progress >= 100) {
        clearInterval(step);
        setTimeout(function () {
          var fallback;
          function finish() {
            clearTimeout(fallback);
            loader.removeEventListener("transitionend", onExit);
            onFinish();
          }
          function onExit(event) {
            if (event.target === loader && event.propertyName === "transform") finish();
          }
          loader.addEventListener("transitionend", onExit);
          fallback = setTimeout(finish, 1000);
          loader.classList.add("is-done");
        }, isFast ? 120 : 180);
      }
    }, isFast ? 32 : 48);
  };
})(window.Halden);

(function (Halden) {
  "use strict";
  if (typeof THREE !== "undefined") {
    function makeTex(size, draw, repeat, srgb) {
      var c = document.createElement("canvas");
      c.width = c.height = size;
      draw(c.getContext("2d"), size);
      var t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      if (repeat) t.repeat.set(repeat, repeat);
      if (srgb) t.encoding = THREE.sRGBEncoding;
      t.anisotropy = 8;
      return t;
    }

    function createBrushedMetalTex() {
      return makeTex(512, function (g, s) {
        g.fillStyle = "#888888";
        g.fillRect(0, 0, s, s);
        for (var y = 0; y < s; y++) {
          var v = 114 + Math.floor(Math.random() * 34);
          g.fillStyle = "rgb(" + v + "," + v + "," + v + ")";
          g.fillRect(0, y, s, 1);
        }
      }, 2, false);
    }

    function createTravertineTex() {
      return makeTex(512, function (g, s) {
        g.fillStyle = "#dfd2c2";
        g.fillRect(0, 0, s, s);
        for (var y = 0; y < s; y += 2) {
          var shift = Math.sin(y * 0.03) * 5 + (Math.random() - 0.5) * 4;
          g.fillStyle = "rgba(" + Math.round(218 + shift) + "," + Math.round(204 + shift) + "," + Math.round(186 + shift) + ",0.35)";
          g.fillRect(0, y, s, 2);
        }
        for (var i = 0; i < 420; i++) {
          g.fillStyle = Math.random() > 0.45 ? "rgba(154,138,118,0.09)" : "rgba(244,237,227,0.12)";
          g.fillRect(Math.random() * s, Math.random() * s, 6 + Math.random() * 22, 1 + Math.random() * 1.5);
        }
      }, 0.24, true);
    }

    function createSmokedOakTex() {
      return makeTex(512, function (g, s) {
        g.fillStyle = "#4d3827";
        g.fillRect(0, 0, s, s);
        for (var x = 0; x < s; x += 2) {
          var v = Math.sin(x * 0.08) * 9 + (Math.random() - 0.5) * 12;
          g.fillStyle = "rgb(" + Math.round(76 + v) + "," + Math.round(56 + v * 0.7) + "," + Math.round(39 + v * 0.5) + ")";
          g.fillRect(x, 0, 2, s);
        }
      }, 1.1, true);
    }

    function createWornOakTex() {
      return makeTex(512, function (g, s) {
        g.fillStyle = "#7a5b3e";
        g.fillRect(0, 0, s, s);
        for (var y = 0; y < s; y += 2) {
          var v = Math.sin(y * 0.09) * 10 + (Math.random() - 0.5) * 10;
          g.fillStyle = "rgb(" + Math.round(118 + v) + "," + Math.round(88 + v * 0.8) + "," + Math.round(60 + v * 0.6) + ")";
          g.fillRect(0, y, s, 2);
        }
        for (var p = 0; p < 5; p++) {
          g.fillStyle = "rgba(42, 30, 20, 0.25)";
          g.fillRect(0, p * (s / 5), s, 2);
        }
        // Subtle bench patina scuffs and oil wear
        for (var k = 0; k < 240; k++) {
          g.fillStyle = k % 2 === 0 ? "rgba(46, 34, 22, 0.14)" : "rgba(170, 140, 108, 0.10)";
          g.fillRect(Math.random() * s, Math.random() * s, 8 + Math.random() * 28, 1.2);
        }
      }, 1, true);
    }

    function createClayGlazeTex(baseHex, fleckHex) {
      return makeTex(512, function (g, s) {
        var gr = g.createLinearGradient(0, 0, 0, s);
        gr.addColorStop(0, baseHex);
        gr.addColorStop(0.75, baseHex);
        gr.addColorStop(1, fleckHex || "#9b856e");
        g.fillStyle = gr;
        g.fillRect(0, 0, s, s);
        for (var i = 0; i < 1400; i++) {
          g.fillStyle = i % 3 === 0 ? "rgba(70, 58, 46, 0.14)" : "rgba(242, 232, 218, 0.12)";
          g.fillRect(Math.random() * s, Math.random() * s, 1.4 + Math.random() * 2, 1.4 + Math.random() * 2);
        }
      }, 1.0, true);
    }

    function createStonewareTex() {
      return createClayGlazeTex("#cbb79f", "#b19a80");
    }

    function createPlasterWallTex() {
      return makeTex(512, function (g, s) {
        g.fillStyle = "#c8b29b";
        g.fillRect(0, 0, s, s);
        for (var i = 0; i < 320; i++) {
          g.fillStyle = Math.random() > 0.5 ? "rgba(148,128,108,0.018)" : "rgba(246,236,222,0.02)";
          g.beginPath();
          g.arc(Math.random() * s, Math.random() * s, 20 + Math.random() * 48, 0, Math.PI * 2);
          g.fill();
        }
      }, 0.20, true);
    }

    function createOpalDomeTex() {
      var c = document.createElement("canvas");
      c.width = 256;
      c.height = 256;
      var g = c.getContext("2d");
      var grad = g.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0, "#ebd7bc");
      grad.addColorStop(0.45, "#f7e0be");
      grad.addColorStop(1, "#ffca88");
      g.fillStyle = grad;
      g.fillRect(0, 0, 256, 256);
      var t = new THREE.CanvasTexture(c);
      t.encoding = THREE.sRGBEncoding;
      return t;
    }

    function createShadowTexture() {
      var canvas = document.createElement("canvas");
      canvas.width = canvas.height = 256;
      var ctx = canvas.getContext("2d");
      var grad = ctx.createRadialGradient(128, 128, 16, 128, 128, 122);
      grad.addColorStop(0, "rgba(18, 15, 12, 0.36)");
      grad.addColorStop(0.5, "rgba(18, 15, 12, 0.14)");
      grad.addColorStop(1, "rgba(18, 15, 12, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
      return new THREE.CanvasTexture(canvas);
    }

    function buildAboutStudioEnv(renderer) {
      var pmrem = new THREE.PMREMGenerator(renderer);
      pmrem.compileEquirectangularShader();
      var envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0x27211c);

      function panel(w, h, hex, mul, pos) {
        var m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(mul), side: THREE.DoubleSide })
        );
        m.position.set(pos[0], pos[1], pos[2]);
        m.lookAt(0, 0, 0);
        envScene.add(m);
      }

      panel(12, 8, 0xfff0db, 4.2, [-4.5, 8, 4]);
      panel(4.5, 9, 0xffe8cc, 2.8, [8.5, 2.5, 4]);
      panel(6, 8, 0xd6e0ea, 1.5, [-8.5, 2, -2]);
      panel(8, 4, 0xd47d54, 1.4, [1, 2.5, -8.5]);
      // Negative-fill dark bands for realistic metallic edge contrast
      panel(3.5, 10, 0x14110f, 1, [4.5, 1, 7.5]);
      panel(3.5, 10, 0x14110f, 1, [-5.5, 1, 7]);

      var floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), new THREE.MeshBasicMaterial({ color: 0x5c4f42 }));
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -3;
      envScene.add(floor);

      var rt = pmrem.fromScene(envScene, 0.035);
      pmrem.dispose();
      return rt.texture;
    }

    function linearCol(hex) {
      return new THREE.Color(hex).convertSRGBToLinear();
    }

    function createEngravedPlinthLabelTex() {
      var c = document.createElement("canvas");
      c.width = 1024;
      c.height = 96;
      var ctx = c.getContext("2d");
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "500 22px 'IBM Plex Mono', 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = "rgba(52, 43, 35, 0.86)";
      var textL = "C O P E N H A G E N";
      var textR = "K Y O T O";
      ctx.fillText(textL, 255, 48);
      ctx.fillText(textR, 769, 48);
      ctx.fillStyle = "rgba(52, 43, 35, 0.58)";
      ctx.fillRect(482, 47, 60, 2);
      var t = new THREE.CanvasTexture(c);
      t.encoding = THREE.sRGBEncoding;
      t.anisotropy = 8;
      return t;
    }

    function createCopenhagenWindowTex() {
      var c = document.createElement("canvas");
      c.width = 512;
      c.height = 512;
      var g = c.getContext("2d");
      var sky = g.createLinearGradient(0, 0, 0, 512);
      sky.addColorStop(0, "#f2dac0");
      sky.addColorStop(0.55, "#eac8a8");
      sky.addColorStop(1, "#cfa988");
      g.fillStyle = sky;
      g.fillRect(0, 0, 512, 512);

      // Soft warm Copenhagen gable roofs & brick facades in sunset haze
      var roofs = [
        { x: 0, w: 120, y: 215, peak: 145, wall: "#965d46", roof: "#4a433d" },
        { x: 112, w: 130, y: 195, peak: 125, wall: "#a86d52", roof: "#3c3733" },
        { x: 235, w: 140, y: 225, peak: 158, wall: "#8b543f", roof: "#52463d" },
        { x: 368, w: 144, y: 205, peak: 135, wall: "#9f644a", roof: "#433c36" }
      ];
      roofs.forEach(function (b) {
        g.fillStyle = b.wall;
        g.fillRect(b.x, b.y, b.w, 512 - b.y);
        g.fillStyle = b.roof;
        g.beginPath();
        g.moveTo(b.x, b.y);
        g.lineTo(b.x + b.w * 0.5, b.peak);
        g.lineTo(b.x + b.w, b.y);
        g.closePath();
        g.fill();
        g.fillStyle = "rgba(255, 224, 178, 0.52)";
        for (var wy = b.y + 32; wy < 470; wy += 62) {
          for (var wx = b.x + 22; wx < b.x + b.w - 28; wx += 42) {
            g.fillRect(wx, wy, 22, 34);
          }
        }
      });
      var t = new THREE.CanvasTexture(c);
      t.encoding = THREE.sRGBEncoding;
      return t;
    }

    function createKyotoGardenTex() {
      var c = document.createElement("canvas");
      c.width = 512;
      c.height = 512;
      var g = c.getContext("2d");
      var sky = g.createLinearGradient(0, 0, 0, 512);
      sky.addColorStop(0, "#f5e3c6");
      sky.addColorStop(0.45, "#e6c99b");
      sky.addColorStop(1, "#7c8456");
      g.fillStyle = sky;
      g.fillRect(0, 0, 512, 512);
      for (var i = 0; i < 180; i++) {
        g.fillStyle = i % 3 === 0 ? "rgba(104, 118, 66, 0.45)" : (i % 3 === 1 ? "rgba(162, 168, 92, 0.4)" : "rgba(74, 88, 48, 0.4)");
        g.beginPath();
        g.arc(Math.random() * 512, 160 + Math.random() * 340, 12 + Math.random() * 34, 0, Math.PI * 2);
        g.fill();
      }
      var t = new THREE.CanvasTexture(c);
      t.encoding = THREE.sRGBEncoding;
      return t;
    }

    function initAboutHero() {
      var canvas = document.getElementById("aboutHeroCanvas");
      if (!canvas) return;
      var stage = canvas.parentElement;

      var renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch (e) {
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.04;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.physicallyCorrectLights = true;

      var scene = new THREE.Scene();
      scene.environment = buildAboutStudioEnv(renderer);

      var camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.set(0.0, 0.34, 8.8);
      camera.lookAt(0, -0.04, 0);

      // Architectural studio light rig (soft shadow depth + window sunbeam + warm pendant glow)
      scene.add(new THREE.HemisphereLight(0xf6e6d0, 0x26291f, 0.34));

      var key = new THREE.DirectionalLight(0xffebd0, 1.85);
      key.position.set(-4.2, 6.4, 5.6);
      key.castShadow = true;
      key.shadow.mapSize.set(2048, 2048);
      key.shadow.camera.left = -3.4;
      key.shadow.camera.right = 3.4;
      key.shadow.camera.top = 2.1;
      key.shadow.camera.bottom = -1.8;
      key.shadow.camera.far = 20;
      key.shadow.radius = 3.2;
      key.shadow.bias = -0.0003;
      key.shadow.normalBias = 0.015;
      scene.add(key);

      var fill = new THREE.DirectionalLight(0xcddae8, 0.38);
      fill.position.set(5.2, 2.6, 4.8);
      scene.add(fill);

      var rim = new THREE.DirectionalLight(0xe5ad7c, 0.85);
      rim.position.set(0.8, 4.6, -5.6);
      scene.add(rim);

      var floor = new THREE.Mesh(
        new THREE.PlaneGeometry(24, 24),
        new THREE.ShadowMaterial({ opacity: 0.48 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -1.365;
      floor.receiveShadow = true;
      scene.add(floor);

      // Shared PBR Textures & Linear-sRGB Materials
      var travTex = createTravertineTex();
      var plasterTex = createPlasterWallTex();
      var brushedTex = createBrushedMetalTex();
      var oakTex = createSmokedOakTex();
      var wornOakTex = createWornOakTex();
      var clayLightTex = createClayGlazeTex("#d5c3ae", "#bca68e");
      var clayAshTex = createClayGlazeTex("#9e9486", "#6b6154");
      var aoSpotTex = createShadowTexture();
      var opalTex = createOpalDomeTex();

      var travertineMat = new THREE.MeshStandardMaterial({
        color: linearCol(0xdcc7af),
        map: travTex,
        bumpMap: travTex,
        bumpScale: 0.004,
        roughness: 0.78,
        metalness: 0.02
      });
      var plasterMat = new THREE.MeshStandardMaterial({
        color: linearCol(0xc3ab94),
        map: plasterTex,
        bumpMap: travTex,
        bumpScale: 0.0025,
        roughness: 0.90,
        metalness: 0.01
      });
      var smokedOakMat = new THREE.MeshStandardMaterial({
        color: linearCol(0x553d29),
        map: oakTex,
        bumpMap: oakTex,
        bumpScale: 0.012,
        roughness: 0.64,
        metalness: 0.03
      });
      var wornOakBenchMat = new THREE.MeshStandardMaterial({
        color: linearCol(0x886848),
        map: wornOakTex,
        bumpMap: wornOakTex,
        bumpScale: 0.014,
        roughness: 0.68,
        metalness: 0.02
      });
      var darkSteelMat = new THREE.MeshStandardMaterial({
        color: linearCol(0x282927),
        roughness: 0.45,
        metalness: 0.78
      });
      var ironLatheMat = new THREE.MeshStandardMaterial({
        color: linearCol(0x294438),
        roughness: 0.40,
        metalness: 0.46
      });
      var steelMachinedMat = new THREE.MeshStandardMaterial({
        color: linearCol(0xbec3c6),
        roughnessMap: brushedTex,
        roughness: 0.22,
        metalness: 0.94,
        envMapIntensity: 1.5
      });
      var brassMat = new THREE.MeshStandardMaterial({
        color: linearCol(0xcba35c),
        roughnessMap: brushedTex,
        roughness: 0.21,
        metalness: 0.95,
        envMapIntensity: 1.6
      });
      var clayWetMat = new THREE.MeshStandardMaterial({
        color: linearCol(0xa38971),
        map: clayLightTex,
        roughness: 0.24,
        metalness: 0.04
      });
      var clayLightMat = new THREE.MeshStandardMaterial({
        color: linearCol(0xd4c2ac),
        map: clayLightTex,
        bumpMap: clayLightTex,
        bumpScale: 0.010,
        roughness: 0.84,
        metalness: 0.02
      });
      var clayAshMat = new THREE.MeshStandardMaterial({
        color: linearCol(0xa2988a),
        map: clayAshTex,
        bumpMap: clayAshTex,
        bumpScale: 0.010,
        roughness: 0.76,
        metalness: 0.04
      });
      var clayDarkMat = new THREE.MeshStandardMaterial({
        color: linearCol(0x4a3f36),
        roughness: 0.52,
        metalness: 0.06
      });
      var opalLampMat = new THREE.MeshStandardMaterial({
        color: linearCol(0xf6dfbf),
        map: opalTex,
        emissive: linearCol(0xffb86b),
        emissiveMap: opalTex,
        emissiveIntensity: 0.68,
        roughness: 0.36,
        metalness: 0.02
      });

      var root = new THREE.Group();

      // Hotspot registry for direct 3D raycasting + projected HTML hotspot buttons + emissive highlight
      var HOTSPOT_DATA = {
        lathe: {
          city: "Copenhagen Atelier",
          title: "Precision Engine Lathe",
          material: "Cast Iron Enamel, Ground Steel & Brass",
          role: "Turns raw billet housings & knurled dial spindles to ±0.02 mm tolerance.",
          craft: "Hand-scraped prismatic bed ways ensure zero chatter when finishing acoustic bezels."
        },
        brass: {
          city: "Copenhagen Atelier",
          title: "C360 Acoustic Bezel & Dial",
          material: "Solid Unlacquered Brushed Brass",
          role: "Frames the woven wool driver grille and weights the mechanical rotary attenuator.",
          craft: "Inspected on an oiled oak bench with steel vernier calipers before paired assembly."
        },
        lamp: {
          city: "Shared Specification",
          title: "Suspended Opal Pendant",
          material: "Acid-Etched Opal Glass & Turned Brass",
          role: "Casts glare-free 2700 K task illumination across both workshops.",
          craft: "Shared luminaire geometry connects Copenhagen’s machine floor with Kyoto’s pottery bench."
        },
        wheel: {
          city: "Kyoto Atelier",
          title: "Weighted Throwing Wheel",
          material: "Cast Alloy Wheelhead, Travertine & Smoked Oak",
          role: "Shapes damp mineral clay cylinders into seamless ceramic acoustic vessels.",
          craft: "High-inertia flywheel rotation lets the potter draw uniform 4 mm walls by touch."
        },
        stoneware: {
          city: "Kyoto Atelier",
          title: "Wood-Fired Stoneware",
          material: "Shigaraki Clay & Natural Ash Glaze",
          role: "Provides acoustically deadened ceramic housings finished outside Kyoto.",
          craft: "Natural mineral iron speckles shift subtly between matte sandstone and deep umber."
        }
      };

      var hotspotRegistry = {};
      function registerHotspotGroup(keyName, anchorObj, meshes) {
        hotspotRegistry[keyName] = { anchor: anchorObj, meshes: meshes || [] };
        meshes.forEach(function (m) { m.userData.hotspotKey = keyName; });
      }

      // ------------------------------------------------------------------
      // 1. Sculpted Rounded Travertine Base Plinth ("COPENHAGEN — KYOTO")
      // ------------------------------------------------------------------
      var pw = 3.12, pd = 1.12, pr = 1.06;
      var plinthShape = new THREE.Shape();
      plinthShape.moveTo(-pw + pr, -pd);
      plinthShape.lineTo(pw - pr, -pd);
      plinthShape.absarc(pw - pr, 0, pd, -Math.PI / 2, Math.PI / 2, false);
      plinthShape.lineTo(-pw + pr, pd);
      plinthShape.absarc(-pw + pr, 0, pd, Math.PI / 2, Math.PI * 1.5, false);

      var plinthGeo = new THREE.ExtrudeGeometry(plinthShape, {
        depth: 0.30,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.04,
        bevelSegments: 4,
        curveSegments: 36
      });
      var basePlinth = new THREE.Mesh(plinthGeo, travertineMat);
      basePlinth.rotation.x = -Math.PI / 2;
      basePlinth.position.y = -1.32;
      root.add(basePlinth);

      var labelPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(4.1, 0.32),
        new THREE.MeshBasicMaterial({ map: createEngravedPlinthLabelTex(), transparent: true, depthWrite: false })
      );
      labelPlane.position.set(0, -1.16, pd + 0.044);
      root.add(labelPlane);

      // ------------------------------------------------------------------
      // 2. Continuous Sweeping Twin-Arch Travertine Architectural Shell
      // ------------------------------------------------------------------
      var shellShape = new THREE.Shape();
      shellShape.moveTo(-2.90, -0.98);
      shellShape.lineTo(-2.90, 0.22);
      shellShape.bezierCurveTo(-2.90, 1.56, -1.78, 1.66, -1.04, 1.50);
      shellShape.bezierCurveTo(-0.46, 1.38, -0.22, 1.28, 0, 1.28);
      shellShape.bezierCurveTo(0.22, 1.28, 0.46, 1.38, 1.04, 1.50);
      shellShape.bezierCurveTo(1.78, 1.66, 2.90, 1.56, 2.90, 0.22);
      shellShape.lineTo(2.90, -0.98);
      shellShape.closePath();

      var leftHole = new THREE.Path();
      leftHole.moveTo(-2.58, -0.98);
      leftHole.lineTo(-2.58, 0.20);
      leftHole.bezierCurveTo(-2.58, 1.38, -0.22, 1.38, -0.22, 0.20);
      leftHole.lineTo(-0.22, -0.98);
      leftHole.closePath();
      shellShape.holes.push(leftHole);

      var rightHole = new THREE.Path();
      rightHole.moveTo(0.22, -0.98);
      rightHole.lineTo(0.22, 0.20);
      rightHole.bezierCurveTo(0.22, 1.38, 2.58, 1.38, 2.58, 0.20);
      rightHole.lineTo(2.58, -0.98);
      rightHole.closePath();
      shellShape.holes.push(rightHole);

      var shellGeo = new THREE.ExtrudeGeometry(shellShape, {
        depth: 1.84,
        bevelEnabled: true,
        bevelThickness: 0.032,
        bevelSize: 0.032,
        bevelSegments: 4,
        curveSegments: 36
      });
      var archShell = new THREE.Mesh(shellGeo, travertineMat);
      archShell.position.set(0, 0, -0.92);
      root.add(archShell);

      var backWallShape = new THREE.Shape();
      backWallShape.moveTo(-2.82, -0.98);
      backWallShape.lineTo(-2.82, 0.22);
      backWallShape.bezierCurveTo(-2.82, 1.50, -1.72, 1.59, -1.02, 1.44);
      backWallShape.bezierCurveTo(-0.44, 1.32, -0.22, 1.24, 0, 1.24);
      backWallShape.bezierCurveTo(0.22, 1.24, 0.44, 1.32, 1.02, 1.44);
      backWallShape.bezierCurveTo(1.72, 1.59, 2.82, 1.50, 2.82, 0.22);
      backWallShape.lineTo(2.82, -0.98);
      backWallShape.closePath();

      var backWall = new THREE.Mesh(
        new THREE.ExtrudeGeometry(backWallShape, { depth: 0.14, bevelEnabled: false, curveSegments: 32 }),
        plasterMat
      );
      backWall.position.set(0, 0, -0.96);
      root.add(backWall);

      var centerDivider = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.15, 1.66), plasterMat);
      centerDivider.position.set(0, 0.10, -0.08);
      root.add(centerDivider);

      // Helper for Contact AO Floor Shadow Discs
      function addContactAO(x, z, rx, rz, alpha) {
        var m = new THREE.Mesh(
          new THREE.PlaneGeometry(rx, rz),
          new THREE.MeshBasicMaterial({ map: aoSpotTex, transparent: true, opacity: alpha || 0.74, depthWrite: false })
        );
        m.rotation.x = -Math.PI / 2;
        m.position.set(x, -0.976, z);
        m.userData.isAO = true;
        root.add(m);
      }

      addContactAO(-1.32, -0.44, 1.95, 0.85, 0.80);
      addContactAO(-1.84, 0.34, 1.45, 0.85, 0.78);
      addContactAO(-2.12, -0.02, 0.48, 0.48, 0.78);
      addContactAO(-0.52, -0.02, 0.45, 0.45, 0.66);
      addContactAO(0.46, -0.34, 0.56, 0.56, 0.74);
      addContactAO(1.54, 0.24, 0.72, 0.72, 0.78);
      addContactAO(1.94, 0.26, 0.52, 0.52, 0.78);
      addContactAO(2.24, -0.34, 0.92, 0.92, 0.80);

      // Suspended Frosted Opal Pendant Lamps + Downward SpotLight Cones
      var lampMeshes = [];
      var leftPendantAnchor = new THREE.Object3D();
      leftPendantAnchor.position.set(-1.42, 0.62, 0.04);
      root.add(leftPendantAnchor);

      function buildPendant(x, cordTopY, domeY) {
        var pg = new THREE.Group();
        var cord = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, cordTopY - domeY, 8), darkSteelMat);
        cord.position.set(x, (cordTopY + domeY) * 0.5, 0.04);
        pg.add(cord);

        var brassCap = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.11, 20), brassMat);
        brassCap.position.set(x, domeY + 0.05, 0.04);
        pg.add(brassCap);

        var dome = new THREE.Mesh(
          new THREE.SphereGeometry(0.23, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.52),
          opalLampMat.clone()
        );
        dome.position.set(x, domeY - 0.18, 0.04);
        pg.add(dome);
        lampMeshes.push(dome, brassCap);

        var pLight = new THREE.PointLight(0xffc985, 2.3, 4.4, 1.5);
        pLight.position.set(x, domeY - 0.22, 0.08);
        pg.add(pLight);

        var downSpot = new THREE.SpotLight(0xffcb88, 3.3, 3.8, Math.PI * 0.34, 0.65, 1.4);
        downSpot.position.set(x, domeY - 0.19, 0.04);
        downSpot.target.position.set(x, -0.98, 0.04);
        pg.add(downSpot);
        pg.add(downSpot.target);
        return pg;
      }

      root.add(buildPendant(-1.42, 1.18, 0.72));
      root.add(buildPendant(1.42, 1.18, 0.72));

      // ------------------------------------------------------------------
      //Helper: Realistic Articulated Architectural Figure Builder
      // ------------------------------------------------------------------
      function makeArtisan(cfg) {
        var person = new THREE.Group();
        var skinMat = new THREE.MeshStandardMaterial({ color: linearCol(cfg.skin || 0xd4b196), roughness: 0.68, metalness: 0.01 });
        var hairMat = new THREE.MeshStandardMaterial({ color: linearCol(cfg.hair || 0x2f251e), roughness: 0.78 });
        var shirtMat = new THREE.MeshStandardMaterial({ color: linearCol(cfg.shirt || 0xd2d6d8), roughness: 0.88 });
        var apronMat = new THREE.MeshStandardMaterial({ color: linearCol(cfg.apron || 0x323430), roughness: 0.86 });
        var pantMat = new THREE.MeshStandardMaterial({ color: linearCol(0x272a2d), roughness: 0.84 });
        var shoeMat = new THREE.MeshStandardMaterial({ color: linearCol(0x1f1c19), roughness: 0.62 });

        var upperBody = new THREE.Group();

        if (!cfg.seated) {
          [-0.068, 0.068].forEach(function (lx) {
            var thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.038, 0.42, 12), pantMat);
            thigh.position.set(lx, 0.22, 0);
            person.add(thigh);
            var shoe = new THREE.Mesh(new THREE.BoxGeometry(0.066, 0.042, 0.13), shoeMat);
            shoe.position.set(lx, 0.021, 0.025);
            person.add(shoe);
          });
          upperBody.position.set(0, 0.43, 0);
        } else {
          // Seated thighs forward + calves grounded to floor
          [-0.072, 0.072].forEach(function (lx) {
            var thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.042, 0.24, 12), pantMat);
            thigh.rotation.x = Math.PI / 2 - 0.12;
            thigh.position.set(lx, 0.35, 0.11);
            person.add(thigh);
            var calf = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.33, 12), pantMat);
            calf.position.set(lx, 0.17, 0.21);
            person.add(calf);
            var shoe = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.038, 0.12), shoeMat);
            shoe.position.set(lx, 0.019, 0.23);
            person.add(shoe);
          });
          upperBody.position.set(0, 0.38, 0);
        }

        // Tapered Torso + Craftsman Apron
        var torsoPts = [
          new THREE.Vector2(0.001, 0),
          new THREE.Vector2(0.112, 0),
          new THREE.Vector2(0.104, 0.13),
          new THREE.Vector2(0.125, 0.28),
          new THREE.Vector2(0.088, 0.34),
          new THREE.Vector2(0.001, 0.34)
        ];
        var torso = new THREE.Mesh(new THREE.LatheGeometry(torsoPts, 18), shirtMat);
        torso.scale.set(1.06, 1.0, 0.74);
        upperBody.add(torso);

        var apronSkirt = new THREE.Mesh(new THREE.CylinderGeometry(0.114, 0.124, 0.32, 16, 1, false, -Math.PI * 0.42, Math.PI * 0.84), apronMat);
        apronSkirt.scale.set(1.02, 1, 0.76);
        apronSkirt.position.set(0, 0.06, 0.012);
        upperBody.add(apronSkirt);

        var apronBib = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.018), apronMat);
        apronBib.position.set(0, 0.22, 0.085);
        upperBody.add(apronBib);

        // Head & Neck Group
        var headGroup = new THREE.Group();
        headGroup.position.set(0, 0.35, 0.01);
        var neck = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.06, 12), skinMat);
        neck.position.y = 0.025;
        headGroup.add(neck);

        var cranium = new THREE.Mesh(new THREE.SphereGeometry(0.072, 18, 16), skinMat);
        cranium.scale.set(0.88, 1.12, 0.96);
        cranium.position.set(0, 0.105, 0.01);
        headGroup.add(cranium);

        var hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
        hairCap.scale.set(0.90, 1.08, 1.02);
        hairCap.rotation.x = -0.35;
        hairCap.position.set(0, 0.112, 0.002);
        headGroup.add(hairCap);

        if (cfg.hairBun) {
          var bun = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 10), hairMat);
          bun.position.set(0, 0.105, -0.072);
          headGroup.add(bun);
        }
        upperBody.add(headGroup);

        // Articulated Arms (Shoulder -> Elbow -> Forearm -> Wrist/Hand)
        function makeArm(side) {
          var shoulder = new THREE.Group();
          shoulder.position.set(side * 0.135, 0.29, 0.01);
          var upper = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.026, 0.17, 10), shirtMat);
          upper.position.y = -0.085;
          shoulder.add(upper);

          var elbow = new THREE.Group();
          elbow.position.y = -0.17;
          var fore = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.020, 0.16, 10), skinMat);
          fore.position.y = -0.08;
          elbow.add(fore);

          var handGroup = new THREE.Group();
          handGroup.position.y = -0.165;
          var palm = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), skinMat);
          palm.scale.set(0.95, 1.25, 0.72);
          handGroup.add(palm);

          elbow.add(handGroup);
          shoulder.add(elbow);
          upperBody.add(shoulder);
          return { shoulder: shoulder, elbow: elbow, hand: handGroup };
        }

        var leftArm = makeArm(-1);
        var rightArm = makeArm(1);
        person.add(upperBody);

        return {
          root: person,
          upperBody: upperBody,
          head: headGroup,
          leftArm: leftArm,
          rightArm: rightArm
        };
      }

      // ------------------------------------------------------------------
      // 3. LEFT BAY: COPENHAGEN Precision Naval Machine Shop
      // ------------------------------------------------------------------
      var cphGroup = new THREE.Group();

      // Recessed Copenhagen Loft Daylight Window (Left Inner Wall)
      var cphWinGroup = new THREE.Group();
      cphWinGroup.position.set(-2.42, -0.02, -0.32);
      cphWinGroup.rotation.y = Math.PI * 0.43;

      var cphBackdrop = new THREE.Mesh(
        new THREE.PlaneGeometry(0.86, 1.24),
        new THREE.MeshBasicMaterial({ map: createCopenhagenWindowTex() })
      );
      cphBackdrop.position.z = -0.018;
      cphWinGroup.add(cphBackdrop);

      for (var mx = -0.42; mx <= 0.43; mx += 0.21) {
        var barV = new THREE.Mesh(new THREE.BoxGeometry(0.009, 1.26, 0.018), darkSteelMat);
        barV.position.set(mx, 0, 0);
        cphWinGroup.add(barV);
      }
      for (var my = -0.60; my <= 0.62; my += 0.21) {
        var barH = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.009, 0.018), darkSteelMat);
        barH.position.set(0, my, 0);
        cphWinGroup.add(barH);
      }
      cphGroup.add(cphWinGroup);

      // Soft Daylight Shaft from Copenhagen Window onto Lathe & Bench
      var windowSunSpot = new THREE.SpotLight(0xffe9cf, 2.8, 4.6, Math.PI * 0.28, 0.72, 1.3);
      windowSunSpot.position.set(-2.35, 0.45, -0.20);
      windowSunSpot.target.position.set(-1.35, -0.75, 0.15);
      cphGroup.add(windowSunSpot);
      cphGroup.add(windowSunSpot.target);

      // Heavy Forest-Green Cast-Iron Naval Metal Lathe
      var latheGroup = new THREE.Group();
      latheGroup.position.set(-1.26, -0.98, -0.46);
      var latheHighlightMeshes = [];

      [-0.56, 0.56].forEach(function (lx) {
        var legBase = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.08, 0.44), ironLatheMat.clone());
        legBase.position.set(lx, 0.04, 0);
        var legCol = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.36, 0.36), ironLatheMat.clone());
        legCol.position.set(lx, 0.26, 0);
        latheGroup.add(legBase, legCol);
        latheHighlightMeshes.push(legBase, legCol);
      });
      var chipPan = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.04, 0.48), ironLatheMat.clone());
      chipPan.position.set(0, 0.45, 0);
      var bed = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.11, 0.38), ironLatheMat.clone());
      bed.position.set(0, 0.52, 0);
      latheGroup.add(chipPan, bed);
      latheHighlightMeshes.push(chipPan, bed);

      // Ground Steel Twin Ways + Leadscrew Rod
      [-0.08, 0.08].forEach(function (wz) {
        var way = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.032, 0.048), steelMachinedMat);
        way.position.set(0, 0.585, wz);
        latheGroup.add(way);
        latheHighlightMeshes.push(way);
      });
      var leadScrew = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.38, 12), steelMachinedMat);
      leadScrew.rotation.z = Math.PI / 2;
      leadScrew.position.set(0.04, 0.51, 0.21);
      latheGroup.add(leadScrew);

      // Tapered Headstock Casting &Belt Guard
      var headstock = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.34, 0.36), ironLatheMat.clone());
      headstock.position.set(-0.48, 0.74, 0);
      var pulleyHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.24, 24), ironLatheMat.clone());
      pulleyHousing.rotation.z = Math.PI / 2;
      pulleyHousing.position.set(-0.56, 0.92, -0.02);
      latheGroup.add(headstock, pulleyHousing);
      latheHighlightMeshes.push(headstock, pulleyHousing);

      // Spinning 3-Jaw Machined Steel Chuck + Brushed Brass Workpiece
      var chuckGroup = new THREE.Group();
      chuckGroup.position.set(-0.22, 0.74, 0);
      var chuckBody = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.095, 24), steelMachinedMat);
      chuckBody.rotation.z = Math.PI / 2;
      chuckGroup.add(chuckBody);
      for (var j = 0; j < 3; j++) {
        var a = (j * Math.PI * 2) / 3;
        var jaw = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.035, 0.035), darkSteelMat);
        jaw.position.set(0.052, Math.cos(a) * 0.065, Math.sin(a) * 0.065);
        chuckGroup.add(jaw);
      }
      var workPiece = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 22), brassMat);
      workPiece.rotation.z = Math.PI / 2;
      workPiece.position.x = 0.14;
      chuckGroup.add(workPiece);
      latheGroup.add(chuckGroup);

      // Carriage Apron, Compound Slide, Toolbit & Spoked Handwheels
      var carriage = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.32), ironLatheMat.clone());
      carriage.position.set(0.16, 0.63, 0.04);
      var compound = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 0.14), steelMachinedMat);
      compound.position.set(0.14, 0.71, 0.03);
      var wheel1 = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.011, 10, 24), brassMat);
      wheel1.position.set(0.16, 0.61, 0.22);
      var tailstock = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.26), ironLatheMat.clone());
      tailstock.position.set(0.56, 0.69, 0);
      var quill = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.12, 14), steelMachinedMat);
      quill.rotation.z = Math.PI / 2;
      quill.position.set(0.41, 0.74, 0);
      var wheel2 = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.011, 10, 24), steelMachinedMat);
      wheel2.rotation.y = Math.PI / 2;
      wheel2.position.set(0.69, 0.73, 0);
      latheGroup.add(carriage, compound, wheel1, tailstock, quill, wheel2);
      latheHighlightMeshes.push(carriage, tailstock);

      cphGroup.add(latheGroup);
      var latheAnchor = new THREE.Object3D();
      latheAnchor.position.set(-1.30, -0.15, -0.34);
      root.add(latheAnchor);
      registerHotspotGroup("lathe", latheAnchor, latheHighlightMeshes);

      // Correctly Scaled Precision Hand Tool Rack on Copenhagen Wall
      var toolRackGroup = new THREE.Group();
      toolRackGroup.position.set(-0.56, -0.02, -0.83);
      var toolBoard = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.022), smokedOakMat);
      toolRackGroup.add(toolBoard);
      for (var ti = 0; ti < 5; ti++) {
        var toolStem = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.006, 0.12 - (ti % 2) * 0.03, 8), steelMachinedMat);
        toolStem.position.set(-0.16 + ti * 0.08, -0.01, 0.016);
        var toolHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.04, 8), smokedOakMat);
        toolHandle.position.set(-0.16 + ti * 0.08, 0.05, 0.016);
        toolRackGroup.add(toolStem, toolHandle);
      }
      cphGroup.add(toolRackGroup);

      // Worn Oiled-Oak Workbench & Brushed Brass Samples + Copenhagen Machinist
      var benchGroup = new THREE.Group();
      benchGroup.position.set(-1.84, -0.98, 0.34);
      var benchTop = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.065, 0.56), wornOakBenchMat);
      benchTop.position.y = 0.455;
      benchGroup.add(benchTop);
      var lowerShelf = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.028, 0.44), darkSteelMat);
      lowerShelf.position.y = 0.14;
      benchGroup.add(lowerShelf);
      [[-0.51, -0.22], [0.51, -0.22], [-0.51, 0.22], [0.51, 0.22]].forEach(function (lp) {
        var bLeg = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.44, 0.046), darkSteelMat);
        bLeg.position.set(lp[0], 0.22, lp[1]);
        benchGroup.add(bLeg);
      });

      // Milled Billet Enclosures on Bench + Brushed Brass Bezel Sample inspected by Machinist
      var brassHighlightMeshes = [];
      [
        { x: -0.40, z: -0.08, r: 0.068, h: 0.19, m: steelMachinedMat },
        { x: -0.20, z: -0.10, r: 0.082, h: 0.22, m: steelMachinedMat },
        { x: 0.38, z: 0.04, r: 0.072, h: 0.16, m: steelMachinedMat }
      ].forEach(function (cy) {
        var shellPts = [
          new THREE.Vector2(0.001, 0),
          new THREE.Vector2(cy.r, 0),
          new THREE.Vector2(cy.r, cy.h),
          new THREE.Vector2(cy.r * 0.78, cy.h),
          new THREE.Vector2(cy.r * 0.78, cy.h * 0.25),
          new THREE.Vector2(0.001, cy.h * 0.25)
        ];
        var cMesh = new THREE.Mesh(new THREE.LatheGeometry(shellPts, 28), cy.m);
        cMesh.position.set(cy.x, 0.488, cy.z);
        benchGroup.add(cMesh);
      });

      var sampleBezel = new THREE.Mesh(
        new THREE.TorusGeometry(0.076, 0.018, 14, 32),
        brassMat.clone()
      );
      sampleBezel.rotation.x = Math.PI / 2;
      sampleBezel.position.set(0.06, 0.506, 0.04);
      benchGroup.add(sampleBezel);
      brassHighlightMeshes.push(sampleBezel);

      // Stacked Brushed Brass Acoustic Bezels on Lower Shelf
      for (var bi = 0; bi < 3; bi++) {
        var bezelPts = [
          new THREE.Vector2(0.15, 0),
          new THREE.Vector2(0.195, 0),
          new THREE.Vector2(0.195, 0.058),
          new THREE.Vector2(0.15, 0.058),
          new THREE.Vector2(0.15, 0)
        ];
        var bRing = new THREE.Mesh(new THREE.LatheGeometry(bezelPts, 32), brassMat.clone());
        bRing.position.set(0.02, 0.154 + bi * 0.060, 0.01);
        benchGroup.add(bRing);
        brassHighlightMeshes.push(bRing);
      }
      cphGroup.add(benchGroup);

      var brassAnchor = new THREE.Object3D();
      brassAnchor.position.set(-1.72, -0.44, 0.42);
      root.add(brassAnchor);
      registerHotspotGroup("brass", brassAnchor, brassHighlightMeshes);

      // Copenhagen Working Artisan (Machinist inspecting brass bezel with vernier calipers)
      var machinist = makeArtisan({
        seated: false,
        shirt: 0xcbd1d3,
        apron: 0x333531,
        hair: 0x453528,
        skin: 0xd9b89e
      });
      machinist.root.position.set(-2.14, -0.98, 0.02);
      machinist.root.rotation.y = 0.44;
      machinist.upperBody.rotation.x = 0.14;
      machinist.head.rotation.set(0.28, 0.08, 0);

      // Pose left arm resting brass inspection hand forward, right arm holding vernier calipers
      machinist.leftArm.shoulder.rotation.set(-0.62, 0, -0.18);
      machinist.leftArm.elbow.rotation.set(-0.92, 0, 0.12);
      machinist.rightArm.shoulder.rotation.set(-0.68, 0, 0.18);
      machinist.rightArm.elbow.rotation.set(-0.88, 0, -0.22);

      // Vernier Caliper Instrument in Machinist Right Hand
      var caliperGroup = new THREE.Group();
      var calRail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.008, 0.012), steelMachinedMat);
      var calJaw1 = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.035, 0.008), steelMachinedMat);
      calJaw1.position.set(-0.04, -0.018, 0);
      var calJaw2 = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.035, 0.008), brassMat);
      calJaw2.position.set(0.015, -0.018, 0);
      caliperGroup.add(calRail, calJaw1, calJaw2);
      caliperGroup.rotation.set(0.3, 0.2, 0.15);
      caliperGroup.position.set(-0.02, -0.01, 0.03);
      machinist.rightArm.hand.add(caliperGroup);
      cphGroup.add(machinist.root);

      // Copenhagen Workshop Stool
      var stool = new THREE.Group();
      stool.position.set(-0.52, -0.98, -0.02);
      var sSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.032, 20), smokedOakMat);
      sSeat.position.y = 0.42;
      stool.add(sSeat);
      for (var si = 0; si < 4; si++) {
        var sa = (si * Math.PI) / 2 + Math.PI / 4;
        var sLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.01, 0.42, 8), darkSteelMat);
        sLeg.position.set(Math.cos(sa) * 0.09, 0.21, Math.sin(sa) * 0.09);
        sLeg.rotation.z = Math.cos(sa) * 0.09;
        sLeg.rotation.x = -Math.sin(sa) * 0.09;
        stool.add(sLeg);
      }
      cphGroup.add(stool);
      root.add(cphGroup);

      registerHotspotGroup("lamp", leftPendantAnchor, lampMeshes);

      // ------------------------------------------------------------------
      // 4. RIGHT BAY: KYOTO Ceramic & Kiln Atelier
      // ------------------------------------------------------------------
      var kyoGroup = new THREE.Group();

      // Recessed Right Shoji Lattice Window + Soft Garden Bounce
      var shojiGroup = new THREE.Group();
      shojiGroup.position.set(2.42, -0.04, -0.32);
      shojiGroup.rotation.y = -Math.PI * 0.43;

      var gardenPane = new THREE.Mesh(
        new THREE.PlaneGeometry(0.84, 1.18),
        new THREE.MeshBasicMaterial({ map: createKyotoGardenTex() })
      );
      gardenPane.position.z = -0.018;
      shojiGroup.add(gardenPane);

      var shojiTopPaper = new THREE.Mesh(
        new THREE.PlaneGeometry(0.82, 0.44),
        new THREE.MeshBasicMaterial({ color: linearCol(0xf6ead6), transparent: true, opacity: 0.78 })
      );
      shojiTopPaper.position.set(0, 0.36, -0.008);
      shojiGroup.add(shojiTopPaper);

      for (var sx = -0.41; sx <= 0.42; sx += 0.165) {
        var sv = new THREE.Mesh(new THREE.BoxGeometry(0.009, 1.20, 0.018), smokedOakMat);
        sv.position.set(sx, 0, 0);
        shojiGroup.add(sv);
      }
      for (var sy = -0.58; sy <= 0.60; sy += 0.20) {
        var sh = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.009, 0.018), smokedOakMat);
        sh.position.set(0, sy, 0);
        shojiGroup.add(sh);
      }
      kyoGroup.add(shojiGroup);

      // Well-Used Wooden Ceramic Shelving Rack & Matte Glazed Stoneware
      var shelfRack = new THREE.Group();
      shelfRack.position.set(1.24, -0.98, -0.76);
      [-0.64, 0.64].forEach(function (rx) {
        var post = new THREE.Mesh(new THREE.BoxGeometry(0.032, 1.18, 0.25), darkSteelMat);
        post.position.set(rx, 0.59, 0);
        shelfRack.add(post);
      });
      [0.44, 0.78, 1.12].forEach(function (shY) {
        var plank = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.032, 0.28), wornOakBenchMat);
        plank.position.set(0, shY, 0);
        shelfRack.add(plank);
      });

      function makeVessel(radiusBottom, radiusMid, radiusTop, h, mat) {
        var pts = [
          new THREE.Vector2(0.001, 0),
          new THREE.Vector2(radiusBottom, 0),
          new THREE.Vector2(radiusMid, h * 0.48),
          new THREE.Vector2(radiusTop, h * 0.92),
          new THREE.Vector2(radiusTop * 0.85, h)
        ];
        return new THREE.Mesh(new THREE.LatheGeometry(pts, 24), mat);
      }

      var stonewareHighlightMeshes = [];
      [
        { x: -0.46, y: 1.135, r0: 0.06, r1: 0.11, r2: 0.09, h: 0.19, m: clayLightMat.clone() },
        { x: -0.20, y: 1.135, r0: 0.07, r1: 0.10, r2: 0.11, h: 0.14, m: clayAshMat.clone() },
        { x: 0.08, y: 1.135, r0: 0.06, r1: 0.12, r2: 0.08, h: 0.21, m: clayLightMat.clone() },
        { x: 0.40, y: 1.135, r0: 0.07, r1: 0.10, r2: 0.10, h: 0.16, m: clayDarkMat.clone() },
        { x: -0.42, y: 0.795, r0: 0.05, r1: 0.09, r2: 0.095, h: 0.12, m: clayLightMat.clone() },
        { x: -0.14, y: 0.795, r0: 0.06, r1: 0.10, r2: 0.09, h: 0.13, m: clayAshMat.clone() },
        { x: 0.16, y: 0.795, r0: 0.055, r1: 0.09, r2: 0.09, h: 0.11, m: clayLightMat.clone() },
        { x: 0.44, y: 0.795, r0: 0.06, r1: 0.085, r2: 0.075, h: 0.15, m: clayDarkMat.clone() }
      ].forEach(function (v) {
        var pot = makeVessel(v.r0, v.r1, v.r2, v.h, v.m);
        pot.position.set(v.x, v.y, 0.02);
        shelfRack.add(pot);
        stonewareHighlightMeshes.push(pot);
      });
      kyoGroup.add(shelfRack);

      // Tall Floor Stoneware Urn + Curved Organic Blossom Branch
      var floorUrn = makeVessel(0.11, 0.17, 0.08, 0.56, clayLightMat.clone());
      floorUrn.position.set(0.46, -0.98, -0.34);
      kyoGroup.add(floorUrn);
      stonewareHighlightMeshes.push(floorUrn);

      var stonewareAnchor = new THREE.Object3D();
      stonewareAnchor.position.set(1.24, -0.05, -0.68);
      root.add(stonewareAnchor);
      registerHotspotGroup("stoneware", stonewareAnchor, stonewareHighlightMeshes);

      var branchGroup = new THREE.Group();
      branchGroup.position.set(0.46, -0.45, -0.34);
      var twigCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0.06, 0.28, 0.03),
        new THREE.Vector3(0.16, 0.58, -0.02),
        new THREE.Vector3(0.28, 0.90, 0.04)
      ]);
      branchGroup.add(new THREE.Mesh(new THREE.TubeGeometry(twigCurve, 16, 0.012, 8, false), smokedOakMat));
      var sideTwig = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.09, 0.38, 0.01),
        new THREE.Vector3(-0.04, 0.62, 0.06),
        new THREE.Vector3(-0.10, 0.80, 0.03)
      ]);
      branchGroup.add(new THREE.Mesh(new THREE.TubeGeometry(sideTwig, 12, 0.008, 6, false), smokedOakMat));
      var blossomMat = new THREE.MeshStandardMaterial({ color: linearCol(0xf2e6d5), roughness: 0.82 });
      [
        [0.05, 0.30, 0.04], [0.10, 0.44, -0.02], [0.15, 0.56, 0.04], [0.21, 0.72, -0.03],
        [0.26, 0.86, 0.03], [0.29, 0.91, 0.06], [0.01, 0.54, 0.05], [-0.06, 0.68, 0.06],
        [-0.09, 0.79, 0.04], [0.19, 0.64, 0.05]
      ].forEach(function (bp, bi2) {
        var bud = new THREE.Mesh(new THREE.SphereGeometry(0.020 + (bi2 % 3) * 0.005, 10, 10), blossomMat);
        bud.position.set(bp[0], bp[1], bp[2]);
        branchGroup.add(bud);
      });
      kyoGroup.add(branchGroup);

      // Authentic Ceramic Throwing Wheel + Splash Pan + Wet Clay Vessel
      var wheelHighlightMeshes = [];
      var wheelCabinet = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.48), travertineMat.clone());
      wheelCabinet.position.set(1.48, -0.77, 0.24);
      kyoGroup.add(wheelCabinet);

      var splashPan = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.24, 0.08, 28, 1, true), clayDarkMat.clone());
      splashPan.position.set(1.48, -0.53, 0.24);
      kyoGroup.add(splashPan);
      wheelHighlightMeshes.push(wheelCabinet, splashPan);

      var throwingWheelGroup = new THREE.Group();
      throwingWheelGroup.position.set(1.48, -0.52, 0.24);
      var wheelHead = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.024, 28), steelMachinedMat.clone());
      throwingWheelGroup.add(wheelHead);
      var wetPot = makeVessel(0.072, 0.115, 0.088, 0.17, clayWetMat.clone());
      wetPot.position.y = 0.012;
      throwingWheelGroup.add(wetPot);
      wheelHighlightMeshes.push(wheelHead, wetPot);
      kyoGroup.add(throwingWheelGroup);

      // Water Bowl on Wheel Tray Corner
      var waterBowl = makeVessel(0.03, 0.055, 0.05, 0.05, clayAshMat);
      waterBowl.position.set(1.29, -0.56, 0.40);
      kyoGroup.add(waterBowl);

      var wheelAnchor = new THREE.Object3D();
      wheelAnchor.position.set(1.48, -0.45, 0.28);
      root.add(wheelAnchor);
      registerHotspotGroup("wheel", wheelAnchor, wheelHighlightMeshes);

      // Potter's Smoked Oak Stool + Seated Working Artisan Shaping Clay
      var potterStool = new THREE.Group();
      potterStool.position.set(1.96, -0.98, 0.26);
      var pSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.032, 20), smokedOakMat);
      pSeat.position.y = 0.36;
      potterStool.add(pSeat);
      for (var pi2 = 0; pi2 < 4; pi2++) {
        var pa = (pi2 * Math.PI) / 2 + Math.PI / 4;
        var pLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.012, 0.36, 8), smokedOakMat);
        pLeg.position.set(Math.cos(pa) * 0.085, 0.18, Math.sin(pa) * 0.085);
        pLeg.rotation.z = Math.cos(pa) * 0.08;
        pLeg.rotation.x = -Math.sin(pa) * 0.08;
        potterStool.add(pLeg);
      }
      kyoGroup.add(potterStool);

      var potter = makeArtisan({
        seated: true,
        shirt: 0xe3dacb,
        apron: 0x4c433a,
        hair: 0x241d18,
        hairBun: true,
        skin: 0xd6b599
      });
      potter.root.position.set(1.96, -0.98, 0.26);
      potter.root.rotation.y = -Math.PI * 0.50;
      potter.upperBody.rotation.x = 0.22;
      potter.head.rotation.set(0.32, -0.04, 0);

      // Sculpting arms reaching naturally onto wet clay walls
      potter.leftArm.shoulder.rotation.set(-0.74, 0, -0.22);
      potter.leftArm.elbow.rotation.set(-0.68, 0, 0.18);
      potter.rightArm.shoulder.rotation.set(-0.78, 0, 0.22);
      potter.rightArm.elbow.rotation.set(-0.64, 0, -0.18);
      kyoGroup.add(potter.root);

      // Extra Low Oak Side Stool near Ceramic Shelf
      var sideStool = new THREE.Group();
      sideStool.position.set(0.88, -0.98, 0.10);
      var ssTop = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.028, 18), smokedOakMat);
      ssTop.position.y = 0.34;
      sideStool.add(ssTop);
      for (var ssi = 0; ssi < 4; ssi++) {
        var ssa = (ssi * Math.PI) / 2 + Math.PI / 4;
        var ssLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.011, 0.34, 8), smokedOakMat);
        ssLeg.position.set(Math.cos(ssa) * 0.075, 0.17, Math.sin(ssa) * 0.075);
        ssLeg.rotation.z = Math.cos(ssa) * 0.08;
        ssLeg.rotation.x = -Math.sin(ssa) * 0.08;
        sideStool.add(ssLeg);
      }
      kyoGroup.add(sideStool);

      // Domed Wood-Fired Plaster Kiln with Recessed Soot Hearth & Ember Glow
      var kilnGroup = new THREE.Group();
      kilnGroup.position.set(2.26, -0.98, -0.36);
      var kilnBody = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.35, 0.42, 28), travertineMat);
      kilnBody.position.y = 0.21;
      kilnGroup.add(kilnBody);
      var kilnDome = new THREE.Mesh(new THREE.SphereGeometry(0.31, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), travertineMat);
      kilnDome.position.y = 0.42;
      kilnGroup.add(kilnDome);

      var hearthMouth = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.10, 18, 1, false, 0, Math.PI), clayDarkMat);
      hearthMouth.rotation.z = Math.PI / 2;
      hearthMouth.rotation.y = Math.PI / 2;
      hearthMouth.position.set(-0.08, 0.14, 0.24);
      kilnGroup.add(hearthMouth);

      var archRim = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 10, 20, Math.PI), clayAshMat);
      archRim.position.set(-0.06, 0.16, 0.30);
      archRim.rotation.y = -0.25;
      kilnGroup.add(archRim);

      var fireCoreMat = new THREE.MeshBasicMaterial({ color: linearCol(0xff8e36) });
      var kilnHearth = new THREE.Mesh(new THREE.SphereGeometry(0.08, 14, 12), fireCoreMat);
      kilnHearth.scale.set(1.15, 0.85, 0.75);
      kilnHearth.position.set(-0.05, 0.12, 0.24);
      kilnGroup.add(kilnHearth);

      var kilnFireLight = new THREE.PointLight(0xff7b28, 2.6, 2.9, 1.6);
      kilnFireLight.position.set(-0.10, 0.20, 0.38);
      kilnGroup.add(kilnFireLight);
      kyoGroup.add(kilnGroup);

      root.add(kyoGroup);

      root.traverse(function (o) {
        if (o.isMesh && !o.userData.isAO && o !== labelPlane && o !== cphBackdrop && o !== gardenPane && o !== shojiTopPaper && o !== floor) {
          o.castShadow = true;
          o.receiveShadow = true;
        }
      });
      scene.add(root);

      // ------------------------------------------------------------------
      // 5. Hotspot Projection, 3D Mesh Raycasting, Highlight & Detail Panel
      // ------------------------------------------------------------------
      var rotateBtn = document.getElementById("rotateStudioBtn");
      var panelEl = document.getElementById("atelierDetailPanel");
      var panelCity = document.getElementById("detailPanelCity");
      var panelTitle = document.getElementById("detailPanelTitle");
      var panelMat = document.getElementById("detailPanelMaterial");
      var panelRole = document.getElementById("detailPanelRole");
      var panelCraft = document.getElementById("detailPanelCraft");
      var panelCloseBtn = document.getElementById("detailPanelClose");
      var hotspotButtons = Array.prototype.slice.call(document.querySelectorAll(".diorama-hotspot[data-hotspot]"));
      var hotspotProjVec = new THREE.Vector3();
      var raycaster = new THREE.Raycaster();
      var pointerNDC = new THREE.Vector2();

      var interactiveMeshes = [];
      Object.keys(hotspotRegistry).forEach(function (k) {
        hotspotRegistry[k].meshes.forEach(function (m) {
          if (m.material && !m.userData.baseEmissive) {
            m.userData.baseEmissive = m.material.emissive ? m.material.emissive.clone() : new THREE.Color(0x000000);
            m.userData.baseEmissiveIntensity = m.material.emissiveIntensity || 1;
          }
          interactiveMeshes.push(m);
        });
      });

      var activeKey = null;
      var lastTriggerEl = null;

      function applyMeshHighlight(selectedKey) {
        Object.keys(hotspotRegistry).forEach(function (k) {
          var isSel = k === selectedKey;
          hotspotRegistry[k].meshes.forEach(function (m) {
            if (!m.material || !m.material.emissive) return;
            if (isSel) {
              m.material.emissive.copy(linearCol(0xc5a46d));
              m.material.emissiveIntensity = k === "lamp" ? 0.92 : 0.22;
            } else {
              m.material.emissive.copy(m.userData.baseEmissive || new THREE.Color(0x000000));
              m.material.emissiveIntensity = m.userData.baseEmissiveIntensity || 1;
            }
          });
        });
      }

      function closeDetailPanel(restoreFocus) {
        activeKey = null;
        applyMeshHighlight(null);
        hotspotButtons.forEach(function (btn) {
          btn.classList.remove("is-selected");
          btn.setAttribute("aria-pressed", "false");
        });
        if (panelEl) panelEl.setAttribute("hidden", "");
        if (restoreFocus && lastTriggerEl && typeof lastTriggerEl.focus === "function") {
          lastTriggerEl.focus();
        }
      }

      function selectHotspot(keyName, triggerEl) {
        var info = HOTSPOT_DATA[keyName];
        if (!info || !panelEl) return;
        if (activeKey === keyName && !panelEl.hasAttribute("hidden")) {
          closeDetailPanel(false);
          return;
        }
        activeKey = keyName;
        lastTriggerEl = triggerEl || hotspotButtons.find(function (b) { return b.getAttribute("data-hotspot") === keyName; }) || null;
        applyMeshHighlight(keyName);
        hotspotButtons.forEach(function (btn) {
          var hit = btn.getAttribute("data-hotspot") === keyName;
          btn.classList.toggle("is-selected", hit);
          btn.setAttribute("aria-pressed", String(hit));
        });
        if (panelCity) panelCity.textContent = info.city;
        if (panelTitle) panelTitle.textContent = info.title;
        if (panelMat) panelMat.textContent = info.material;
        if (panelRole) panelRole.textContent = info.role;
        if (panelCraft) panelCraft.textContent = info.craft;
        panelEl.removeAttribute("hidden");
        if (Halden.playClick) Halden.playClick();
      }

      hotspotButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", "false");
        btn.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          selectHotspot(btn.getAttribute("data-hotspot"), btn);
        });
      });

      if (panelCloseBtn) {
        panelCloseBtn.addEventListener("click", function () {
          closeDetailPanel(true);
        });
      }

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && panelEl && !panelEl.hasAttribute("hidden")) {
          closeDetailPanel(true);
        }
      });

      // ------------------------------------------------------------------
      // 6. Camera / Orbit State & Touch-Friendly Drag vs Tap Discrimination
      // ------------------------------------------------------------------
      var st = {
        drag: false,
        autoRotate: false,
        px: 0,
        py: 0,
        downX: 0,
        downY: 0,
        movedPx: 0,
        yawT: -0.05,
        pitchT: 0.04,
        yaw: -0.05,
        pitch: 0.04,
        hoverX: 0,
        hoverY: 0
      };

      if (rotateBtn) {
        rotateBtn.addEventListener("click", function () {
          st.autoRotate = !st.autoRotate;
          rotateBtn.classList.toggle("is-rotating", st.autoRotate);
          rotateBtn.setAttribute("aria-pressed", String(st.autoRotate));
          if (!st.autoRotate) {
            st.yawT = -0.05;
            st.pitchT = 0.04;
          }
          if (Halden.playClick) Halden.playClick();
        });
      }

      stage.addEventListener("pointerdown", function (e) {
        if (e.target.closest(".diorama-hotspot")) return;
        st.drag = true;
        st.downX = st.px = e.clientX;
        st.downY = st.py = e.clientY;
        st.movedPx = 0;
        stage.setPointerCapture(e.pointerId);
      });
      stage.addEventListener("pointermove", function (e) {
        var r = stage.getBoundingClientRect();
        if (e.pointerType !== "touch") {
          st.hoverX = ((e.clientX - r.left) / r.width - 0.5) * 0.12;
          st.hoverY = ((e.clientY - r.top) / r.height - 0.5) * 0.05;
        }
        if (!st.drag) return;
        var dx = e.clientX - st.px;
        var dy = e.clientY - st.py;
        st.movedPx = Math.max(st.movedPx, Math.hypot(e.clientX - st.downX, e.clientY - st.downY));
        if (st.movedPx > 6 && st.autoRotate) {
          st.autoRotate = false;
          if (rotateBtn) {
            rotateBtn.classList.remove("is-rotating");
            rotateBtn.setAttribute("aria-pressed", "false");
          }
        }
        st.yawT += dx * 0.008;
        st.pitchT = Math.max(-0.18, Math.min(0.32, st.pitchT + dy * 0.0045));
        st.px = e.clientX;
        st.py = e.clientY;
      });
      function finishStagePointer(e) {
        if (!st.drag) return;
        var wasTap = st.movedPx < 6;
        st.drag = false;
        if (wasTap && e && e.clientX !== undefined) {
          var rect = canvas.getBoundingClientRect();
          pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointerNDC, camera);
          var hits = raycaster.intersectObjects(interactiveMeshes, false);
          if (hits.length && hits[0].object.userData.hotspotKey) {
            selectHotspot(hits[0].object.userData.hotspotKey, null);
          }
        }
      }
      stage.addEventListener("pointerup", finishStagePointer);
      stage.addEventListener("pointercancel", function () { st.drag = false; });
      stage.addEventListener("pointerleave", function () { st.hoverX = 0; st.hoverY = 0; st.drag = false; });

      function resize() {
        var w = stage.clientWidth, h = stage.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = Math.max(8.8, 13.35 / Math.max(0.75, camera.aspect));
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);
      }
      resize();
      if ("ResizeObserver" in window) new ResizeObserver(resize).observe(stage);
      else window.addEventListener("resize", resize);

      var visible = true;
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(stage);
      }

      var clock = new THREE.Clock();
      (function tick() {
        requestAnimationFrame(tick);
        if (!visible || document.hidden) return;
        var t = clock.getElapsedTime();

        if (st.autoRotate && !st.drag) {
          st.yawT += 0.0055;
        }
        st.yaw += (st.yawT + (st.autoRotate ? 0 : st.hoverX) - st.yaw) * 0.065;
        st.pitch += (st.pitchT + (st.autoRotate ? 0 : st.hoverY) - st.pitch) * 0.065;
        root.rotation.y = st.yaw;
        root.rotation.x = st.pitch;

        // Live Atelier Machines & Living Kiln
        chuckGroup.rotation.x += 0.045;
        throwingWheelGroup.rotation.y += 0.015;
        branchGroup.rotation.z = Math.sin(t * 0.85) * 0.022;
        kilnFireLight.intensity = 2.0 + Math.sin(t * 6.5) * 0.25 + Math.cos(t * 11.3) * 0.14;
        fireCoreMat.color.copy(linearCol(0xff8e36)).multiplyScalar(0.92 + Math.sin(t * 6.5) * 0.12);

        // Machinist gentle breathing + caliper inspection over brass bezel
        machinist.upperBody.rotation.x = 0.14 + Math.sin(t * 1.4) * 0.018;
        machinist.head.rotation.x = 0.28 + Math.sin(t * 0.9) * 0.032;
        machinist.leftArm.elbow.rotation.z = 0.12 + Math.sin(t * 1.2) * 0.06;
        machinist.rightArm.shoulder.rotation.x = -0.68 + Math.sin(t * 1.5) * 0.04;
        sampleBezel.rotation.z = Math.sin(t * 1.2) * 0.22;

        // Kyoto potter slow breathing & rhythmic clay vessel shaping hands
        potter.upperBody.rotation.x = 0.22 + Math.sin(t * 1.15) * 0.022;
        potter.head.rotation.x = 0.32 + Math.sin(t * 0.75) * 0.028;
        potter.leftArm.elbow.rotation.x = -0.68 + Math.sin(t * 1.1) * 0.045;
        potter.rightArm.elbow.rotation.x = -0.64 + Math.sin(t * 1.1 + 0.6) * 0.045;

        renderer.render(scene, camera);

        // Project 3D object anchors to HTML hotspot pins
        root.updateMatrixWorld();
        hotspotButtons.forEach(function (btn) {
          var reg = hotspotRegistry[btn.getAttribute("data-hotspot")];
          if (!reg || !reg.anchor) return;
          reg.anchor.getWorldPosition(hotspotProjVec).project(camera);
          btn.style.left = ((hotspotProjVec.x * 0.5 + 0.5) * 100).toFixed(2) + "%";
          btn.style.top = ((-hotspotProjVec.y * 0.5 + 0.5) * 100).toFixed(2) + "%";
        });
      })();
    }
    Halden.initPage3D = function () { initAboutHero(); };
  }

  function initAboutInteractions() {
    var processSteps = document.querySelectorAll(".process-step");
    var processImg = document.getElementById("processStageImg");
    var processCaption = document.getElementById("processCaption");
    var processMetric = document.getElementById("processMetric");
    var processStageTag = document.getElementById("processStageNum");
    processSteps.forEach(function (step, idx) {
      var preloadSrc = step.getAttribute("data-img");
      if (preloadSrc) {
        var pre = new Image();
        pre.src = preloadSrc;
      }
      step.addEventListener("click", function () {
        processSteps.forEach(function (s) { s.classList.remove("is-active"); });
        step.classList.add("is-active");
        if (processCaption) processCaption.textContent = step.getAttribute("data-caption");
        if (processMetric) processMetric.textContent = step.getAttribute("data-metric");
        if (processStageTag) processStageTag.textContent = "STAGE 0" + (idx + 1);
        var nextImg = step.getAttribute("data-img");
        var nextAlt = step.getAttribute("data-alt");
        if (processImg && nextImg) {
          processImg.classList.add("is-swapping");
          setTimeout(function () {
            processImg.src = nextImg;
            if (nextAlt) processImg.alt = nextAlt;
            processImg.classList.remove("is-swapping");
          }, 120);
        }
        if (Halden.playClick) Halden.playClick();
      });
    });

    var bookingForm = document.getElementById("listeningBookingForm");
    if (bookingForm) {
      bookingForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var cityEl = document.getElementById("bookingCity");
        var city = cityEl ? cityEl.value : "Copenhagen";
        bookingForm.reset();
        Halden.notify("Listening session requested for " + city + " Studio");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    Halden.runPreloader(function () { Halden.playHeroReveal(); });
    try { if (Halden.initPage3D) Halden.initPage3D(); } catch (e) { console.error(e); }
    try { Halden.initStore(); } catch (e) { console.error(e); }
    try { Halden.initSharedMotionAndShell(); } catch (e) { console.error(e); }
    initAboutInteractions();
  });
})(window.Halden);
