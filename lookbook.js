/* HALDEN STUDIO — LOOKBOOK Page Bundle (Standalone) */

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
    image: "speaker-studio.jpg",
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
    image: "product-turntable.jpg",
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
    image: "product-vessel.jpg",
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
    var stage = document.querySelector("#heroStage, .page-hero__stage");
    if (stage) gsap.fromTo(stage, { scale: 0.94, y: 24, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 1.05, delay: 0.1, ease: "power3.out", clearProps: "transform,opacity" });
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
    var isFast = loader.getAttribute("data-fast") === "true", progress = 0;
    var step = setInterval(function () {
      progress = Math.min(100, progress + (isFast ? 22 : Math.floor(Math.random() * 14) + 10));
      if (countEl) countEl.textContent = String(progress).padStart(2, "0");
      if (barEl) barEl.style.width = progress + "%";
      if (progress >= 100) {
        clearInterval(step);
        setTimeout(function () { loader.classList.add("is-done"); setTimeout(onFinish, 280); }, isFast ? 120 : 180);
      }
    }, isFast ? 32 : 48);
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

  function bindPointerOrbit(stage, state, limits) {
    stage.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button, input, select")) return;
      state.isDragging = true; state.prevX = e.clientX; state.prevY = e.clientY;
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", function (e) {
      if (!state.isDragging) return;
      var dx = e.clientX - state.prevX; var dy = e.clientY - state.prevY;
      state.prevX = e.clientX; state.prevY = e.clientY;
      var nextY = state.targetRotY + dx * 0.0075;
      var nextX = state.targetRotX + dy * 0.006;
      if (limits) {
        nextY = Math.max(limits.minY, Math.min(limits.maxY, nextY));
        nextX = Math.max(limits.minX, Math.min(limits.maxX, nextX));
      } else {
        nextX = Math.max(-0.55, Math.min(0.65, nextX));
      }
      state.targetRotY = nextY;
      state.targetRotX = nextX;
    });
    function stop() { state.isDragging = false; }
    stage.addEventListener("pointerup", stop); stage.addEventListener("pointercancel", stop);
  }

  function makeRoundedBoxGeo(w, h, d, r, seg) {
    var radius = Math.min(r || 0.04, w * 0.4, h * 0.4, d * 0.4);
    var hw = w / 2 - radius, hh = h / 2 - radius;
    var shape = new THREE.Shape();
    shape.moveTo(-hw, -hh - radius);
    shape.lineTo(hw, -hh - radius);
    shape.quadraticCurveTo(hw + radius, -hh - radius, hw + radius, -hh);
    shape.lineTo(hw + radius, hh);
    shape.quadraticCurveTo(hw + radius, hh + radius, hw, hh + radius);
    shape.lineTo(-hw, hh + radius);
    shape.quadraticCurveTo(-hw - radius, hh + radius, -hw - radius, hh);
    shape.lineTo(-hw - radius, -hh);
    shape.quadraticCurveTo(-hw - radius, -hh - radius, -hw, -hh - radius);
    var geo = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.01, d - radius * 2),
      bevelEnabled: true,
      bevelSegments: Math.min(seg || 2, 2),
      steps: 1,
      bevelSize: radius,
      bevelThickness: radius
    });
    geo.center();
    return geo;
  }

  function createOakFloorTextures() {
    var c = document.createElement("canvas"); c.width = 512; c.height = 512;
    var b = document.createElement("canvas"); b.width = 512; b.height = 512;
    var ctx = c.getContext("2d"), bctx = b.getContext("2d");
    ctx.fillStyle = "#b97743"; ctx.fillRect(0, 0, 512, 512);
    bctx.fillStyle = "#c8c8c8"; bctx.fillRect(0, 0, 512, 512);
    var rows = 14, rowH = 512 / rows;
    for (var r = 0; r < rows; r++) {
      var y = r * rowH;
      var tones = ["#c8844c", "#bc7841", "#ce8c56", "#b26d38", "#c27f48"];
      ctx.fillStyle = tones[(r * 3) % tones.length];
      ctx.fillRect(0, y + 1, 512, rowH - 2);
      for (var g = 0; g < 18; g++) {
        ctx.fillStyle = g % 2 === 0 ? "rgba(95,48,18,0.08)" : "rgba(255,215,175,0.07)";
        ctx.fillRect(0, y + 3 + (g * 1.9) % (rowH - 4), 512, 1.2);
      }
      ctx.fillStyle = "#6c3f1d"; ctx.fillRect(0, y, 512, 2);
      bctx.fillStyle = "#353535"; bctx.fillRect(0, y, 512, 2);
      var jointX = ((r * 173 + 80) % 420) + 45;
      ctx.fillRect(jointX, y, 2, rowH);
      bctx.fillRect(jointX, y, 2, rowH);
    }
    var map = new THREE.CanvasTexture(c); map.encoding = THREE.sRGBEncoding;
    map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(1.5, 1.5);
    var bump = new THREE.CanvasTexture(b);
    bump.wrapS = bump.wrapT = THREE.RepeatWrapping; bump.repeat.set(1.5, 1.5);
    return { map: map, bump: bump };
  }

  function createMonochromeArtTex(variant) {
    var c = document.createElement("canvas"); c.width = 256; c.height = 320;
    var ctx = c.getContext("2d");
    var bg = ctx.createLinearGradient(0, 0, 256, 320);
    bg.addColorStop(0, "#ececec"); bg.addColorStop(0.5, "#b7b9bc"); bg.addColorStop(1, "#5c5f63");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 256, 320);
    for (var i = 0; i < 9; i++) {
      ctx.beginPath();
      var yBase = variant === 0 ? 40 + i * 32 : 30 + i * 34;
      ctx.moveTo(0, yBase);
      ctx.bezierCurveTo(85, yBase + (variant === 0 ? -48 : 52), 170, yBase + (variant === 0 ? 55 : -42), 256, yBase + 12);
      ctx.lineTo(256, 320); ctx.lineTo(0, 320); ctx.closePath();
      var g = ctx.createLinearGradient(0, yBase - 30, 256, yBase + 90);
      g.addColorStop(0, i % 2 === 0 ? "rgba(248,248,250,0.52)" : "rgba(55,58,62,0.48)");
      g.addColorStop(1, i % 2 === 0 ? "rgba(130,134,138,0.18)" : "rgba(225,227,230,0.2)");
      ctx.fillStyle = g; ctx.fill();
    }
    var tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createBoucleRugTex() {
    var c = document.createElement("canvas"); c.width = 256; c.height = 256;
    var ctx = c.getContext("2d");
    ctx.fillStyle = "#34373a"; ctx.fillRect(0, 0, 256, 256);
    for (var y = 0; y < 256; y += 3) {
      for (var x = 0; x < 256; x += 4) {
        var lum = ((x + y * 2) % 8 === 0) ? 74 : 38;
        ctx.fillStyle = "rgb(" + lum + "," + (lum + 2) + "," + (lum + 4) + ")";
        ctx.fillRect(x + (y % 2), y, 2, 2);
      }
    }
    var tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 5);
    return tex;
  }

  function createLinenWeaveBumpTex() {
    var c = document.createElement("canvas"); c.width = 256; c.height = 256;
    var ctx = c.getContext("2d");
    ctx.fillStyle = "#989898"; ctx.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 256; i += 2) {
      ctx.fillStyle = i % 4 === 0 ? "rgba(255,255,255,0.18)" : "rgba(40,40,40,0.16)";
      ctx.fillRect(0, i, 256, 1); ctx.fillRect(i, 0, 1, 256);
    }
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(8, 8);
    return tex;
  }

  function initLookbookHero() {
    var canvas = document.getElementById("lookbookHeroCanvas");
    if (!canvas) return;
    var stage = canvas.parentElement;
    var renderer = createRenderer(canvas, true);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMappingExposure = 0.98;
    var scene = new THREE.Scene();
    scene.environment = getStudioEnv(renderer, true);

    var camera = new THREE.PerspectiveCamera(31, 1, 0.1, 100);
    camera.position.set(6.95, 5.55, 8.75);
    camera.lookAt(-0.10, 0.92, 0);

    var sunLight = new THREE.DirectionalLight(0xfff1dc, 1.85);
    sunLight.position.set(5.2, 6.2, -5.8);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.left = -4.2; sunLight.shadow.camera.right = 4.2;
    sunLight.shadow.camera.top = 4.2; sunLight.shadow.camera.bottom = -4.2;
    sunLight.shadow.camera.near = 1; sunLight.shadow.camera.far = 22;
    sunLight.shadow.bias = -0.0006;
    scene.add(sunLight);

    var keyFill = new THREE.DirectionalLight(0xfff2e0, 0.65);
    keyFill.position.set(-5.5, 5.0, 5.5);
    scene.add(keyFill);
    var roomHemi = new THREE.HemisphereLight(0xfef6ea, 0x6f5a47, 0.68);
    scene.add(roomHemi);

    // Materials with high-craft architectural color & tonal contrast
    var oakTextures = createOakFloorTextures();
    var rugTex = createBoucleRugTex();
    var linenBump = createLinenWeaveBumpTex();

    var plasterOuterMat = new THREE.MeshStandardMaterial({ color: 0xeae2d6, roughness: 0.88, metalness: 0.02 });
    var oakFloorMat = new THREE.MeshStandardMaterial({ color: 0xae6935, map: oakTextures.map, bumpMap: oakTextures.bump, bumpScale: 0.022, roughness: 0.56, metalness: 0.04 });
    var walnutMat = new THREE.MeshStandardMaterial({ color: 0x63391e, map: oakTextures.map, roughness: 0.52, metalness: 0.05 });
    var beadboardMat = new THREE.MeshStandardMaterial({ color: 0xf1ede5, roughness: 0.84, metalness: 0.02 });
    var slateWallMat = new THREE.MeshStandardMaterial({ color: 0x566c85, roughness: 0.88, metalness: 0.02 });
    var darkIronMat = new THREE.MeshStandardMaterial({ color: 0x1e2022, roughness: 0.4, metalness: 0.8 });
    var chandelierMat = new THREE.MeshStandardMaterial({ color: 0x1e2022, emissive: 0xff7b28, emissiveIntensity: 0, roughness: 0.34, metalness: 0.68 });
    var warmBulbMat = new THREE.MeshStandardMaterial({ color: 0xffd29a, emissive: 0xff9238, emissiveIntensity: 0.25, roughness: 0.2 });
    var sconceLightRefs = [];
    var chromeMat = new THREE.MeshStandardMaterial({ color: 0xe6e8eb, roughness: 0.07, metalness: 0.98 });
    var whiteLinenMat = new THREE.MeshStandardMaterial({ color: 0xe4dfd7, bumpMap: linenBump, bumpScale: 0.014, roughness: 0.92, metalness: 0.01 });
    var terraPillowMat = new THREE.MeshStandardMaterial({ color: 0xc4512d, bumpMap: linenBump, bumpScale: 0.014, roughness: 0.88 });
    var sagePillowMat = new THREE.MeshStandardMaterial({ color: 0x384d3d, bumpMap: linenBump, bumpScale: 0.014, roughness: 0.88 });
    var curtainMat = new THREE.MeshStandardMaterial({ color: 0x9c856f, bumpMap: linenBump, bumpScale: 0.012, roughness: 0.9, side: THREE.DoubleSide });
    var rugMat = new THREE.MeshStandardMaterial({ color: 0x2a2d31, map: rugTex, bumpMap: rugTex, bumpScale: 0.025, roughness: 0.96 });
    var leafDeepMat = new THREE.MeshStandardMaterial({ color: 0x1c4a16, roughness: 0.72, metalness: 0.02, side: THREE.DoubleSide });
    var leafMidMat = new THREE.MeshStandardMaterial({ color: 0x2c6823, roughness: 0.68, metalness: 0.02, side: THREE.DoubleSide });
    var ceramicCreamMat = new THREE.MeshStandardMaterial({ color: 0xdfd5c7, roughness: 0.55 });
    var glassSunMat = new THREE.MeshStandardMaterial({ color: 0xf4f8ff, emissive: 0xe6eefc, emissiveIntensity: 0.86, roughness: 0.14 });

    var root = new THREE.Group();
    function shadowify(obj, cast, recv) {
      obj.castShadow = cast !== false;
      obj.receiveShadow = recv !== false;
      return obj;
    }

    // 1. Cutaway Diorama Foundation Plinth & Oak Plank Floor
    var baseSlab = shadowify(new THREE.Mesh(new THREE.BoxGeometry(5.16, 0.24, 5.16), plasterOuterMat), true, true);
    baseSlab.position.set(-0.08, -0.14, -0.08);
    root.add(baseSlab);

    var floorSlab = shadowify(new THREE.Mesh(new THREE.BoxGeometry(4.66, 0.08, 4.66), oakFloorMat), true, true);
    floorSlab.position.set(0.04, 0.0, 0.04);
    root.add(floorSlab);

    // Subtle soft ambient drop-shadow disc underneath floating maquette
    var shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 6.8), new THREE.MeshBasicMaterial({ map: createShadowTexture(), transparent: true, opacity: 0.48, depthWrite: false }));
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(-0.05, -0.27, -0.05);
    root.add(shadowPlane);

    // 2. Cutaway Back-Left & Back-Right Walls
    var wallH = 2.66;
    // Outer Cream Shells
    var leftShell = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.16, wallH, 4.92), plasterOuterMat), true, true);
    leftShell.position.set(-2.37, wallH / 2 - 0.02, -0.08);
    root.add(leftShell);

    var rightShell = shadowify(new THREE.Mesh(new THREE.BoxGeometry(4.92, wallH, 0.16), plasterOuterMat), true, true);
    rightShell.position.set(-0.08, wallH / 2 - 0.02, -2.37);
    root.add(rightShell);

    // Left Wall Inner Vertical Beadboard Panelling (18 vertical planks)
    var leftInnerBg = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.02, wallH - 0.08, 4.64), beadboardMat), false, true);
    leftInnerBg.position.set(-2.285, wallH / 2 - 0.02, 0.04);
    root.add(leftInnerBg);
    var numSlats = 19, slatSpan = 4.64 / numSlats;
    for (var s = 0; s < numSlats; s++) {
      var slat = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.018, wallH - 0.14, slatSpan - 0.018), beadboardMat), false, true);
      slat.position.set(-2.275, wallH / 2, -2.26 + (s + 0.5) * slatSpan);
      root.add(slat);
    }
    var leftSkirting = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.13, 4.64), plasterOuterMat), true, true);
    leftSkirting.position.set(-2.27, 0.08, 0.04);
    root.add(leftSkirting);

    // Right Wall Slate-Blue Plaster & Skirting
    var rightBlue = shadowify(new THREE.Mesh(new THREE.BoxGeometry(4.64, wallH - 0.1, 0.02), slateWallMat), false, true);
    rightBlue.position.set(0.04, wallH / 2 - 0.01, -2.285);
    root.add(rightBlue);
    var rightSkirting = shadowify(new THREE.Mesh(new THREE.BoxGeometry(4.64, 0.13, 0.032), plasterOuterMat), true, true);
    rightSkirting.position.set(0.04, 0.08, -2.27);
    root.add(rightSkirting);

    // 3. Twin 8-Pane Black Crittall Windows + Pleated Linen Curtains (Right Wall)
    function buildWindow(cx) {
      var winGroup = new THREE.Group();
      var winW = 0.76, winH = 1.56, winY = 1.38;
      var pane = new THREE.Mesh(new THREE.PlaneGeometry(winW - 0.04, winH - 0.04), glassSunMat);
      pane.position.set(cx, winY, -2.27);
      winGroup.add(pane);
      // Outer black frame
      var topBar = shadowify(new THREE.Mesh(new THREE.BoxGeometry(winW, 0.035, 0.04), darkIronMat), true, false);
      topBar.position.set(cx, winY + winH / 2, -2.265); winGroup.add(topBar);
      var botBar = shadowify(new THREE.Mesh(new THREE.BoxGeometry(winW, 0.045, 0.05), darkIronMat), true, false);
      botBar.position.set(cx, winY - winH / 2, -2.265); winGroup.add(botBar);
      [-winW / 2, 0, winW / 2].forEach(function (ox) {
        var vBar = shadowify(new THREE.Mesh(new THREE.BoxGeometry(ox === 0 ? 0.02 : 0.034, winH, 0.038), darkIronMat), true, false);
        vBar.position.set(cx + ox, winY, -2.265); winGroup.add(vBar);
      });
      for (var r = 1; r <= 3; r++) {
        var hBar = shadowify(new THREE.Mesh(new THREE.BoxGeometry(winW, 0.02, 0.036), darkIronMat), true, false);
        hBar.position.set(cx, (winY - winH / 2) + r * (winH / 4), -2.265); winGroup.add(hBar);
      }
      root.add(winGroup);
    }
    buildWindow(-0.46);
    buildWindow(0.56);

    // Curtain Rod & Pleated Beige Drapes
    var rod = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 4.18, 16), darkIronMat), true, false);
    rod.rotation.z = Math.PI / 2;
    rod.position.set(0.05, 2.38, -2.18);
    root.add(rod);
    [-2.04, 2.14].forEach(function (fx) {
      var finial = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.06, 14), darkIronMat);
      finial.rotation.z = Math.PI / 2;
      finial.position.set(fx, 2.38, -2.18);
      root.add(finial);
    });

    function buildPleatedCurtain(cx, width, height) {
      var pts = [];
      var waves = 14;
      for (var i = 0; i <= 42; i++) {
        var t = i / 42;
        var px = (t - 0.5) * width;
        var pz = Math.sin(t * Math.PI * waves) * 0.055;
        pts.push(new THREE.Vector3(px, 0, pz));
      }
      var geo = new THREE.BufferGeometry();
      var verts = [], indices = [];
      for (var k = 0; k < pts.length; k++) {
        verts.push(pts[k].x, 0, pts[k].z);
        verts.push(pts[k].x * 0.94, -height, pts[k].z * 1.15 + 0.02);
      }
      for (var j = 0; j < pts.length - 1; j++) {
        var a = j * 2, b = j * 2 + 1, c = (j + 1) * 2, d = (j + 1) * 2 + 1;
        indices.push(a, b, c, b, d, c);
      }
      geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      var drape = shadowify(new THREE.Mesh(geo, curtainMat), true, true);
      drape.position.set(cx, 2.36, -2.15);
      root.add(drape);
    }
    buildPleatedCurtain(-1.42, 0.88, 2.08);
    buildPleatedCurtain(1.56, 0.92, 2.08);

    // Wall Sconces (3 small matte bronze spots with glowing evening bulbs)
    [[-2.24, 2.08, 1.98, 0.6, 0.14], [-2.12, 2.15, -2.18, -0.4, 0.14], [2.14, 2.12, -2.16, -2.5, -0.14]].forEach(function (cfg) {
      var sc = new THREE.Group();
      sc.position.set(cfg[0], cfg[1], cfg[2]);
      var arm = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.1, 10), darkIronMat), false, false);
      arm.rotation.z = Math.PI / 2; sc.add(arm);
      var cup = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.11, 16), darkIronMat), true, false);
      cup.rotation.x = Math.PI * 0.36; cup.rotation.z = cfg[3];
      cup.position.set(0.04, -0.02, 0.03); sc.add(cup);
      var bulb = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 10), warmBulbMat);
      bulb.position.set(0.055, -0.045, 0.055); sc.add(bulb);
      var scGlow = new THREE.PointLight(0xff9238, 0.15, 2.4);
      scGlow.position.set(cfg[4], -0.1, 0.14); sc.add(scGlow);
      sconceLightRefs.push(scGlow);
      root.add(sc);
    });

    // 4. Two Framed Monochrome Artworks on Left Beadboard Wall
    function buildFramedArt(cz, variant) {
      var art = new THREE.Group();
      art.position.set(-2.23, 1.68, cz);
      var frame = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.24, 0.96), darkIronMat), true, true);
      art.add(frame);
      var canvasMat = new THREE.MeshStandardMaterial({ map: createMonochromeArtTex(variant), roughness: 0.65 });
      var painting = new THREE.Mesh(new THREE.BoxGeometry(0.056, 1.14, 0.86), canvasMat);
      art.add(painting);
      root.add(art);
    }
    buildFramedArt(-0.74, 0);
    buildFramedArt(0.54, 1);

    // 5. Two Tall Black-Frame Open Bookcases with Walnut Shelves & Decor
    function buildBookcase(cx, cz) {
      var bc = new THREE.Group();
      bc.position.set(cx, 0.04, cz);
      var w = 0.44, d = 0.56, h = 2.04;
      [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]].forEach(function (p) {
        var post = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.026, h, 0.026), darkIronMat), true, true);
        post.position.set(p[0], h / 2, p[1]); bc.add(post);
      });
      var shelfHeights = [0.06, 0.68, 1.32, 1.98];
      shelfHeights.forEach(function (sy, idx) {
        var shelf = shadowify(new THREE.Mesh(new THREE.BoxGeometry(w - 0.02, 0.032, d - 0.02), walnutMat), true, true);
        shelf.position.set(0, sy, 0); bc.add(shelf);
        // Top black rim frame
        if (idx === 3) {
          var topFrame = shadowify(new THREE.Mesh(new THREE.BoxGeometry(w, 0.022, d), darkIronMat), true, false);
          topFrame.position.set(0, sy + 0.022, 0); bc.add(topFrame);
        }
      });
      // Books on middle shelf
      [0.05, -0.06, 0.14].forEach(function (bz, bi) {
        var bk = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.045, 0.17), bi === 1 ? ceramicCreamMat : darkIronMat), true, true);
        bk.position.set(0, 0.72 + bi * 0.046, bz * 0.35); bk.rotation.y = bi * 0.12; bc.add(bk);
      });
      // Small potted plant on upper shelf
      var pot = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.058, 0.13, 18), darkIronMat), true, true);
      pot.position.set(0, 1.40, 0.05); bc.add(pot);
      for (var li = 0; li < 7; li++) {
        var leaf = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), li % 2 === 0 ? leafDeepMat : leafMidMat), true, true);
        leaf.scale.set(0.7, 1.4, 0.5);
        leaf.position.set(Math.cos(li) * 0.055, 1.52 + (li % 3) * 0.03, 0.05 + Math.sin(li) * 0.055);
        leaf.rotation.z = Math.sin(li) * 0.45;
        bc.add(leaf);
      }
      root.add(bc);
    }
    buildBookcase(-1.98, 1.64);
    buildBookcase(-1.98, -1.72);

    // 6. Chrome Dome Arc Floor Lamp
    var arcLamp = new THREE.Group();
    arcLamp.position.set(-1.92, 0.04, 1.04);
    var lampDisc = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.22, 0.035, 32), darkIronMat), true, true);
    lampDisc.position.y = 0.018; arcLamp.add(lampDisc);
    var arcCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.03, 0),
      new THREE.Vector3(0.02, 1.15, -0.04),
      new THREE.Vector3(0.32, 1.72, -0.22),
      new THREE.Vector3(0.78, 1.62, -0.42),
      new THREE.Vector3(0.95, 1.38, -0.48)
    ]);
    var arcStem = shadowify(new THREE.Mesh(new THREE.TubeGeometry(arcCurve, 36, 0.018, 12, false), darkIronMat), true, false);
    arcLamp.add(arcStem);
    var domeShade = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.22, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.56), chromeMat), true, true);
    domeShade.position.set(0.95, 1.36, -0.48);
    arcLamp.add(domeShade);
    var arcGlow = new THREE.PointLight(0xffcb85, 0.9, 3.2);
    arcGlow.position.set(0.95, 1.24, -0.48);
    arcLamp.add(arcGlow);
    root.add(arcLamp);

    // 7. Helper to build Soft Tufted Upholstery Seat/Armchair
    function buildLinenSofaSeat(width, depth, addPillows) {
      var sGroup = new THREE.Group();
      // Legs
      [[-width * 0.4, -depth * 0.36], [width * 0.4, -depth * 0.36], [-width * 0.4, depth * 0.36], [width * 0.4, depth * 0.36]].forEach(function (lp) {
        var leg = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.016, 0.14, 12), darkIronMat), true, true);
        leg.position.set(lp[0], 0.07, lp[1]); sGroup.add(leg);
      });
      // Deck & thick arms
      var baseDeck = shadowify(new THREE.Mesh(makeRoundedBoxGeo(width - 0.12, 0.18, depth - 0.06, 0.04, 3), whiteLinenMat), true, true);
      baseDeck.position.set(0, 0.22, 0); sGroup.add(baseDeck);

      [-width / 2 + 0.09, width / 2 - 0.09].forEach(function (ax) {
        var arm = shadowify(new THREE.Mesh(makeRoundedBoxGeo(0.18, 0.46, depth, 0.055, 3), whiteLinenMat), true, true);
        arm.position.set(ax, 0.36, 0); sGroup.add(arm);
      });
      var backFrame = shadowify(new THREE.Mesh(makeRoundedBoxGeo(width - 0.04, 0.62, 0.2, 0.05, 3), whiteLinenMat), true, true);
      backFrame.position.set(0, 0.44, -depth / 2 + 0.1); sGroup.add(backFrame);

      // Seat cushions
      var seats = width > 1.3 ? 2 : 1;
      var seatW = (width - 0.38 - (seats - 1) * 0.02) / seats;
      for (var i = 0; i < seats; i++) {
        var sx = seats === 1 ? 0 : (-width / 2 + 0.19 + seatW / 2 + i * (seatW + 0.02));
        var seatC = shadowify(new THREE.Mesh(makeRoundedBoxGeo(seatW, 0.15, depth - 0.14, 0.05, 4), whiteLinenMat), true, true);
        seatC.position.set(sx, 0.35, 0.04); sGroup.add(seatC);

        var backC = shadowify(new THREE.Mesh(makeRoundedBoxGeo(seatW - 0.02, 0.38, 0.19, 0.06, 4), whiteLinenMat), true, true);
        backC.position.set(sx, 0.56, -depth / 2 + 0.26);
        backC.rotation.x = -0.15; sGroup.add(backC);
      }

      // Scattered terracotta & forest sage accent throw pillows for contrast
      addPillows.forEach(function (p, pIdx) {
        var pilMat = pIdx === 0 ? terraPillowMat : (pIdx === 1 ? sagePillowMat : whiteLinenMat);
        var pil = shadowify(new THREE.Mesh(makeRoundedBoxGeo(0.32, 0.29, 0.11, 0.045, 3), pilMat), true, true);
        pil.position.set(p[0], 0.51, p[1]);
        pil.rotation.set(p[2], p[3], p[4]);
        sGroup.add(pil);
      });
      return sGroup;
    }

    var mainSofa = buildLinenSofaSeat(1.88, 0.88, [
      [-0.64, -0.04, -0.25, 0.45, 0.12],
      [0.06, -0.12, -0.22, -0.15, -0.08],
      [0.54, -0.08, -0.26, -0.48, -0.1]
    ]);
    mainSofa.rotation.y = Math.PI / 2;
    mainSofa.position.set(-1.38, 0.04, -0.12);
    root.add(mainSofa);

    var loungeChair = buildLinenSofaSeat(0.96, 0.86, [
      [0.14, -0.06, -0.24, -0.38, 0.08]
    ]);
    loungeChair.rotation.y = -0.28;
    loungeChair.position.set(0.68, 0.04, -1.16);
    root.add(loungeChair);

    // 8. Woven Charcoal Area Rug + Organic Wood Coffee Table + Vignette
    var rugMesh = shadowify(new THREE.Mesh(makeRoundedBoxGeo(2.38, 0.032, 1.84, 0.014, 2), rugMat), false, true);
    rugMesh.position.set(0.08, 0.056, 0.34);
    root.add(rugMesh);

    var tableGroup = new THREE.Group();
    tableGroup.position.set(-0.02, 0.07, 0.26);
    var pShape = new THREE.Shape();
    pShape.moveTo(-0.56, -0.32);
    pShape.bezierCurveTo(-0.22, -0.44, 0.34, -0.38, 0.58, -0.12);
    pShape.bezierCurveTo(0.68, 0.16, 0.42, 0.38, -0.06, 0.36);
    pShape.bezierCurveTo(-0.52, 0.34, -0.74, 0.06, -0.56, -0.32);
    var tableTopGeo = new THREE.ExtrudeGeometry(pShape, { depth: 0.04, bevelEnabled: true, bevelSegments: 3, bevelSize: 0.015, bevelThickness: 0.015 });
    tableTopGeo.rotateX(Math.PI / 2);
    var tableTop = shadowify(new THREE.Mesh(tableTopGeo, walnutMat), true, true);
    tableTop.position.y = 0.31; tableGroup.add(tableTop);
    [[-0.36, -0.18], [0.36, -0.14], [0.32, 0.22], [-0.34, 0.18]].forEach(function (lp) {
      var leg = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.01, 0.3, 10), darkIronMat), true, true);
      leg.position.set(lp[0], 0.145, lp[1]);
      leg.rotation.z = -lp[0] * 0.22; leg.rotation.x = lp[1] * 0.22;
      tableGroup.add(leg);
    });
    // Books, geometric wire ornament, mugs, and green sprigs in vase
    var tbBook1 = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.036, 0.16), darkIronMat), true, true);
    tbBook1.position.set(-0.34, 0.345, -0.06); tbBook1.rotation.y = 0.3; tableGroup.add(tbBook1);
    var tbBook2 = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.032, 0.15), ceramicCreamMat), true, true);
    tbBook2.position.set(-0.34, 0.378, -0.06); tbBook2.rotation.y = 0.18; tableGroup.add(tbBook2);

    var wireSculpt = new THREE.Group();
    wireSculpt.position.set(0.02, 0.42, 0.02);
    [0, Math.PI / 3, -Math.PI / 3].forEach(function (ry) {
      var ring = shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.008, 8, 24), darkIronMat), true, false);
      ring.rotation.y = ry; wireSculpt.add(ring);
    });
    var tableBulb = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 10), warmBulbMat);
    wireSculpt.add(tableBulb);
    var tableLampLight = new THREE.PointLight(0xff9438, 0.12, 2.6);
    wireSculpt.add(tableLampLight);
    tableGroup.add(wireSculpt);

    var tVase = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.062, 0.14, 20), ceramicCreamMat), true, true);
    tVase.position.set(-0.22, 0.40, 0.14); tableGroup.add(tVase);
    for (var vi = 0; vi < 6; vi++) {
      var sprig = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), leafMidMat), true, false);
      sprig.scale.set(0.55, 1.7, 0.35);
      sprig.position.set(-0.22 + Math.cos(vi) * 0.06, 0.52 + (vi % 2) * 0.04, 0.14 + Math.sin(vi) * 0.06);
      sprig.rotation.z = (vi - 2.5) * 0.28; tableGroup.add(sprig);
    }
    [0.24, 0.36].forEach(function (mx, mi) {
      var mug = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 0.058, 16), ceramicCreamMat), true, true);
      mug.position.set(mx, 0.36, 0.04 + mi * 0.07); tableGroup.add(mug);
    });
    root.add(tableGroup);

    // 9. Suspended 3-Tier Nested Square Black Wire Chandelier
    var chandelier = new THREE.Group();
    chandelier.position.set(0.04, 2.52, -0.08);
    var ceilingRose = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 18), darkIronMat);
    chandelier.add(ceilingRose);
    var tierSpecs = [{ s: 0.94, y: -0.46 }, { s: 0.66, y: -0.60 }, { s: 0.40, y: -0.74 }];
    tierSpecs.forEach(function (t) {
      var half = t.s / 2, barT = 0.024;
      [
        [t.s, barT, barT, 0, t.y, -half],
        [t.s, barT, barT, 0, t.y, half],
        [barT, barT, t.s, -half, t.y, 0],
        [barT, barT, t.s, half, t.y, 0]
      ].forEach(function (b) {
        var frameBar = shadowify(new THREE.Mesh(new THREE.BoxGeometry(b[0], b[1], b[2]), chandelierMat), true, false);
        frameBar.position.set(b[3], b[4], b[5]); chandelier.add(frameBar);
      });
      // Thin suspension wires from ceiling rose to frame corners
      [[-half, -half], [half, -half], [-half, half], [half, half]].forEach(function (cp) {
        var wireCurve = new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(cp[0], t.y, cp[1]));
        var wire = new THREE.Mesh(new THREE.TubeGeometry(wireCurve, 2, 0.004, 5, false), darkIronMat);
        chandelier.add(wire);
      });
    });
    var chGlow = new THREE.PointLight(0xff983d, 0.55, 6.2);
    chGlow.position.set(0, -0.62, 0);
    chandelier.add(chGlow);
    root.add(chandelier);

    // 10. Front Cream Boucle Ottoman Bench + White Round Tripod Stool
    var ottoman = new THREE.Group();
    ottoman.position.set(0.45, 0.04, 1.56);
    var ottPad = shadowify(new THREE.Mesh(makeRoundedBoxGeo(0.92, 0.13, 0.42, 0.045, 3), whiteLinenMat), true, true);
    ottPad.position.y = 0.27; ottoman.add(ottPad);
    var ottRail = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.035, 0.34), darkIronMat), true, true);
    ottRail.position.y = 0.18; ottoman.add(ottRail);
    [[-0.38, -0.14], [0.38, -0.14], [-0.38, 0.14], [0.38, 0.14]].forEach(function (lp) {
      var oLeg = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.18, 0.038), darkIronMat), true, true);
      oLeg.position.set(lp[0], 0.09, lp[1]); ottoman.add(oLeg);
    });
    // Miniature Halden H-01 headphones resting on bench
    var hBand = shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.012, 8, 22, Math.PI * 1.15), darkIronMat), true, false);
    hBand.rotation.x = Math.PI / 2; hBand.position.set(0.08, 0.345, 0.02); ottoman.add(hBand);
    [-0.07, 0.07].forEach(function (cx) {
      var cup = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.028, 16), darkIronMat), true, true);
      cup.rotation.z = Math.PI / 2; cup.position.set(0.08 + cx, 0.35, -0.02); ottoman.add(cup);
    });
    root.add(ottoman);

    var sideStool = new THREE.Group();
    sideStool.position.set(1.18, 0.04, 0.36);
    var stoolTop = shadowify(new THREE.Mesh(makeRoundedBoxGeo(0.42, 0.075, 0.38, 0.035, 3), whiteLinenMat), true, true);
    stoolTop.position.y = 0.31; sideStool.add(stoolTop);
    for (var si = 0; si < 3; si++) {
      var ang = (si / 3) * Math.PI * 2 + 0.4;
      var sLeg = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.014, 0.31, 10), darkIronMat), true, true);
      sLeg.position.set(Math.cos(ang) * 0.12, 0.15, Math.sin(ang) * 0.12);
      sLeg.rotation.z = -Math.cos(ang) * 0.18; sLeg.rotation.x = Math.sin(ang) * 0.18;
      sideStool.add(sLeg);
    }
    root.add(sideStool);

    // 11. Front-Left Long Black Slatted Planter Box with Trailing Foliage
    var trough = new THREE.Group();
    trough.position.set(-0.82, 0.04, 1.66);
    var tShell = shadowify(new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.24, 0.34), darkIronMat), true, true);
    tShell.position.y = 0.12; trough.add(tShell);
    for (var sl = -5; sl <= 5; sl++) {
      var vSlat = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.25, 0.355), darkIronMat), true, true);
      vSlat.position.set(sl * 0.098, 0.125, 0); trough.add(vSlat);
    }
    for (var fl = 0; fl < 22; fl++) {
      var lx = ((fl / 21) - 0.5) * 1.02;
      var leafB = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), fl % 2 === 0 ? leafDeepMat : leafMidMat), true, true);
      leafB.scale.set(1.2, 0.72, 0.9);
      leafB.position.set(lx, 0.25 + (fl % 3) * 0.045, Math.sin(fl * 1.7) * 0.11);
      leafB.rotation.set(Math.sin(fl) * 0.3, fl * 0.5, Math.cos(fl) * 0.25);
      trough.add(leafB);
    }
    root.add(trough);

    // 12. Right Potted Tropical Palm & Spherical Topiary Tree
    var palm = new THREE.Group();
    palm.position.set(1.56, 0.04, 0.96);
    var palmPot = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.135, 0.24, 24), darkIronMat), true, true);
    palmPot.position.y = 0.12; palm.add(palmPot);
    for (var pi = 0; pi < 11; pi++) {
      var pa = (pi / 11) * Math.PI * 2;
      var frond = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 6), pi % 2 === 0 ? leafMidMat : leafDeepMat);
      frond.castShadow = true;
      frond.scale.set(0.32, 0.08, 1.35);
      frond.position.set(Math.cos(pa) * 0.22, 0.42 + (pi % 3) * 0.09, Math.sin(pa) * 0.22);
      frond.rotation.y = -pa + Math.PI / 2;
      frond.rotation.x = 0.42 + (pi % 2) * 0.15;
      palm.add(frond);
    }
    root.add(palm);

    var topiary = new THREE.Group();
    topiary.position.set(1.94, 0.04, -0.82);
    var topPot = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.22, 22), darkIronMat), true, true);
    topPot.position.y = 0.11; topiary.add(topPot);
    var trunk = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.034, 0.72, 12), walnutMat), true, true);
    trunk.position.y = 0.54; topiary.add(trunk);
    // Multi-layered lush spherical crown
    var crownCore = shadowify(new THREE.Mesh(new THREE.IcosahedronGeometry(0.39, 2), leafDeepMat), true, true);
    crownCore.position.y = 1.06; topiary.add(crownCore);
    for (var ti = 0; ti < 18; ti++) {
      var phi = Math.acos(1 - 2 * (ti + 0.5) / 18);
      var theta = Math.PI * (1 + Math.sqrt(5)) * ti;
      var tuft = shadowify(new THREE.Mesh(new THREE.DodecahedronGeometry(0.135, 1), ti % 2 === 0 ? leafMidMat : leafDeepMat), true, true);
      tuft.position.set(
        Math.sin(phi) * Math.cos(theta) * 0.34,
        1.06 + Math.cos(phi) * 0.34,
        Math.sin(phi) * Math.sin(theta) * 0.34
      );
      topiary.add(tuft);
    }
    root.add(topiary);

    scene.add(root);

    // Camera Orbit State clamped strictly to front 2 open architectural views
    var state = { isDragging: false, prevX: 0, prevY: 0, targetRotY: 0, targetRotX: 0, currentRotY: 0, currentRotX: 0 };
    bindPointerOrbit(stage, state, { minY: -0.45, maxY: 0.45, minX: -0.16, maxX: 0.24 });

    var sunSlider = document.getElementById("sunAngleSlider");
    if (sunSlider) {
      var updateSun = function () {
        var frac = (Number(sunSlider.value) - 10) / 80;
        var az = -Math.PI * 0.65 + frac * Math.PI * 0.9;
        sunLight.position.set(Math.cos(az) * 7.5, 4.8 + Math.sin(frac * Math.PI) * 2.4, Math.sin(az) * 7.5);
      };
      updateSun();
      sunSlider.addEventListener("input", updateSun);
    }

    function resize() {
      var r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      var k = camera.aspect < 1.18 ? (1.24 / Math.max(0.70, camera.aspect)) : 1;
      camera.position.set(6.95 * k, 5.55 * (1 + (k - 1) * 0.45), 8.75 * k);
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    function applyLookbookTheme() {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      renderer.toneMappingExposure = dark ? 0.92 : 0.78;
      plasterOuterMat.color.setHex(dark ? 0x3b3835 : 0xc6baa9);
      beadboardMat.color.setHex(dark ? 0x5c5954 : 0xbdb09f);
      slateWallMat.color.setHex(dark ? 0x26313d : 0x5c7385);
      whiteLinenMat.color.setHex(dark ? 0x6b6761 : 0x9c8e7c);
      curtainMat.color.setHex(dark ? 0x54493f : 0x806a55);
      oakFloorMat.color.setHex(dark ? 0x5a361c : 0x8c5224);
      walnutMat.color.setHex(dark ? 0x522e16 : 0x4f2c14);
      ceramicCreamMat.color.setHex(dark ? 0xc2b7a8 : 0xb0a18c);
      glassSunMat.color.setHex(dark ? 0xe5eeff : 0xdce4ee);
      glassSunMat.emissive.setHex(dark ? 0xbdd0f0 : 0xcbd8e8);
      glassSunMat.emissiveIntensity = dark ? 0.85 : 0.35;
      chandelierMat.color.setHex(dark ? 0x361506 : 0x1e2022);
      chandelierMat.emissive.setHex(0xff5512);
      chandelierMat.emissiveIntensity = dark ? 2.45 : 0.0;
      chGlow.intensity = dark ? 3.8 : 0.25;
      warmBulbMat.color.setHex(dark ? 0xffa042 : 0x595650);
      warmBulbMat.emissive.setHex(0xff6218);
      warmBulbMat.emissiveIntensity = dark ? 2.65 : 0.05;
      tableLampLight.intensity = dark ? 2.8 : 0.05;
      sconceLightRefs.forEach(function (sl) { sl.intensity = dark ? 2.6 : 0.05; });
      keyFill.intensity = dark ? 0.14 : 0.32;
      roomHemi.intensity = dark ? 0.24 : 0.40;
      roomHemi.color.setHex(dark ? 0x3b4554 : 0xf0e4d2);
      roomHemi.groundColor.setHex(dark ? 0x161210 : 0x4d3c2e);
      sunLight.intensity = dark ? 0.42 : 1.05;
      sunLight.color.setHex(dark ? 0xc2d2ea : 0xffebd0);
      scene.environment = getStudioEnv(renderer, dark);
    }
    applyLookbookTheme();
    if ("MutationObserver" in window) {
      new MutationObserver(applyLookbookTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    var t0 = performance.now();
    (function tick() {
      requestAnimationFrame(tick);
      var elapsed = (performance.now() - t0) * 0.001;
      var idleSway = state.isDragging ? 0 : Math.sin(elapsed * 0.42) * 0.085;
      chandelier.rotation.z = Math.sin(elapsed * 0.9) * 0.015;
      chandelier.rotation.x = Math.cos(elapsed * 0.7) * 0.012;
      state.currentRotY += ((state.targetRotY + idleSway) - state.currentRotY) * 0.07;
      state.currentRotX += (state.targetRotX - state.currentRotX) * 0.07;
      root.rotation.y = state.currentRotY;
      root.rotation.x = state.currentRotX;
      renderer.render(scene, camera);
    })();
  }
    Halden.initPage3D = function () { initLookbookHero(); };
  }

  document.addEventListener("DOMContentLoaded", function () {
    Halden.runPreloader(function () { Halden.playHeroReveal(); });
    try { if (Halden.initPage3D) Halden.initPage3D(); } catch (e) { console.error(e); }
    try { Halden.initStore(); } catch (e) { console.error(e); }
    try {
      Halden.initSharedMotionAndShell();
      var track = document.getElementById("lookbookTrack"), lookbookSection = document.getElementById("lookbook");
      if (track && lookbookSection && typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined" && window.innerWidth > 768) {
        gsap.to(track, {
          x: function () { return -(track.scrollWidth - window.innerWidth + 120); },
          ease: "none",
          scrollTrigger: {
            trigger: lookbookSection, pin: true, scrub: 0.9, start: "top 8%",
            end: function () { return "+=" + Math.max(track.scrollWidth - window.innerWidth, 600); },
            invalidateOnRefresh: true
          }
        });
      }
    } catch (e) { console.error(e); }
  });
})(window.Halden);
