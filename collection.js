/* HALDEN STUDIO — COLLECTION Page Bundle (Standalone) */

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
    badge: "Flagship",
    price: 1280,
    subtitle: "Active Class-AB tabletop monitor",
    useLive3D: false,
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
    badge: "Analog",
    price: 1640,
    subtitle: "Smoked walnut & brass tonearm",
    useLive3D: false,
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
    badge: "Handmade",
    price: 220,
    subtitle: "Hand-thrown stoneware trio",
    useLive3D: false,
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

    function createRoundedRectShape(width, height, radius) {
    var s = new THREE.Shape();
    var x = -width / 2;
    var y = -height / 2;
    s.moveTo(x, y + radius);
    s.lineTo(x, y + height - radius);
    s.quadraticCurveTo(x, y + height, x + radius, y + height);
    s.lineTo(x + width - radius, y + height);
    s.quadraticCurveTo(x + width, y + height, x + width, y + height - radius);
    s.lineTo(x + width, y + radius);
    s.quadraticCurveTo(x + width, y, x + width - radius, y);
    s.lineTo(x + radius, y);
    s.quadraticCurveTo(x, y, x, y + radius);
    return s;
  }



  /* ------------------------------------------------------------------------
     Model 1: Realistic M-01 Acoustic Monolith Rig
     ------------------------------------------------------------------------ */
  function buildMonolithRig(initialFinishKey) {
    var palette = Halden.FINISH_PALETTES[initialFinishKey] || Halden.FINISH_PALETTES.sand;
    var root = new THREE.Group();
    var brushedTex = createBrushedMetalTex();
    var fabricTex = createWovenFabricTex();
    var travTex = createTravertineTex();

    var bodyMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.bodyHex),
      roughness: palette.roughness,
      metalness: palette.metalness,
      bumpMap: brushedTex,
      bumpScale: 0.008,
      roughnessMap: brushedTex,
      envMapIntensity: 1.25
    });

    var baseMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.baseHex),
      map: travTex,
      bumpMap: travTex,
      bumpScale: 0.015,
      roughness: 0.78,
      metalness: 0.05
    });

    var grilleMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.grilleHex),
      bumpMap: fabricTex,
      bumpScale: 0.022,
      roughness: 0.92,
      metalness: 0.04
    });

    var brassMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.accentHex),
      roughness: 0.2,
      metalness: 0.96,
      bumpMap: brushedTex,
      bumpScale: 0.004,
      envMapIntensity: 1.5
    });

    var darkCoreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1b1917"),
      roughness: 0.48,
      metalness: 0.42
    });

    var copperCoilMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#c86438"),
      roughness: 0.24,
      metalness: 0.92,
      envMapIntensity: 1.35
    });

    // Plinth Base + Isolation Feet
    var baseGroup = new THREE.Group();
    var plinth = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.22, 1.38), baseMat);
    plinth.position.y = -1.24;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    baseGroup.add(plinth);

    var footGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.08, 28);
    [[-0.95, -0.48], [0.95, -0.48], [-0.95, 0.48], [0.95, 0.48]].forEach(function (pos) {
      var foot = new THREE.Mesh(footGeo, brassMat);
      foot.position.set(pos[0], -1.39, pos[1]);
      baseGroup.add(foot);
    });
    root.add(baseGroup);

    // CNC Aluminum Enclosure
    var chassisGroup = new THREE.Group();
    var bodyGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(2.26, 2.15, 0.22), {
      depth: 1.05,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 1,
      bevelSize: 0.058,
      bevelThickness: 0.058
    });
    bodyGeo.center();
    var bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.castShadow = true;
    chassisGroup.add(bodyMesh);

    var backPlate = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.62, 0.08), darkCoreMat);
    backPlate.position.set(0, 0, -0.56);
    chassisGroup.add(backPlate);

    var postGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.16, 20);
    postGeo.rotateX(Math.PI / 2);
    [-0.2, 0.2].forEach(function (px) {
      var post = new THREE.Mesh(postGeo, brassMat);
      post.position.set(px, -0.55, -0.62);
      chassisGroup.add(post);
    });
    root.add(chassisGroup);

    // Internal Driver, Surround & Copper Coil
    var driverGroup = new THREE.Group();
    var frameRing = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.055, 22, 64), darkCoreMat);
    frameRing.position.set(0, -0.04, 0.56);
    driverGroup.add(frameRing);

    var coneGeo = new THREE.ConeGeometry(0.72, 0.26, 54, 1, true);
    coneGeo.rotateX(-Math.PI / 2);
    var coneMesh = new THREE.Mesh(coneGeo, darkCoreMat);
    coneMesh.position.set(0, -0.04, 0.48);
    driverGroup.add(coneMesh);

    var coil = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.34, 36), copperCoilMat);
    coil.rotation.x = Math.PI / 2;
    coil.position.set(0, -0.04, 0.36);
    driverGroup.add(coil);

    var phasePlug = new THREE.Mesh(new THREE.SphereGeometry(0.15, 32, 24), brassMat);
    phasePlug.scale.set(1, 1, 1.35);
    phasePlug.position.set(0, -0.04, 0.58);
    driverGroup.add(phasePlug);

    var tweeterRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.028, 16, 48), brassMat);
    tweeterRing.position.set(0, 0.68, 0.58);
    driverGroup.add(tweeterRing);
    root.add(driverGroup);

    // Front Acoustic Grille
    var grilleGroup = new THREE.Group();
    var grilleDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 0.055, 64), grilleMat);
    grilleDisc.rotation.x = Math.PI / 2;
    grilleDisc.position.set(0, -0.04, 0.62);
    grilleGroup.add(grilleDisc);

    var outerTrim = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.026, 18, 64), brassMat);
    outerTrim.position.set(0, -0.04, 0.64);
    grilleGroup.add(outerTrim);
    root.add(grilleGroup);

    // Top Weighted Brass Dial
    var dialGroup = new THREE.Group();
    dialGroup.position.set(0.68, 1.15, 0.16);
    dialGroup.add(new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.25, 0.04, 40), darkCoreMat));
    var dialKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.16, 48), brassMat);
    dialKnob.position.y = 0.09;
    dialGroup.add(dialKnob);
    var indicator = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.02, 0.12), darkCoreMat);
    indicator.position.set(0, 0.175, 0.06);
    dialGroup.add(indicator);
    root.add(dialGroup);

    // Contact Shadow
    var shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.9, 3.3),
      new THREE.MeshBasicMaterial({ map: createShadowTexture(), transparent: true, depthWrite: false })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.44;
    root.add(shadowPlane);

    return {
      root: root,
      parts: { baseGroup: baseGroup, chassisGroup: chassisGroup, driverGroup: driverGroup, grilleGroup: grilleGroup, dialGroup: dialGroup },
      materials: { bodyMat: bodyMat, baseMat: baseMat, grilleMat: grilleMat, brassMat: brassMat }
    };
  }
  var texCache = {};

  function createVinylGrooveTex() {
    if (texCache.vinyl) return texCache.vinyl;
    var c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    var ctx = c.getContext("2d");
    ctx.fillStyle = "#161514";
    ctx.fillRect(0, 0, 512, 512);
    for (var r = 82; r < 248; r += 2) {
      var shade = r % 6 === 0 ? 48 : 24;
      ctx.strokeStyle = "rgb(" + shade + "," + shade + "," + shade + ")";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(256, 256, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Center terracotta record label
    ctx.fillStyle = "#c4512d";
    ctx.beginPath();
    ctx.arc(256, 256, 72, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f4efe6";
    ctx.beginPath();
    ctx.arc(256, 256, 16, 0, Math.PI * 2);
    ctx.fill();
    var tex = new THREE.CanvasTexture(c);
    texCache.vinyl = tex;
    return tex;
  }

function buildTurntableRig() {
    var root = new THREE.Group();
    var brushedTex = createBrushedMetalTex();
    var vinylTex = createVinylGrooveTex();

    var walnutMat = new THREE.MeshStandardMaterial({
      color: 0x4b382a,
      roughness: 0.48,
      metalness: 0.08,
      bumpMap: brushedTex,
      bumpScale: 0.012
    });
    var aluMat = new THREE.MeshStandardMaterial({
      color: 0xd8d3ca,
      roughness: 0.26,
      metalness: 0.88,
      bumpMap: brushedTex,
      bumpScale: 0.005,
      envMapIntensity: 1.35
    });
    var brassMat = new THREE.MeshStandardMaterial({
      color: 0xc29e5f,
      roughness: 0.2,
      metalness: 0.95,
      envMapIntensity: 1.5
    });
    var vinylMat = new THREE.MeshStandardMaterial({
      map: vinylTex,
      roughness: 0.24,
      metalness: 0.18,
      envMapIntensity: 1.2
    });

    // Plinth
    var plinth = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.34, 2.45), walnutMat);
    plinth.position.y = -0.18;
    root.add(plinth);

    // Top brushed aluminum sub-plate
    var topPlate = new THREE.Mesh(new THREE.BoxGeometry(3.04, 0.05, 2.28), aluMat);
    topPlate.position.y = 0.015;
    root.add(topPlate);

    // Spinning Platter + Micro-Grooved Vinyl LP
    var platterGroup = new THREE.Group();
    platterGroup.position.set(-0.28, 0.12, 0);
    var platter = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 1.0, 0.14, 64), aluMat);
    platterGroup.add(platter);
    var vinyl = new THREE.Mesh(new THREE.CylinderGeometry(0.94, 0.94, 0.025, 64), vinylMat);
    vinyl.position.y = 0.085;
    platterGroup.add(vinyl);
    var spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.14, 20), brassMat);
    spindle.position.y = 0.14;
    platterGroup.add(spindle);
    root.add(platterGroup);

    // Brass Tonearm Assembly
    var armBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.14, 32), brassMat);
    armBase.position.set(1.08, 0.1, -0.68);
    root.add(armBase);

    var armGroup = new THREE.Group();
    armGroup.position.set(1.08, 0.24, -0.68);
    var armTube = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.55, 18), brassMat);
    armTube.rotation.x = Math.PI / 2;
    armTube.position.z = 0.62;
    armGroup.add(armTube);

    var counterweight = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.18, 28), aluMat);
    counterweight.rotation.x = Math.PI / 2;
    counterweight.position.z = -0.18;
    armGroup.add(counterweight);

    var headshell = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.2), aluMat);
    headshell.position.set(-0.08, -0.02, 1.38);
    headshell.rotation.y = 0.35;
    armGroup.add(headshell);
    armGroup.rotation.y = -0.36;
    root.add(armGroup);

    // Speed selector dial
    var speedDial = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 28), brassMat);
    speedDial.position.set(1.12, 0.08, 0.78);
    root.add(speedDial);

    var shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 3.6),
      new THREE.MeshBasicMaterial({ map: createShadowTexture(), transparent: true, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.4;
    root.add(shadow);

    return { root: root, platterGroup: platterGroup, armGroup: armGroup };
  }
    function buildVesselsRig() {
    var root = new THREE.Group();
    var travTex = createTravertineTex();
    var terraMat = new THREE.MeshStandardMaterial({ color: 0xb94f2d, roughness: 0.82, metalness: 0.05, bumpMap: travTex, bumpScale: 0.01 });
    var sandMat = new THREE.MeshStandardMaterial({ color: 0xdccfb9, roughness: 0.86, metalness: 0.02, bumpMap: travTex, bumpScale: 0.012 });

    var slab = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 1.6), sandMat);
    slab.position.y = -0.85;
    root.add(slab);

    var pts1 = [new THREE.Vector2(0.01, 0), new THREE.Vector2(0.42, 0), new THREE.Vector2(0.56, 0.65), new THREE.Vector2(0.32, 1.45), new THREE.Vector2(0.24, 1.65)];
    var vase1 = new THREE.Mesh(new THREE.LatheGeometry(pts1, 44), terraMat);
    vase1.position.set(-0.48, -0.77, 0.08);
    root.add(vase1);

    var pts2 = [new THREE.Vector2(0.01, 0), new THREE.Vector2(0.46, 0), new THREE.Vector2(0.54, 0.45), new THREE.Vector2(0.42, 0.95), new THREE.Vector2(0.22, 1.05)];
    var vase2 = new THREE.Mesh(new THREE.LatheGeometry(pts2, 44), sandMat);
    vase2.position.set(0.52, -0.77, -0.12);
    root.add(vase2);

    return { root: root };
  }
    function initCollectionHero() {
    var canvas = document.getElementById("collectionHeroCanvas");
    if (!canvas) return;
    var stage = canvas.parentElement;
    var renderer = createRenderer(canvas, true);
    var scene = new THREE.Scene();
    scene.environment = getStudioEnv(renderer, true);
    var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0.3, 2.35, 4.65);
    camera.lookAt(0, -0.05, 0);
    setupLights(scene, true);

    var rig = buildTurntableRig();
    scene.add(rig.root);

    var state = {
      isDragging: false, prevX: 0, prevY: 0,
      targetRotY: -0.32, targetRotX: 0.05, currentRotY: -0.32, currentRotX: 0.05,
      spinning: true, rpm: 33
    };
    bindPointerOrbit(stage, state);

    var spinBtn = document.getElementById("turntableSpinBtn");
    if (spinBtn) {
      spinBtn.addEventListener("click", function () {
        state.spinning = !state.spinning;
        spinBtn.textContent = state.spinning ? "Platter: Spinning" : "Platter: Paused";
      });
    }
    var rpmBtn = document.getElementById("turntableRpmBtn");
    if (rpmBtn) {
      rpmBtn.addEventListener("click", function () {
        state.rpm = state.rpm === 33 ? 45 : 33;
        rpmBtn.textContent = "Speed: " + state.rpm + " RPM";
      });
    }

    function resize() {
      var r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      var k = camera.aspect < 1.1 ? (1.1 / Math.max(0.72, camera.aspect)) : 1;
      camera.position.set(0.3 * k, 2.35 * (1 + (k - 1) * 0.35), 4.65 * k);
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    (function tick() {
      requestAnimationFrame(tick);
      if (!state.isDragging) state.targetRotY += 0.0012;
      state.currentRotY += (state.targetRotY - state.currentRotY) * 0.08;
      state.currentRotX += (state.targetRotX - state.currentRotX) * 0.08;
      rig.root.rotation.y = state.currentRotY;
      rig.root.rotation.x = state.currentRotX;
      if (state.spinning) {
        rig.platterGroup.rotation.y -= state.rpm === 45 ? 0.032 : 0.022;
      }
      renderer.render(scene, camera);
    })();
  }
    Halden.mountCard3D = function (canvasEl, modelType, finishKey) {
    if (!canvasEl || canvasEl.dataset.mounted) return;
    canvasEl.dataset.mounted = "1";
    var wrap = canvasEl.parentElement;
    var renderer = createRenderer(canvasEl, false);
    var scene = new THREE.Scene();
    scene.environment = getStudioEnv(renderer, false);
    var camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0.3, modelType === "t02" ? 2.1 : 0.45, modelType === "t02" ? 4.4 : 4.8);
    camera.lookAt(0, -0.1, 0);
    setupLights(scene, false);

    var rig;
    if (modelType === "t02") rig = buildTurntableRig();
    else if (modelType === "c04") rig = buildVesselsRig();
    else rig = buildMonolithRig(finishKey || "sand");

    scene.add(rig.root);

    function resize() {
      var r = wrap.getBoundingClientRect();
      if (!r.width || !r.height) return;
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      var baseZ = modelType === "t02" ? 4.4 : 4.8;
      var k = camera.aspect < 1.05 ? (1.05 / Math.max(0.72, camera.aspect)) : 1;
      camera.position.z = baseZ * k;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    (function tick() {
      if (!document.body.contains(canvasEl)) return;
      requestAnimationFrame(tick);
      rig.root.rotation.y += 0.0055;
      if (rig.platterGroup) rig.platterGroup.rotation.y -= 0.02;
      renderer.render(scene, camera);
    })();
  };
    Halden.initPage3D = function () { initCollectionHero(); };
  }

  function initEngravePreview() {
    var engraveInput = document.getElementById("engraveInput"), engravePreview = document.getElementById("engravePreview");
    if (engraveInput && engravePreview) {
      engraveInput.addEventListener("input", function () {
        engravePreview.textContent = engraveInput.value.trim().toUpperCase() || "EDITION 04 — COPENHAGEN";
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    Halden.runPreloader(function () { Halden.playHeroReveal(); });
    try { if (Halden.initPage3D) Halden.initPage3D(); } catch (e) { console.error(e); }
    try { Halden.initStore(); } catch (e) { console.error(e); }
    try { Halden.initSharedMotionAndShell(); initEngravePreview(); } catch (e) { console.error(e); }
  });
})(window.Halden);
