/* HALDEN STUDIO — CONTACT Page Bundle (Standalone) */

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
    if (typeof gsap === "undefined") return;
    var header = document.getElementById("siteHeader");
    if (header) gsap.fromTo(header, { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", clearProps: "transform" });
    var lines = document.querySelectorAll(".hero-line");
    if (lines.length) gsap.fromTo(lines, { yPercent: 115 }, { yPercent: 0, duration: 1.05, stagger: 0.11, ease: "power3.out", clearProps: "transform" });
    var heroMeta = document.querySelectorAll(".hero__meta-row, .hero__lead, .hero-finish, .hero__cta-row, .page-hero__copy > :not(h1)");
    if (heroMeta.length) gsap.fromTo(heroMeta, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, delay: 0.16, ease: "power2.out", clearProps: "transform,opacity" });
  };

  Halden.initSharedMotionAndShell = function () {
    initCursor();
    if (typeof Lenis !== "undefined") {
      Halden.lenis = new Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
    }
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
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
    setTimeout(finish, 3800);
  };
})(window.Halden);

(function (Halden) {
  "use strict";
  if (typeof THREE !== "undefined") {
    
  function getStudioEnv(renderer, isDark) {
    window._haldenEnvCache = window._haldenEnvCache || {};
    var key = isDark ? "dark" : "light";
    if (window._haldenEnvCache[key]) return window._haldenEnvCache[key];
    var pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    var envScene = new THREE.Scene();
    envScene.background = new THREE.Color(isDark ? 0x181513 : 0xece5d9);
    var topBox = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshBasicMaterial({ color: 0xfff6ea, side: THREE.DoubleSide }));
    topBox.position.set(0, 8, 1); topBox.rotation.x = Math.PI / 2; envScene.add(topBox);
    var rightStrip = new THREE.Mesh(new THREE.PlaneGeometry(6, 12), new THREE.MeshBasicMaterial({ color: 0xfff0dd, side: THREE.DoubleSide }));
    rightStrip.position.set(8, 2, 4); rightStrip.lookAt(0, 0, 0); envScene.add(rightStrip);
    var leftStrip = new THREE.Mesh(new THREE.PlaneGeometry(5, 10), new THREE.MeshBasicMaterial({ color: isDark ? 0x454a52 : 0xd6e0ec, side: THREE.DoubleSide }));
    leftStrip.position.set(-8, 1.5, 3); leftStrip.lookAt(0, 0, 0); envScene.add(leftStrip);
    var backRim = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshBasicMaterial({ color: 0xd97d56, side: THREE.DoubleSide }));
    backRim.position.set(-2, 3, -8); backRim.lookAt(0, 0, 0); envScene.add(backRim);
    var rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    window._haldenEnvCache[key] = rt.texture;
    return rt.texture;
  }

  function createBrushedMetalTex() {
    var c = document.createElement("canvas"); c.width = 256; c.height = 256;
    var ctx = c.getContext("2d"); ctx.fillStyle = "#888"; ctx.fillRect(0, 0, 256, 256);
    for (var y = 0; y < 256; y++) {
      var v = 116 + Math.floor(Math.random() * 34);
      ctx.fillStyle = "rgb(" + v + "," + v + "," + v + ")"; ctx.fillRect(0, y, 256, 1);
    }
    var tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(3, 3);
    return tex;
  }

  function createWovenFabricTex() {
    var c = document.createElement("canvas"); c.width = 128; c.height = 128;
    var ctx = c.getContext("2d"); ctx.fillStyle = "#7a7a7a"; ctx.fillRect(0, 0, 128, 128);
    for (var y = 0; y < 128; y += 4) {
      for (var x = 0; x < 128; x += 4) {
        var tone = ((x + y) / 4) % 2 === 0 ? 185 : 95;
        ctx.fillStyle = "rgb(" + tone + "," + tone + "," + tone + ")"; ctx.fillRect(x, y, 3, 3);
      }
    }
    var tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(14, 14);
    return tex;
  }

  function createTravertineTex() {
    var c = document.createElement("canvas"); c.width = 256; c.height = 256;
    var ctx = c.getContext("2d"); ctx.fillStyle = "#ddd3c3"; ctx.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 420; i++) {
      ctx.fillStyle = Math.random() > 0.4 ? "rgba(165,150,130,0.22)" : "rgba(255,250,242,0.25)";
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 10 + Math.random() * 44, 1 + Math.random() * 3);
    }
    var tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(2, 2);
    return tex;
  }

  function createShadowTexture() {
    var canvas = document.createElement("canvas"); canvas.width = 256; canvas.height = 256;
    var ctx = canvas.getContext("2d");
    var grad = ctx.createRadialGradient(128, 128, 14, 128, 128, 124);
    grad.addColorStop(0, "rgba(18, 16, 14, 0.38)"); grad.addColorStop(0.55, "rgba(18, 16, 14, 0.14)"); grad.addColorStop(1, "rgba(18, 16, 14, 0)");
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(canvas);
  }

  function createRenderer(canvas, isDark) {
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.15 : 1.06;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    return renderer;
  }

  function setupLights(scene, isDark) {
    scene.add(new THREE.HemisphereLight(0xfff8ee, isDark ? 0x1c1815 : 0xc7bba9, isDark ? 0.6 : 0.85));
    var key = new THREE.DirectionalLight(0xfff5e8, isDark ? 2.1 : 1.75);
    key.position.set(4.5, 6.2, 5.2); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); scene.add(key);
    var rim = new THREE.DirectionalLight(0xd97a54, isDark ? 1.35 : 0.85);
    rim.position.set(-3.5, 4.0, -4.5); scene.add(rim);
  }

  function bindPointerOrbit(stage, state) {
    stage.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button, input, select")) return;
      state.isDragging = true; state.prevX = e.clientX; state.prevY = e.clientY;
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", function (e) {
      if (!state.isDragging) return;
      var dx = e.clientX - state.prevX; var dy = e.clientY - state.prevY;
      state.prevX = e.clientX; state.prevY = e.clientY;
      state.targetRotY += dx * 0.0085;
      state.targetRotX = Math.max(-0.55, Math.min(0.65, state.targetRotX + dy * 0.0065));
    });
    function stop() { state.isDragging = false; }
    stage.addEventListener("pointerup", stop); stage.addEventListener("pointercancel", stop);
  }

  function createWalnutWoodTex() {
    var c = document.createElement("canvas"); c.width = 256; c.height = 256;
    var ctx = c.getContext("2d");
    ctx.fillStyle = "#5c3b27"; ctx.fillRect(0, 0, 256, 256);
    for (var y = 0; y < 256; y += 2) {
      var shade = 74 + Math.sin(y * 0.14) * 14 + Math.random() * 14;
      ctx.fillStyle = "rgba(" + Math.round(shade * 1.05) + "," + Math.round(shade * 0.68) + "," + Math.round(shade * 0.44) + ",0.55)";
      ctx.fillRect(0, y, 256, 2);
    }
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 1);
    return tex;
  }

  function createBookCoverTex(bgHex, stripeHex, title) {
    var c = document.createElement("canvas"); c.width = 256; c.height = 256;
    var g = c.getContext("2d");
    g.fillStyle = bgHex; g.fillRect(0, 0, 256, 256);
    g.fillStyle = "rgba(255,255,255,0.06)";
    for (var y = 0; y < 256; y += 3) g.fillRect(0, y, 256, 1);
    g.strokeStyle = stripeHex; g.lineWidth = 4; g.strokeRect(18, 18, 220, 220);
    g.fillStyle = stripeHex; g.font = "600 22px Georgia, serif"; g.textAlign = "center";
    g.fillText(title, 128, 118);
    g.font = "500 11px monospace"; g.fillText("COPENHAGEN · KYOTO", 128, 152);
    var t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  }

  function createFmDialTex() {
    var c = document.createElement("canvas"); c.width = 256; c.height = 64;
    var g = c.getContext("2d");
    g.fillStyle = "#191512"; g.fillRect(0, 0, 256, 64);
    g.strokeStyle = "#f2b86d"; g.lineWidth = 2;
    for (var x = 18; x < 240; x += 12) {
      g.beginPath(); g.moveTo(x, x % 36 === 0 ? 14 : 22); g.lineTo(x, 42); g.stroke();
    }
    g.fillStyle = "#e86335"; g.fillRect(142, 8, 4, 48);
    var t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  }

  function createLampBeamTex() {
    var c = document.createElement("canvas"); c.width = 128; c.height = 256;
    var g = c.getContext("2d");
    var img = g.createImageData(128, 256);
    for (var py = 0; py < 256; py++) {
      var vn = Math.min(1, py / (256 * 0.78));
      var a = py >= 256 * 0.78 ? 0 : Math.round(Math.pow(1 - vn, 3.0) * 195);
      for (var px = 0; px < 128; px++) {
        var idx = (py * 128 + px) * 4;
        img.data[idx] = 255; img.data[idx + 1] = 205; img.data[idx + 2] = 115; img.data[idx + 3] = a;
      }
    }
    g.putImageData(img, 0, 0);
    var t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  }

  function initContactHero() {
    var canvas = document.getElementById("contactHeroCanvas");
    if (!canvas) return;
    var stage = canvas.parentElement;
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    var renderer = createRenderer(canvas, isDark);
    renderer.toneMappingExposure = isDark ? 0.94 : 0.88;
    var scene = new THREE.Scene();
    scene.environment = getStudioEnv(renderer, isDark);
    var camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0.32, 1.52, 5.10);
    camera.lookAt(0, 0.02, 0);

    var hemi = new THREE.HemisphereLight(0xfff6ea, isDark ? 0x181411 : 0x8f8170, isDark ? 0.28 : 0.62);
    scene.add(hemi);
    var key = new THREE.DirectionalLight(0xfff1dc, isDark ? 1.15 : 1.38);
    key.position.set(4.4, 6.2, 5.2); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); scene.add(key);
    var rim = new THREE.DirectionalLight(0xe59258, isDark ? 1.25 : 0.65);
    rim.position.set(-3.8, 4.0, -4.4); scene.add(rim);

    var travTex = createTravertineTex();
    var brushedTex = createBrushedMetalTex();
    var fabricTex = createWovenFabricTex();
    var walnutTex = createWalnutWoodTex();
    var bookBlueTex = createBookCoverTex("#253b52", "#d8b46d", "ACOUSTICS");
    var bookTerraTex = createBookCoverTex("#983e22", "#efe4d2", "KYOTO");
    var fmDialTex = createFmDialTex();

    function lCol(hex) { return new THREE.Color(hex).convertSRGBToLinear(); }

    var travMat = new THREE.MeshStandardMaterial({ color: lCol(0xc7b9a4), map: travTex, bumpMap: travTex, bumpScale: 0.022, roughness: 0.84, metalness: 0.02, envMapIntensity: 0.4 });
    var walnutMat = new THREE.MeshStandardMaterial({ color: lCol(0x523420), map: walnutTex, bumpMap: walnutTex, bumpScale: 0.018, roughness: 0.52, metalness: 0.05, envMapIntensity: 0.55 });
    var walnutDarkMat = new THREE.MeshStandardMaterial({ color: lCol(0x3a2416), map: walnutTex, roughness: 0.58, metalness: 0.05, envMapIntensity: 0.45 });
    var forestGreenMat = new THREE.MeshStandardMaterial({ color: lCol(0x214435), bumpMap: brushedTex, bumpScale: 0.008, roughness: 0.36, metalness: 0.42, envMapIntensity: 0.85 });
    var billetAlumMat = new THREE.MeshStandardMaterial({ color: lCol(0xbec2c4), bumpMap: brushedTex, bumpScale: 0.008, roughness: 0.28, metalness: 0.88, envMapIntensity: 1.0 });
    var oatWoolMat = new THREE.MeshStandardMaterial({ color: lCol(0xcbb99c), map: fabricTex, bumpMap: fabricTex, bumpScale: 0.025, roughness: 0.90, metalness: 0.02, envMapIntensity: 0.35 });
    var terracottaShadeMat = new THREE.MeshStandardMaterial({ color: lCol(0xb54422), roughness: 0.38, metalness: 0.16, envMapIntensity: 0.75, side: THREE.DoubleSide });
    var brassMat = new THREE.MeshStandardMaterial({ color: lCol(0xd1a95e), bumpMap: brushedTex, bumpScale: 0.004, roughness: 0.20, metalness: 0.94, envMapIntensity: 1.45 });
    var chromeMat = new THREE.MeshStandardMaterial({ color: lCol(0xdce0e3), roughness: 0.14, metalness: 0.96, envMapIntensity: 1.3 });
    var potBodyMat = new THREE.MeshStandardMaterial({ color: lCol(0xba5332), roughness: 0.68, metalness: 0.04, envMapIntensity: 0.45 });
    var potGlazeMat = new THREE.MeshStandardMaterial({ color: lCol(0xcbc0ae), roughness: 0.55, metalness: 0.05, envMapIntensity: 0.55 });
    var soilMat = new THREE.MeshStandardMaterial({ color: lCol(0x2d231b), roughness: 0.95 });
    var leafDarkMat = new THREE.MeshStandardMaterial({ color: lCol(0x2b5933), roughness: 0.62, metalness: 0.02, side: THREE.DoubleSide });
    var leafBrightMat = new THREE.MeshStandardMaterial({ color: lCol(0x477d49), roughness: 0.58, metalness: 0.02, side: THREE.DoubleSide });
    var book1Mat = new THREE.MeshStandardMaterial({ map: bookBlueTex, roughness: 0.78 });
    var book2Mat = new THREE.MeshStandardMaterial({ map: bookTerraTex, roughness: 0.78 });
    var book3Mat = new THREE.MeshStandardMaterial({ color: lCol(0x455b46), roughness: 0.80 });
    var paperMat = new THREE.MeshStandardMaterial({ color: lCol(0xe8dfd0), roughness: 0.90 });
    var ribbonMat = new THREE.MeshStandardMaterial({ color: lCol(0x9b2d22), roughness: 0.85 });
    var lampBulbMat = new THREE.MeshStandardMaterial({ color: 0xfff0cc, emissive: 0xffb347, emissiveIntensity: isDark ? 3.2 : 1.0, roughness: 0.2 });
    var radioDialMat = new THREE.MeshStandardMaterial({ map: fmDialTex, emissive: 0xe68838, emissiveMap: fmDialTex, emissiveIntensity: isDark ? 1.65 : 0.75, roughness: 0.28 });

    var root = new THREE.Group();
    root.position.y = -0.10;

    // 1. Smoked Walnut & Honed Travertine Credenza Table (Real Architectural Furniture)
    var sideboardGroup = new THREE.Group();
    var topSlab = new THREE.Mesh(new THREE.BoxGeometry(3.04, 0.09, 1.28), travMat);
    topSlab.position.y = -0.18;
    sideboardGroup.add(topSlab);

    var cabinetBody = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.58, 1.14), walnutDarkMat);
    cabinetBody.position.y = -0.515;
    sideboardGroup.add(cabinetBody);

    var brassTrim = new THREE.Mesh(new THREE.BoxGeometry(2.90, 0.022, 1.16), brassMat);
    brassTrim.position.y = -0.232;
    sideboardGroup.add(brassTrim);

    // Fluted Walnut Cabinet Doors + Carved Handles
    for (var si = -12; si <= 12; si++) {
      var slat = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.50, 0.032), walnutMat);
      slat.position.set(si * 0.11, -0.52, 0.575);
      sideboardGroup.add(slat);
    }
    [-0.14, 0.14].forEach(function (px) {
      var pull = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.18, 12), brassMat);
      pull.position.set(px, -0.45, 0.598);
      sideboardGroup.add(pull);
    });

    // Splayed Tapered Mid-Century Legs + Brass Sabot Feet
    [[-1.24, -0.42], [1.24, -0.42], [-1.24, 0.42], [1.24, 0.42]].forEach(function (lp) {
      var leg = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.026, 0.36, 16), walnutMat);
      leg.position.set(lp[0], -0.96, lp[1]);
      sideboardGroup.add(leg);
      var sabot = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.024, 0.09, 16), brassMat);
      sabot.position.set(lp[0], -1.10, lp[1]);
      sideboardGroup.add(sabot);
    });
    root.add(sideboardGroup);

    // 2. Realistic Spun Terracotta & Brass Table Lamp (With Glowing Bulb & Feathered Downward Beam in Dark Mode)
    var lampGroup = new THREE.Group();
    lampGroup.position.set(-0.92, -0.135, -0.06);

    var lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.25, 0.055, 40), forestGreenMat);
    lampBase.position.y = 0.028;
    lampGroup.add(lampBase);
    var baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.035, 32), brassMat);
    baseRing.position.y = 0.072;
    lampGroup.add(baseRing);
    var lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.62, 20), brassMat);
    lampStem.position.y = 0.39;
    lampGroup.add(lampStem);

    // Properly Wound Outer + Inner Spun Shade Profile (Bottom -> Top -> Lip)
    var shadePts = [
      new THREE.Vector2(0.41, 0.0),
      new THREE.Vector2(0.36, 0.14),
      new THREE.Vector2(0.24, 0.27),
      new THREE.Vector2(0.07, 0.33),
      new THREE.Vector2(0.055, 0.33)
    ];
    var lampShade = new THREE.Mesh(new THREE.LatheGeometry(shadePts, 48), terracottaShadeMat);
    lampShade.position.y = 0.58;
    lampGroup.add(lampShade);

    var innerLiner = new THREE.Mesh(
      new THREE.LatheGeometry([
        new THREE.Vector2(0.395, 0.004),
        new THREE.Vector2(0.345, 0.135),
        new THREE.Vector2(0.225, 0.258),
        new THREE.Vector2(0.068, 0.315)
      ], 40),
      new THREE.MeshStandardMaterial({ color: lCol(0xf6ebd6), emissive: 0xffb35c, emissiveIntensity: isDark ? 0.85 : 0.15, roughness: 0.45, side: THREE.DoubleSide })
    );
    innerLiner.position.y = 0.58;
    lampGroup.add(innerLiner);

    var rimBead = new THREE.Mesh(new THREE.TorusGeometry(0.408, 0.012, 12, 48), brassMat);
    rimBead.rotation.x = Math.PI / 2;
    rimBead.position.y = 0.582;
    lampGroup.add(rimBead);

    var finial = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.044, 0.065, 24), brassMat);
    finial.position.y = 0.935;
    lampGroup.add(finial);

    var bulb = new THREE.Mesh(new THREE.SphereGeometry(0.095, 24, 20), lampBulbMat);
    bulb.position.y = 0.69;
    lampGroup.add(bulb);

    var pullChain = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.20, 8), brassMat);
    pullChain.position.set(0.11, 0.56, 0.06);
    lampGroup.add(pullChain);
    var pullBead = new THREE.Mesh(new THREE.SphereGeometry(0.017, 12, 12), brassMat);
    pullBead.position.set(0.11, 0.455, 0.06);
    lampGroup.add(pullBead);

    // Feathered Golden Downward Beam Cone + Real SpotLight in Dark Mode
    var beamMat = new THREE.MeshBasicMaterial({
      map: createLampBeamTex(),
      color: 0xffc66e,
      transparent: true,
      opacity: isDark ? 0.58 : 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    var beamCone = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.84, 0.72, 36, 1, true), beamMat);
    beamCone.position.y = 0.24;
    beamCone.visible = isDark;
    lampGroup.add(beamCone);

    var lampPoolLight = new THREE.SpotLight(0xffb85c, isDark ? 5.2 : 0.6, 3.0, Math.PI * 0.36, 0.75, 1.4);
    lampPoolLight.position.set(0, 0.74, 0.02);
    lampPoolLight.target.position.set(0, 0.0, 0.04);
    lampGroup.add(lampPoolLight, lampPoolLight.target);
    root.add(lampGroup);

    // 3. Realistic Stacked Hardcover Design Books (Navy, Terracotta & Olive)
    var booksGroup = new THREE.Group();
    booksGroup.position.set(-0.34, -0.135, 0.30);
    booksGroup.rotation.y = 0.14;

    function addHardcoverBook(w, h, d, coverMat, yOffset, yaw) {
      var bg = new THREE.Group();
      bg.position.set(0, yOffset, 0);
      bg.rotation.y = yaw;
      var coverBottom = new THREE.Mesh(new THREE.BoxGeometry(w, 0.007, d), coverMat);
      coverBottom.position.y = 0.0035; bg.add(coverBottom);
      var pages = new THREE.Mesh(new THREE.BoxGeometry(w - 0.022, h - 0.014, d - 0.020), paperMat);
      pages.position.set(0.008, h * 0.5, 0); bg.add(pages);
      var coverTop = new THREE.Mesh(new THREE.BoxGeometry(w, 0.008, d), coverMat);
      coverTop.position.y = h - 0.004; bg.add(coverTop);
      var spine = new THREE.Mesh(new THREE.CylinderGeometry(h * 0.52, h * 0.52, d, 16, 1, false, Math.PI * 0.5, Math.PI), coverMat);
      spine.rotation.x = Math.PI / 2; spine.position.set(-w * 0.5, h * 0.5, 0); bg.add(spine);
      return bg;
    }
    booksGroup.add(addHardcoverBook(0.50, 0.056, 0.36, book3Mat, 0.0, 0.0));
    booksGroup.add(addHardcoverBook(0.45, 0.048, 0.32, book2Mat, 0.056, -0.12));
    booksGroup.add(addHardcoverBook(0.41, 0.042, 0.29, book1Mat, 0.104, 0.08));
    var bookmark = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.003, 0.12), ribbonMat);
    bookmark.position.set(0.08, 0.125, 0.16);
    bookmark.rotation.y = 0.22;
    booksGroup.add(bookmark);
    root.add(booksGroup);

    // 4. Realistic Halden M-01 / FM Tabletop Acoustic Radio-Speaker (Colorful & Architectural)
    var speakerGroup = new THREE.Group();
    speakerGroup.position.set(0.30, -0.135, -0.02);
    speakerGroup.rotation.y = -0.10;

    // Travertine plinth + 4 turned brass feet
    var spPlinth = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.055, 0.54), travMat);
    spPlinth.position.y = 0.055;
    speakerGroup.add(spPlinth);
    [[-0.36, -0.20], [0.36, -0.20], [-0.36, 0.20], [0.36, 0.20]].forEach(function (fp) {
      var foot = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.018, 0.03, 16), brassMat);
      foot.position.set(fp[0], 0.015, fp[1]);
      speakerGroup.add(foot);
    });

    // Beveled Forest Green Aluminum Housing + Walnut Side Cheeks
    var spCab = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.52, 0.46), forestGreenMat);
    spCab.position.y = 0.34;
    speakerGroup.add(spCab);
    [-0.415, 0.415].forEach(function (sx) {
      var cheek = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.50, 0.44), walnutMat);
      cheek.position.set(sx, 0.34, 0);
      speakerGroup.add(cheek);
    });

    // Oat-Cream Woven Wool Speaker Grille + Turned Brass Ring + Center Brass Dome
    var wooferMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.035, 44), oatWoolMat);
    wooferMesh.rotation.x = Math.PI / 2;
    wooferMesh.position.set(-0.15, 0.34, 0.228);
    speakerGroup.add(wooferMesh);
    var wooferRing = new THREE.Mesh(new THREE.TorusGeometry(0.204, 0.016, 14, 48), brassMat);
    wooferRing.position.set(-0.15, 0.34, 0.242);
    speakerGroup.add(wooferRing);
    var dustCap = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.056, 0.042, 32), brassMat);
    dustCap.rotation.x = Math.PI / 2;
    dustCap.position.set(-0.15, 0.34, 0.238);
    speakerGroup.add(dustCap);

    // Backlit Warm Amber FM Tuning Dial + Dual Machined Brass Dials + Top Plunger
    var dialFrame = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.092, 0.024), billetAlumMat);
    dialFrame.position.set(0.21, 0.45, 0.228);
    speakerGroup.add(dialFrame);
    var dialWindow = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.056), radioDialMat);
    dialWindow.position.set(0.21, 0.45, 0.242);
    speakerGroup.add(dialWindow);

    var volKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.055, 36), brassMat);
    volKnob.rotation.x = Math.PI / 2;
    volKnob.position.set(0.21, 0.25, 0.255);
    speakerGroup.add(volKnob);
    var topControlKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.05, 32), brassMat);
    topControlKnob.position.set(0.26, 0.625, 0.0);
    speakerGroup.add(topControlKnob);

    // Chrome Telescopic FM Antenna angled behind Speaker
    var antennaBase = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.05, 16), chromeMat);
    antennaBase.position.set(-0.32, 0.61, -0.15);
    speakerGroup.add(antennaBase);
    var antennaRod = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.011, 0.56, 12), chromeMat);
    antennaRod.position.set(-0.42, 0.87, -0.18);
    antennaRod.rotation.z = 0.34;
    speakerGroup.add(antennaRod);
    var antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 12), brassMat);
    antennaTip.position.set(-0.51, 1.13, -0.18);
    speakerGroup.add(antennaTip);
    root.add(speakerGroup);

    // 5. Realistic Hand-Thrown Glazed Ceramic Planter Pot + Multi-Stem Botanical Plant
    var decorGroup = new THREE.Group();
    decorGroup.position.set(1.06, -0.135, 0.10);

    var saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.19, 0.024, 36), brassMat);
    saucer.position.y = 0.012;
    decorGroup.add(saucer);

    var potPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.115, 0.0),
      new THREE.Vector2(0.165, 0.12),
      new THREE.Vector2(0.155, 0.26),
      new THREE.Vector2(0.172, 0.285),
      new THREE.Vector2(0.145, 0.285),
      new THREE.Vector2(0.132, 0.18)
    ];
    var potBase = new THREE.Mesh(new THREE.LatheGeometry(potPts, 40), potBodyMat);
    potBase.position.y = 0.022;
    decorGroup.add(potBase);
    var potCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.158, 0.168, 0.11, 36, 1, true), potGlazeMat);
    potCollar.position.y = 0.22;
    decorGroup.add(potCollar);
    var soilDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.138, 0.138, 0.02, 28), soilMat);
    soilDisc.position.y = 0.27;
    decorGroup.add(soilDisc);

    // Botanical Stems + Sculpted Leaves
    var leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0);
    leafShape.bezierCurveTo(0.048, 0.035, 0.045, 0.11, 0, 0.145);
    leafShape.bezierCurveTo(-0.045, 0.11, -0.048, 0.035, 0, 0);
    var leafGeo = new THREE.ShapeGeometry(leafShape, 12);

    var plantStems = [
      { pts: [[0, 0.27, 0], [-0.04, 0.44, 0.02], [-0.08, 0.60, 0.05]], rx: 0.35, ry: -0.4, mat: leafDarkMat },
      { pts: [[0, 0.27, 0], [0.05, 0.46, 0.01], [0.11, 0.64, -0.02]], rx: -0.28, ry: 0.6, mat: leafBrightMat },
      { pts: [[0, 0.27, 0], [0.01, 0.50, -0.04], [0.02, 0.72, -0.07]], rx: -0.4, ry: 1.8, mat: leafDarkMat },
      { pts: [[0, 0.27, 0], [-0.05, 0.40, -0.03], [-0.12, 0.52, -0.06]], rx: 0.45, ry: 2.5, mat: leafBrightMat }
    ];
    plantStems.forEach(function (stCfg) {
      var curve = new THREE.CatmullRomCurve3(stCfg.pts.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); }));
      decorGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.0085, 8, false), leafDarkMat));
      var tip = curve.getPoint(1);
      var mid = curve.getPoint(0.62);
      [[tip, stCfg.rx, stCfg.ry, 1.05], [mid, stCfg.rx * 0.7, stCfg.ry + 1.4, 0.85]].forEach(function (lf) {
        var leaf = new THREE.Mesh(leafGeo, stCfg.mat);
        leaf.position.copy(lf[0]);
        leaf.rotation.set(lf[1], lf[2], 0.22);
        leaf.scale.setScalar(lf[3]);
        decorGroup.add(leaf);
      });
    });
    root.add(decorGroup);

    var shadowMat = new THREE.MeshBasicMaterial({ map: createShadowTexture(), transparent: true, opacity: 0.0, depthWrite: false });
    var shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.8), shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -1.14;
    root.add(shadow);

    root.traverse(function (o) {
      if (o.isMesh && o !== shadow && o !== bulb && o !== beamCone) { o.castShadow = true; o.receiveShadow = true; }
    });
    scene.add(root);

    // Dynamic Dark vs Light Mode illumination sync for table lamp glow & room tones
    var observer = new MutationObserver(function () {
      var darkNow = document.documentElement.getAttribute("data-theme") === "dark";
      hemi.intensity = darkNow ? 0.28 : 0.62;
      key.intensity = darkNow ? 1.15 : 1.38;
      rim.intensity = darkNow ? 1.25 : 0.65;
      lampBulbMat.emissiveIntensity = darkNow ? 3.2 : 1.0;
      innerLiner.material.emissiveIntensity = darkNow ? 0.85 : 0.15;
      radioDialMat.emissiveIntensity = darkNow ? 1.65 : 0.75;
      lampPoolLight.intensity = darkNow ? 5.2 : 0.6;
      beamCone.visible = darkNow;
      beamMat.opacity = darkNow ? 0.58 : 0.0;
      renderer.toneMappingExposure = darkNow ? 0.94 : 0.88;
      scene.environment = getStudioEnv(renderer, darkNow);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    // Hide scene pieces until #preloader exits so objects descend cleanly line-by-line
    sideboardGroup.visible = false;
    decorGroup.visible = false;
    booksGroup.visible = false;
    lampGroup.visible = false;
    speakerGroup.visible = false;

    var contactIntro = {
      started: false,
      active: false,
      done: false,
      startMs: 0,
      t: 0,
      duration: 2.35
    };
    function stageEase(q, a, b) {
      if (q <= a) return 0;
      if (q >= b) return 1;
      var u = (q - a) / (b - a);
      return 1 - Math.pow(1 - u, 3.6);
    }
    Halden.triggerContactHeroLanding = function () {
      if (contactIntro.started) return;
      contactIntro.started = true;
      contactIntro.active = true;
      contactIntro.startMs = performance.now();
      contactIntro.t = 0;
    };
    setTimeout(function () {
      if (!contactIntro.started && typeof Halden.triggerContactHeroLanding === "function") {
        Halden.triggerContactHeroLanding();
      }
    }, 4200);

    var state = { isDragging: false, hasDragged: false, prevX: 0, prevY: 0, targetRotY: -0.22, targetRotX: 0.14, currentRotY: -0.28, currentRotX: 0.18 };
    bindPointerOrbit(stage, state);
    stage.addEventListener("pointerdown", function (e) {
      if (!e.target.closest("button, input, select")) state.hasDragged = true;
    });

    function resize() {
      var r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      var k = camera.aspect < 1.12 ? (1.12 / Math.max(0.72, camera.aspect)) : 1;
      camera.position.set(0.32 * k, 1.52 + (k - 1) * 0.45, 5.10 * k);
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    var clock = new THREE.Clock();
    (function tick() {
      requestAnimationFrame(tick);
      var dt = Math.min(clock.getDelta(), 0.05);
      var t = clock.elapsedTime;
      if (contactIntro.active && !contactIntro.done) {
        contactIntro.t = Math.min(1, (performance.now() - contactIntro.startMs) / (contactIntro.duration * 1000));
        var q = contactIntro.t;

        // 1. Table arrives first
        var pTable = stageEase(q, 0.00, 0.30);
        sideboardGroup.visible = pTable > 0.002;
        sideboardGroup.position.y = (1 - pTable) * 2.15;
        shadowMat.opacity = Math.pow(pTable, 1.4);

        // 2. Plant pot lands on table
        var pPot = stageEase(q, 0.26, 0.50);
        decorGroup.visible = pPot > 0.002;
        decorGroup.position.y = -0.135 + (1 - pPot) * 2.10;

        // 3. Books & Lamp settle onto table
        var pBooks = stageEase(q, 0.46, 0.70);
        booksGroup.visible = pBooks > 0.002;
        booksGroup.position.y = -0.135 + (1 - pBooks) * 2.05;

        var pLamp = stageEase(q, 0.58, 0.84);
        lampGroup.visible = pLamp > 0.002;
        lampGroup.position.y = -0.135 + (1 - pLamp) * 2.10;

        // 4. Speaker lands on table last
        var pSpk = stageEase(q, 0.74, 1.00);
        speakerGroup.visible = pSpk > 0.002;
        speakerGroup.position.y = -0.135 + (1 - pSpk) * 2.15;

        if (contactIntro.t >= 1) {
          contactIntro.active = false;
          contactIntro.done = true;
          sideboardGroup.visible = decorGroup.visible = booksGroup.visible = lampGroup.visible = speakerGroup.visible = true;
          sideboardGroup.position.y = 0;
          decorGroup.position.y = booksGroup.position.y = lampGroup.position.y = speakerGroup.position.y = -0.135;
          shadowMat.opacity = 1.0;
        }
      } else if (contactIntro.done) {
        volKnob.rotation.z = Math.sin(t * 0.7) * 0.35;
      }
      if (!state.isDragging && !state.hasDragged) state.targetRotY = -0.22 + Math.sin(t * 0.38) * 0.18;
      state.currentRotY += (state.targetRotY - state.currentRotY) * 0.08;
      state.currentRotX += (state.targetRotX - state.currentRotX) * 0.08;
      root.position.y = -0.10;
      root.rotation.y = state.currentRotY;
      root.rotation.x = state.currentRotX;
      renderer.render(scene, camera);
    })();
  }
    Halden.initPage3D = function () { initContactHero(); };
  }

  function initSalonClocks() {
    var cphEl = document.getElementById("cphClockPill");
    var kyoEl = document.getElementById("kyoClockPill");
    function update() {
      var now = new Date();
      try {
        if (cphEl) cphEl.textContent = "CPH · " + new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Copenhagen", hour: "2-digit", minute: "2-digit" }).format(now) + " CET";
        if (kyoEl) kyoEl.textContent = "KYO · " + new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit" }).format(now) + " JST";
      } catch (e) {}
    }
    update();
    setInterval(update, 30000);
  }

  function initContactInteractions() {
    var progressWrap = document.getElementById("contactScrollProgress");
    function updateScroll() {
      if (!progressWrap) return;
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var pct = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      progressWrap.style.setProperty("--contact-scroll-pct", pct.toFixed(4));
    }
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    if (Halden.lenis) Halden.lenis.on("scroll", updateScroll);

    var railBtns = Array.prototype.slice.call(document.querySelectorAll("#contactSectionRail .eng-rail-btn[data-scroll-target]"));
    function setRail(id) {
      railBtns.forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-scroll-target") === "#" + id); });
    }
    railBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = document.querySelector(btn.getAttribute("data-scroll-target"));
        if (!target) return;
        if (Halden.lenis) Halden.lenis.scrollTo(target, { offset: -24, duration: 1.1 });
        else target.scrollIntoView({ behavior: "smooth" });
        if (Halden.playClick) Halden.playClick();
      });
    });
    if (typeof ScrollTrigger !== "undefined") {
      document.querySelectorAll("[data-contact-section]").forEach(function (sec) {
        var sid = sec.getAttribute("data-contact-section");
        ScrollTrigger.create({
          trigger: sec, start: "top 48%", end: "bottom 48%",
          onEnter: function () { setRail(sid); },
          onEnterBack: function () { setRail(sid); }
        });
      });
    }

    var topicSelect = document.getElementById("contactTopicSelect");
    var citySelect = document.getElementById("contactCitySelect");
    document.querySelectorAll("[data-topic]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-topic]").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        if (topicSelect) topicSelect.value = btn.getAttribute("data-topic");
        if (Halden.playClick) Halden.playClick();
      });
    });

    document.querySelectorAll("[data-book-city]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var city = btn.getAttribute("data-book-city");
        if (citySelect) citySelect.value = city;
        if (topicSelect) topicSelect.value = "Private Listening";
        var inq = document.getElementById("sec-inquiry");
        if (inq) {
          if (Halden.lenis) Halden.lenis.scrollTo(inq, { offset: -24, duration: 1.0 });
          else inq.scrollIntoView({ behavior: "smooth" });
        }
        if (Halden.playClick) Halden.playClick();
      });
    });

    var form = document.getElementById("contactInquiryForm");
    var successCard = document.getElementById("contactSuccessCard");
    var successSummary = document.getElementById("contactSuccessSummary");
    var resetBtn = document.getElementById("contactResetBtn");
    if (form && successCard) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = (document.getElementById("contactName")?.value || "Friend").trim();
        var city = citySelect ? citySelect.value : "Copenhagen";
        var topic = topicSelect ? topicSelect.value : "Private Listening";
        form.hidden = true;
        successCard.hidden = false;
        if (successSummary) {
          successSummary.textContent = "Thank you, " + name + ". Your " + topic + " request was routed to our " + city + " team — expect a personal response within 24 hours.";
        }
        Halden.notify("Inquiry routed to " + city + " bench");
      });
    }
    if (resetBtn && form && successCard) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        successCard.hidden = true;
        form.hidden = false;
      });
    }

    document.querySelectorAll("#contactFaqList .faq-trigger").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var item = trigger.closest(".faq-item");
        var isOpen = item.classList.contains("is-open");
        document.querySelectorAll("#contactFaqList .faq-item").forEach(function (el) {
          el.classList.remove("is-open");
          var b = el.querySelector(".faq-trigger");
          if (b) b.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
        if (Halden.playClick) Halden.playClick();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    try { if (Halden.initPage3D) Halden.initPage3D(); } catch (e) { console.error(e); }
    Halden.runPreloader(function () {
      Halden.playHeroReveal();
      if (typeof Halden.triggerContactHeroLanding === "function") Halden.triggerContactHeroLanding();
    });
    try { Halden.initStore(); } catch (e) { console.error(e); }
    try {
      Halden.initSharedMotionAndShell();
      initSalonClocks();
      initContactInteractions();
    } catch (e) { console.error(e); }
  });
})(window.Halden);

