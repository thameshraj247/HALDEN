/* HALDEN STUDIO — ENGINEERING Page Bundle (Standalone) */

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
    label: "Forest Green / Brushed Brass",
    bodyHex: "#263E35",
    grilleHex: "#C9B89D",
    accentHex: "#C5A46D",
    knobHex: "#B89656",
    baseHex: "#DDD0BC",
    roughness: 0.34,
    metalness: 0.16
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
    if (typeof Halden.startHeroBuild === "function") Halden.startHeroBuild();
    if (typeof gsap === "undefined") return;
    var tl = gsap.timeline({ defaults: { overwrite: "auto" } });
    var header = document.getElementById("siteHeader");
    if (header) tl.fromTo(header, { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, ease: "power3.out", clearProps: "transform" }, 0);
    var lines = document.querySelectorAll(".hero-line");
    if (lines.length) tl.fromTo(lines, { yPercent: 115 }, { yPercent: 0, duration: 1.05, stagger: 0.11, ease: "power4.out", clearProps: "transform" }, 0.04);
    var heroMeta = document.querySelectorAll(".hero__meta-row, .page-hero__lead, .eng-controls-box, .hero__cta-row, .page-hero__copy > :not(h1)");
    if (heroMeta.length) tl.fromTo(heroMeta, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity" }, 0.14);
    var stage = document.querySelector("#heroStage, .page-hero__stage");
    if (stage) tl.fromTo(stage, { scale: 0.93, y: 26, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 1.05, ease: "power3.out", clearProps: "transform,opacity" }, 0.06);
    var pillars = document.querySelectorAll(".hero-pillar");
    if (pillars.length) tl.fromTo(pillars, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: "power2.out", clearProps: "transform,opacity" }, 0.34);
    var rail = document.getElementById("engSectionRail");
    if (rail) tl.fromTo(rail, { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity" }, 0.35);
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

    var progressWrap = document.getElementById("engScrollProgress");
    function updateScrollProgress() {
      if (!progressWrap) return;
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var pct = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      progressWrap.style.setProperty("--eng-scroll-pct", pct.toFixed(4));
    }
    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    if (Halden.lenis) Halden.lenis.on("scroll", updateScrollProgress);

    var railBtns = Array.prototype.slice.call(document.querySelectorAll(".eng-rail-btn[data-scroll-target]"));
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

      document.querySelectorAll("[data-eng-section]").forEach(function (sec) {
        var sid = sec.getAttribute("data-eng-section");
        ScrollTrigger.create({
          trigger: sec,
          start: "top 48%",
          end: "bottom 48%",
          onEnter: function () { setActiveRail(sid); },
          onEnterBack: function () { setActiveRail(sid); }
        });
      });

      if (!reduced) {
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
        document.querySelectorAll(".charter-metric").forEach(function (card, idx) {
          gsap.from(card, {
            y: 26, opacity: 0, scale: 0.96, duration: 0.72, delay: idx * 0.08, ease: "power3.out", clearProps: "transform,opacity",
            scrollTrigger: { trigger: ".charter-metrics", start: "top 84%", once: true }
          });
        });
        document.querySelectorAll(".eng-turntable-stage, .wave-lab-card, .amp-stage-box, .about-cta-card").forEach(function (card) {
          gsap.fromTo(card, { y: 14 }, {
            y: -14, ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.8 }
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
  var ANATOMY_LABELS = [
    { label: "STAGE 01 — OPEN-BACK GRILLE", metric: "ACOUSTIC PASS: 98.4%" },
    { label: "STAGE 02 — 98MM PLANAR STATOR", metric: "THD: < 0.03% @ 1KHZ" },
    { label: "STAGE 03 — CNC CUP & ENCODER", metric: "CHASSIS: 6061 BILLET" }
  ];

  if (typeof THREE !== "undefined") {
    
  function linearColor(hex) {
    return new THREE.Color(hex).convertSRGBToLinear();
  }

  function getStudioEnv(renderer, isDark) {
    window._haldenEnvCache = window._haldenEnvCache || {};
    var key = isDark ? "dark" : "light";
    if (window._haldenEnvCache[key]) return window._haldenEnvCache[key];
    var pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    var envScene = new THREE.Scene();
    envScene.background = new THREE.Color(isDark ? 0x1e2521 : 0xece5d9);
    function panel(w, h, hex, mul, pos) {
      var m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(mul), side: THREE.DoubleSide })
      );
      m.position.set(pos[0], pos[1], pos[2]);
      m.lookAt(0, 0, 0);
      envScene.add(m);
    }
    panel(12, 8, 0xfff3e2, 4.2, [-4, 8.5, 4]);
    panel(5, 9, 0xffeed6, 3.0, [8.5, 2.5, 4.5]);
    panel(7, 6, 0xffe2b4, 2.8, [-2.4, 3.2, 9.5]);
    panel(5, 6, 0xf7d294, 2.1, [2.8, -0.6, 9.2]);
    panel(6, 8, 0xd8e0ea, 1.3, [-8.5, 1.8, -2]);
    panel(9, 4, 0xd4845a, 1.4, [1.5, 2.5, -8.5]);
    panel(3.5, 10, 0x141210, 1, [4.5, 1, 7.5]);
    panel(3.5, 10, 0x141210, 1, [-5.5, 1, 7]);
    var rt = pmrem.fromScene(envScene, 0.035);
    pmrem.dispose();
    window._haldenEnvCache[key] = rt.texture;
    return rt.texture;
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

  function createBrushedMetalTex() {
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

  function createWovenFabricTex() {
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

  function createTravertineTex() {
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
     Model 1: Exact Home Page M-01 Acoustic Monolith Rig (Explodable Cutaway)
     ------------------------------------------------------------------------ */
  function buildMonolithRig(initialFinishKey) {
    var palette = Halden.FINISH_PALETTES[initialFinishKey] || Halden.FINISH_PALETTES.sage;
    var root = new THREE.Group();
    var brushedTex = createBrushedMetalTex();
    var fabricTex = createWovenFabricTex();
    var travTex = createTravertineTex();

    var bodyMat = new THREE.MeshStandardMaterial({
      color: linearColor(palette.bodyHex),
      roughness: palette.roughness,
      metalness: palette.metalness,
      roughnessMap: brushedTex,
      bumpMap: brushedTex,
      bumpScale: 0.005,
      envMapIntensity: 0.92
    });

    var baseMat = new THREE.MeshStandardMaterial({
      color: linearColor(palette.baseHex),
      map: travTex,
      bumpMap: travTex,
      bumpScale: 0.02,
      roughness: 0.88,
      metalness: 0.02
    });

    var grilleMat = new THREE.MeshStandardMaterial({
      color: linearColor(palette.grilleHex),
      map: fabricTex,
      bumpMap: fabricTex,
      bumpScale: 0.068,
      roughness: 0.94,
      metalness: 0.02
    });

    var brassMat = new THREE.MeshStandardMaterial({
      color: linearColor(palette.accentHex),
      roughness: 0.24,
      metalness: 0.86,
      roughnessMap: brushedTex,
      bumpMap: brushedTex,
      bumpScale: 0.003,
      envMapIntensity: 1.55
    });

    var knobMat = new THREE.MeshStandardMaterial({
      color: linearColor(palette.knobHex || palette.accentHex),
      roughness: 0.25,
      metalness: 0.85,
      roughnessMap: brushedTex,
      bumpMap: brushedTex,
      bumpScale: 0.004,
      envMapIntensity: 1.65
    });

    var darkCoreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1b1816"),
      roughness: 0.52,
      metalness: 0.44
    });

    var copperCoilMat = new THREE.MeshStandardMaterial({
      color: linearColor("#c86438"),
      roughness: 0.24,
      metalness: 0.92,
      envMapIntensity: 1.4
    });

    // 1. Chamfered Roman Travertine Plinth + Brass Isolation Feet
    var baseGroup = new THREE.Group();
    var plinthGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(2.38, 1.4, 0.05), {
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
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    baseGroup.add(plinth);

    var footGeo = new THREE.CylinderGeometry(0.115, 0.13, 0.105, 32);
    [[-0.94, -0.46], [0.94, -0.46], [-0.94, 0.46], [0.94, 0.46]].forEach(function (pos) {
      var foot = new THREE.Mesh(footGeo, knobMat);
      foot.position.set(pos[0], -1.40, pos[1]);
      baseGroup.add(foot);
    });
    root.add(baseGroup);

    // 2. CNC Milled 6061 Aluminum Unibody Enclosure
    var chassisGroup = new THREE.Group();
    var bodyGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(2.26, 2.14, 0.24), {
      depth: 1.04,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 1,
      bevelSize: 0.06,
      bevelThickness: 0.06
    });
    bodyGeo.center();
    var bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    chassisGroup.add(bodyMesh);

    var backPlate = new THREE.Mesh(new THREE.BoxGeometry(1.74, 1.64, 0.06), darkCoreMat);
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

    // 3. Internal Driver, Surround & Copper Voice Coil (Exposed in Cutaway Mode)
    var driverGroup = new THREE.Group();
    var frameRing = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.055, 22, 64), darkCoreMat);
    frameRing.position.set(0, -0.02, 0.54);
    driverGroup.add(frameRing);

    var coneGeo = new THREE.ConeGeometry(0.72, 0.26, 54, 1, true);
    coneGeo.rotateX(-Math.PI / 2);
    var coneMesh = new THREE.Mesh(coneGeo, darkCoreMat);
    coneMesh.position.set(0, -0.02, 0.46);
    driverGroup.add(coneMesh);

    var coil = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.34, 36), copperCoilMat);
    coil.rotation.x = Math.PI / 2;
    coil.position.set(0, -0.02, 0.34);
    driverGroup.add(coil);

    var phasePlug = new THREE.Mesh(new THREE.SphereGeometry(0.14, 32, 24), brassMat);
    phasePlug.scale.set(1, 1, 1.35);
    phasePlug.position.set(0, -0.02, 0.56);
    driverGroup.add(phasePlug);

    var tweeterRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.028, 16, 48), brassMat);
    tweeterRing.position.set(0, 0.68, 0.56);
    driverGroup.add(tweeterRing);
    root.add(driverGroup);

    // 4. Recessed Shadow-Gap Bezel, Woven Linen Grille & Antique Gold Center Medallion
    var grilleGroup = new THREE.Group();
    var shadowBezel = new THREE.Mesh(new THREE.TorusGeometry(0.865, 0.022, 16, 72), darkCoreMat);
    shadowBezel.position.set(0, -0.02, 0.59);
    grilleGroup.add(shadowBezel);

    var grilleDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 0.05, 72), grilleMat);
    grilleDisc.rotation.x = Math.PI / 2;
    grilleDisc.position.set(0, -0.02, 0.61);
    grilleGroup.add(grilleDisc);

    var outerTrim = new THREE.Mesh(new THREE.TorusGeometry(0.848, 0.032, 24, 72), brassMat);
    outerTrim.position.set(0, -0.02, 0.632);
    grilleGroup.add(outerTrim);

    var phaseDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.182, 0.192, 0.042, 64), knobMat);
    phaseDisc.rotation.x = Math.PI / 2;
    phaseDisc.position.set(0, -0.02, 0.648);
    grilleGroup.add(phaseDisc);

    var phaseBevel = new THREE.Mesh(new THREE.TorusGeometry(0.179, 0.009, 16, 64), knobMat);
    phaseBevel.position.set(0, -0.02, 0.666);
    grilleGroup.add(phaseBevel);

    var plugCollar = new THREE.Mesh(
      new THREE.TorusGeometry(0.193, 0.006, 12, 64),
      new THREE.MeshStandardMaterial({ color: linearColor("#5c4322"), roughness: 0.42, metalness: 0.72 })
    );
    plugCollar.position.set(0, -0.02, 0.635);
    grilleGroup.add(plugCollar);
    root.add(grilleGroup);

    // 5. Knurled Antique Gold Rotary Volume Encoder (32 Machined Ribs)
    var dialGroup = new THREE.Group();
    dialGroup.position.set(0.66, 1.135, 0.16);
    dialGroup.add(new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.24, 0.036, 40), darkCoreMat));
    var dialKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.188, 0.188, 0.145, 48), knobMat);
    dialKnob.position.y = 0.088;
    dialGroup.add(dialKnob);

    var ribGeo = new THREE.BoxGeometry(0.01, 0.135, 0.012);
    for (var k = 0; k < 32; k++) {
      var ang = (k / 32) * Math.PI * 2;
      var rib = new THREE.Mesh(ribGeo, knobMat);
      rib.position.set(Math.sin(ang) * 0.188, 0.088, Math.cos(ang) * 0.188);
      rib.rotation.y = ang;
      dialGroup.add(rib);
    }

    var indicator = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.015, 0.11), darkCoreMat);
    indicator.position.set(0, 0.162, 0.055);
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
  /* Shared GLTF 2.0 + AnimationMixer Stage Loader */
  Halden._gltfStages = Halden._gltfStages || {};

  function loadGlbStage(url, opts) {
    if (typeof THREE.GLTFLoader !== "function") {
      if (opts.onFallback) opts.onFallback(new Error("GLTFLoader unavailable"));
      return;
    }
    var loader = new THREE.GLTFLoader();
    loader.load(url, function (gltf) {
      var wrapper = new THREE.Group();
      var meshMaterials = [];
      gltf.scene.traverse(function (o) {
        if (o.isMesh) {
          o.castShadow = true;
          o.receiveShadow = true;
          if (o.material) {
            var mats = Array.isArray(o.material) ? o.material : [o.material];
            mats.forEach(function (m) {
              if (meshMaterials.indexOf(m) === -1) meshMaterials.push(m);
            });
          }
        }
      });
      wrapper.add(gltf.scene);

      if (opts.shadowPlane !== false) {
        var shadow = new THREE.Mesh(
          new THREE.PlaneGeometry(opts.shadowW || 3.9, opts.shadowH || 3.3),
          new THREE.MeshBasicMaterial({ map: createShadowTexture(), transparent: true, depthWrite: false })
        );
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = opts.shadowY !== undefined ? opts.shadowY : -1.44;
        wrapper.add(shadow);
      }

      var mixer = new THREE.AnimationMixer(gltf.scene);
      var clips = {};
      (gltf.animations || []).forEach(function (clip) {
        clips[clip.name] = clip;
      });
      opts.onReady({
        url: url,
        gltf: gltf,
        root: wrapper,
        scene: gltf.scene,
        mixer: mixer,
        clips: clips,
        meshMaterials: meshMaterials
      });
    }, undefined, function (err) {
      console.warn("GLB load fallback for " + url + ":", err);
      if (opts.onFallback) opts.onFallback(err);
    });
  }

  function scrubClipAt(action, normTime) {
    if (!action) return;
    var dur = action.getClip().duration || 1;
    action.time = THREE.MathUtils.clamp(normTime, 0, 0.998) * dur;
  }

  function easeOutCubic(t) {
    var inv = 1 - Math.max(0, Math.min(1, t));
    return 1 - inv * inv * inv;
  }

  function segProgress(p, start, end) {
    if (p <= start) return 0;
    if (p >= end) return 1;
    return easeOutCubic((p - start) / (end - start));
  }

  function onStageVisible(el, cb) {
    if (!el || typeof IntersectionObserver === "undefined") { cb(); return; }
    var triggered = false;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!triggered && entry.isIntersecting) {
          triggered = true;
          obs.disconnect();
          cb();
        }
      });
    }, { threshold: 0.22 });
    obs.observe(el);
  }

  function initEngineeringHero() {
    var canvas = document.getElementById("engHeroCanvas");
    if (!canvas) return;
    var stage = canvas.parentElement;
    var renderer = createRenderer(canvas, true);
    var scene = new THREE.Scene();
    scene.environment = getStudioEnv(renderer, true);
    var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0.55, 0.25, 6.2);
    camera.lookAt(0, -0.18, 0.1);
    setupLights(scene, true);

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var hudStatus = document.getElementById("engHeroHudStatus");
    var state = {
      isDragging: false, prevX: 0, prevY: 0,
      targetRotY: -0.44, targetRotX: 0.12, currentRotY: -0.82, currentRotX: 0.22,
      explodeFactor: 0.36, currentExplode: 0.36, isWire: false
    };
    bindPointerOrbit(stage, state);

    var build = {
      requested: false,
      active: false,
      progress: reduced ? 1 : 0,
      duration: 2.35
    };

    var activeRoot = null;
    var activeMixer = null;
    var explodeAction = null;
    var parts = {};
    var wireMaterials = [];
    var fallbackRig = null;

    function updateHudStep(p) {
      if (!hudStatus) return;
      if (p >= 1) { hudStatus.textContent = "Cutaway Telemetry — Live"; return; }
      if (p < 0.22) hudStatus.textContent = "Assembling 01/05 · Travertine";
      else if (p < 0.45) hudStatus.textContent = "Assembling 02/05 · 6061 Frame";
      else if (p < 0.66) hudStatus.textContent = "Assembling 03/05 · 98mm Planar";
      else if (p < 0.84) hudStatus.textContent = "Assembling 04/05 · Brass Encoder";
      else hudStatus.textContent = "Assembling 05/05 · Perforated Grille";
    }

    function applyWireframe() {
      wireMaterials.forEach(function (m) { m.wireframe = state.isWire; });
      if (fallbackRig) {
        fallbackRig.materials.bodyMat.wireframe = state.isWire;
        fallbackRig.materials.grilleMat.wireframe = state.isWire;
      }
    }

    function wrapInPivot(obj) {
      if (!obj || !obj.parent) return null;
      var p = new THREE.Group();
      p.name = obj.name + "_Pivot";
      obj.parent.add(p);
      p.add(obj);
      return p;
    }

    function heroCamDist(base) {
      var a = camera.aspect || 1;
      return a < 1.15 ? base * (1.20 / Math.max(0.70, a)) : base;
    }

    function applyHeroBuildOffsets(p) {
      if (p >= 1) {
        ["base", "chassis", "driver", "dial", "grille"].forEach(function (k) {
          if (parts[k]) {
            parts[k].position.set(0, 0, 0);
            parts[k].rotation.set(0, 0, 0);
            parts[k].scale.setScalar(1);
          }
        });
        camera.position.z = heroCamDist(6.75);
        return;
      }
      var s1 = segProgress(p, 0.00, 0.30);
      var s2 = segProgress(p, 0.20, 0.52);
      var s3 = segProgress(p, 0.42, 0.72);
      var s4 = segProgress(p, 0.60, 0.86);
      var s5 = segProgress(p, 0.74, 1.00);

      if (parts.base) {
        parts.base.position.set(0, -(1 - s1) * 0.68, 0);
        parts.base.scale.setScalar(0.75 + 0.25 * s1);
      }
      if (parts.chassis) {
        parts.chassis.position.set(0, (1 - s2) * 1.15, 0);
        parts.chassis.scale.setScalar(0.84 + 0.16 * s2);
      }
      if (parts.driver) {
        parts.driver.position.set(0, 0, (1 - s3) * 1.05);
        parts.driver.scale.setScalar(0.76 + 0.24 * s3);
      }
      if (parts.dial) {
        parts.dial.position.set(0, (1 - s4) * 0.88, 0);
        parts.dial.rotation.set(0, (1 - s4) * Math.PI * 1.5, 0);
        parts.dial.scale.setScalar(0.68 + 0.32 * s4);
      }
      if (parts.grille) {
        parts.grille.position.set(0, 0, (1 - s5) * 1.18);
        parts.grille.scale.setScalar(0.80 + 0.20 * s5);
      }
      camera.position.z = heroCamDist(6.75 + (1 - easeOutCubic(p)) * 0.65);
    }

    function startBuild(resetProgress) {
      if (reduced) { build.progress = 1; build.active = false; updateHudStep(1); return; }
      if (resetProgress) {
        build.progress = 0;
        state.currentRotY = -0.82;
        state.currentRotX = 0.22;
      }
      build.requested = true;
      if (activeRoot) build.active = true;
      updateHudStep(build.progress);
    }

    Halden.startHeroBuild = function () { startBuild(false); };
    Halden.replayHeroBuild = function () {
      setExplodePercent(36);
      state.targetRotY = -0.44;
      state.targetRotX = 0.12;
      startBuild(true);
    };

    loadGlbStage("h01-engineering.glb", {
      shadowW: 3.4, shadowH: 2.8, shadowY: -1.44,
      onReady: function (res) {
        activeRoot = res.root;
        activeRoot.rotation.set(state.currentRotX, state.currentRotY, 0);
        scene.add(activeRoot);
        wireMaterials = res.meshMaterials;

        var grilleLeftNode = res.scene.getObjectByName("GrilleLeft");
        parts = {
          base: wrapInPivot(res.scene.getObjectByName("BaseGroup")),
          chassis: wrapInPivot(res.scene.getObjectByName("ChassisGroup")),
          driver: wrapInPivot(res.scene.getObjectByName("DriverGroup")),
          dial: wrapInPivot(res.scene.getObjectByName("DialGroup")),
          grille: wrapInPivot(res.scene.getObjectByName("GrilleGroup"))
        };

        activeMixer = new THREE.AnimationMixer(res.scene);
        if (res.clips["ExplodeSequence"]) {
          explodeAction = activeMixer.clipAction(res.clips["ExplodeSequence"]);
          explodeAction.setLoop(THREE.LoopOnce, 1);
          explodeAction.clampWhenFinished = true;
          explodeAction.play();
          explodeAction.timeScale = 0;
          scrubClipAt(explodeAction, state.currentExplode);
        }
        if (res.clips["IdleBreathing"]) {
          var idle = activeMixer.clipAction(res.clips["IdleBreathing"]);
          idle.setLoop(THREE.LoopRepeat, Infinity);
          idle.play();
        }
        activeMixer.update(0);
        applyHeroBuildOffsets(build.progress);
        applyWireframe();

        if (build.requested && build.progress < 1) build.active = true;

        Halden._gltfStages.hero = {
          url: res.url,
          clips: Object.keys(res.clips),
          getExplodeNorm: function () { return state.currentExplode; },
          getGrilleZ: function () { return grilleLeftNode ? Math.abs(grilleLeftNode.position.x) : 0; },
          getBuildProgress: function () { return build.progress; }
        };
      },
      onFallback: function () {
        fallbackRig = buildMonolithRig("sage");
        activeRoot = fallbackRig.root;
        scene.add(activeRoot);
        build.progress = 1;
        updateHudStep(1);
      }
    });

    var slider = document.getElementById("engExplodeSlider");
    var sliderVal = document.getElementById("engExplodeVal");
    var presetBtns = document.querySelectorAll(".eng-preset-btn[data-explode]");
    function setExplodePercent(pct) {
      var clamped = Math.max(0, Math.min(100, Number(pct) || 0));
      state.explodeFactor = clamped / 100;
      if (slider) slider.value = String(clamped);
      if (sliderVal) sliderVal.textContent = clamped + "%";
      presetBtns.forEach(function (b) {
        b.classList.toggle("is-active", Number(b.getAttribute("data-explode")) === clamped);
      });
    }
    if (slider) {
      slider.addEventListener("input", function () {
        build.progress = 1; build.active = false; updateHudStep(1);
        setExplodePercent(slider.value);
      });
    }
    presetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        build.progress = 1; build.active = false; updateHudStep(1);
        setExplodePercent(btn.getAttribute("data-explode"));
        if (Halden.playClick) Halden.playClick();
      });
    });

    var replayBtn = document.getElementById("engReplayBuild");
    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        Halden.replayHeroBuild();
        if (Halden.playClick) Halden.playClick();
      });
    }

    var wireBtn = document.getElementById("engWireToggle");
    if (wireBtn) {
      wireBtn.addEventListener("click", function () {
        state.isWire = !state.isWire;
        applyWireframe();
        wireBtn.setAttribute("aria-pressed", String(state.isWire));
        wireBtn.textContent = state.isWire ? "X-Ray Mesh: On" : "X-Ray Mesh: Off";
        if (Halden.playClick) Halden.playClick();
      });
    }

    function resize() {
      var r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      camera.position.set(0.55, 0.25, heroCamDist(6.2));
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    var clock = new THREE.Clock();
    (function tick() {
      requestAnimationFrame(tick);
      var dt = Math.min(clock.getDelta(), 0.05);
      if (build.active && build.progress < 1) {
        build.progress = Math.min(1, build.progress + dt / build.duration);
        updateHudStep(build.progress);
        if (build.progress >= 1) build.active = false;
      }

      if (!state.isDragging) state.targetRotY += build.progress < 1 ? 0.0024 : 0.0018;
      state.currentRotY += (state.targetRotY - state.currentRotY) * 0.08;
      state.currentRotX += (state.targetRotX - state.currentRotX) * 0.08;
      state.currentExplode += (state.explodeFactor - state.currentExplode) * 0.1;

      if (activeRoot) {
        activeRoot.rotation.y = state.currentRotY;
        activeRoot.rotation.x = state.currentRotX;
      }
      if (activeMixer) {
        scrubClipAt(explodeAction, state.currentExplode);
        activeMixer.update(dt);
        applyHeroBuildOffsets(build.progress);
      } else if (fallbackRig) {
        fallbackRig.parts.grilleGroup.position.z = state.currentExplode * 1.15;
        fallbackRig.parts.driverGroup.position.z = state.currentExplode * 0.54;
        fallbackRig.parts.dialGroup.position.y = 1.135 + state.currentExplode * 0.48;
        fallbackRig.parts.baseGroup.position.y = -state.currentExplode * 0.30;
      }
      renderer.render(scene, camera);
    })();
  }

  function initTurntableScene() {
    var canvas = document.getElementById("turntableCanvas");
    if (!canvas) return;
    var stage = canvas.parentElement;
    var renderer = createRenderer(canvas, true);
    var scene = new THREE.Scene();
    scene.environment = getStudioEnv(renderer, true);
    var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0.35, 2.55, 5.15);
    camera.lookAt(0, -0.08, 0);
    setupLights(scene, true);

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var state = {
      isDragging: false, prevX: 0, prevY: 0,
      targetRotY: -0.32, targetRotX: 0.06, currentRotY: -0.32, currentRotX: 0.06,
      buildActive: false, buildProgress: reduced ? 1 : 0
    };
    bindPointerOrbit(stage, state);
    onStageVisible(stage, function () { state.buildActive = true; });

    var activeRoot = null;
    var activeMixer = null;
    var spinAction = null;
    var platterPivot = null;
    var tonearmPivot = null;

    function wrapTurnPivot(obj) {
      if (!obj || !obj.parent) return null;
      var p = new THREE.Group();
      obj.parent.add(p);
      p.add(obj);
      return p;
    }

    loadGlbStage("t02-turntable.glb", {
      shadowW: 4.1, shadowH: 3.1, shadowY: -0.68,
      onReady: function (res) {
        activeRoot = res.root;
        activeRoot.rotation.set(state.currentRotX, state.currentRotY, 0);
        scene.add(activeRoot);
        platterPivot = wrapTurnPivot(res.scene.getObjectByName("PlatterGroup"));
        tonearmPivot = wrapTurnPivot(res.scene.getObjectByName("TonearmGroup"));
        activeMixer = new THREE.AnimationMixer(res.scene);
        if (res.clips["PlatterSpin"]) {
          spinAction = activeMixer.clipAction(res.clips["PlatterSpin"]);
          spinAction.setLoop(THREE.LoopRepeat, Infinity);
          spinAction.play();
        }
        Halden._gltfStages.turntable = {
          url: res.url,
          clips: Object.keys(res.clips)
        };
      }
    });

    function resize() {
      var r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      var k = camera.aspect < 1.1 ? (1.1 / Math.max(0.72, camera.aspect)) : 1;
      camera.position.set(0.35 * k, 2.55 * (1 + (k - 1) * 0.35), 5.15 * k);
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    var clock = new THREE.Clock();
    (function tick() {
      requestAnimationFrame(tick);
      var dt = Math.min(clock.getDelta(), 0.05);
      if (state.buildActive && state.buildProgress < 1) {
        state.buildProgress = Math.min(1, state.buildProgress + dt / 1.45);
      }
      if (!state.isDragging) state.targetRotY += 0.0011;
      state.currentRotY += (state.targetRotY - state.currentRotY) * 0.07;
      state.currentRotX += (state.targetRotX - state.currentRotX) * 0.07;
      if (activeRoot) {
        activeRoot.rotation.y = state.currentRotY;
        activeRoot.rotation.x = state.currentRotX;
      }
      if (activeMixer) {
        if (spinAction) spinAction.timeScale = 0.2 + 0.8 * easeOutCubic(state.buildProgress);
        activeMixer.update(dt);
        if (state.buildProgress < 1) {
          var sP = segProgress(state.buildProgress, 0.0, 0.7);
          var sT = segProgress(state.buildProgress, 0.3, 1.0);
          if (platterPivot) { platterPivot.position.set(0, (1 - sP) * 0.78, 0); platterPivot.scale.setScalar(0.84 + 0.16 * sP); }
          if (tonearmPivot) { tonearmPivot.position.set(0, (1 - sT) * 0.62, 0); }
        } else {
          if (platterPivot) { platterPivot.position.set(0, 0, 0); platterPivot.scale.setScalar(1); }
          if (tonearmPivot) { tonearmPivot.position.set(0, 0, 0); }
        }
      }
      renderer.render(scene, camera);
    })();
  }

  function initAnatomyScene() {
    var canvas = document.getElementById("anatomyCanvas");
    if (!canvas) return null;
    var container = canvas.parentElement;
    var renderer = createRenderer(canvas, true);
    var scene = new THREE.Scene();
    scene.environment = getStudioEnv(renderer, true);
    var camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0.65, 0.28, 6.25);
    camera.lookAt(0, -0.18, 0.1);
    setupLights(scene, true);

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var stageState = {
      isDragging: false, prevX: 0, prevY: 0,
      targetRotY: -0.44, targetRotX: 0.12,
      currentRotY: -0.74, currentRotX: 0.18,
      targetExplode: 0.28, currentExplode: reduced ? 0.28 : 0.02
    };
    bindPointerOrbit(container, stageState);

    var activeRoot = null;
    var activeMixer = null;
    var explodeAction = null;
    var fallbackRig = null;

    loadGlbStage("h01-engineering.glb", {
      shadowW: 3.4, shadowH: 2.8, shadowY: -1.44,
      onReady: function (res) {
        activeRoot = res.root;
        activeRoot.rotation.set(stageState.currentRotX, stageState.currentRotY, 0);
        scene.add(activeRoot);
        activeMixer = res.mixer;
        if (res.clips["ExplodeSequence"]) {
          explodeAction = activeMixer.clipAction(res.clips["ExplodeSequence"]);
          explodeAction.setLoop(THREE.LoopOnce, 1);
          explodeAction.clampWhenFinished = true;
          explodeAction.play();
          explodeAction.timeScale = 0;
          scrubClipAt(explodeAction, stageState.currentExplode);
        }
        if (res.clips["IdleBreathing"]) {
          var idle = activeMixer.clipAction(res.clips["IdleBreathing"]);
          idle.setLoop(THREE.LoopRepeat, Infinity);
          idle.play();
        }
        activeMixer.update(0);
        Halden._gltfStages.anatomy = {
          url: res.url,
          clips: Object.keys(res.clips)
        };
      },
      onFallback: function () {
        fallbackRig = buildMonolithRig("sage");
        activeRoot = fallbackRig.root;
        scene.add(activeRoot);
      }
    });

    function resize() {
      var r = container.getBoundingClientRect();
      if (!r.width || !r.height) return;
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      var k = camera.aspect < 1.1 ? (1.1 / Math.max(0.72, camera.aspect)) : 1;
      camera.position.z = 6.25 * k;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    var clock = new THREE.Clock();
    (function animate() {
      requestAnimationFrame(animate);
      var dt = Math.min(clock.getDelta(), 0.05);
      stageState.currentRotY += (stageState.targetRotY - stageState.currentRotY) * 0.07;
      stageState.currentRotX += (stageState.targetRotX - stageState.currentRotX) * 0.07;
      stageState.currentExplode += (stageState.targetExplode - stageState.currentExplode) * 0.08;
      if (activeRoot) {
        activeRoot.rotation.y = stageState.currentRotY;
        activeRoot.rotation.x = stageState.currentRotX;
      }
      if (activeMixer) {
        scrubClipAt(explodeAction, stageState.currentExplode);
        activeMixer.update(dt);
      } else if (fallbackRig) {
        fallbackRig.parts.grilleGroup.position.z = stageState.currentExplode * 1.15;
        fallbackRig.parts.driverGroup.position.z = stageState.currentExplode * 0.54;
        fallbackRig.parts.dialGroup.position.y = 1.135 + stageState.currentExplode * 0.48;
        fallbackRig.parts.baseGroup.position.y = -stageState.currentExplode * 0.30;
      }
      renderer.render(scene, camera);
    })();

    return {
      setChapter: function (idx) {
        if (idx === 0) {
          stageState.targetRotY = -0.42; stageState.targetRotX = 0.10; stageState.targetExplode = 0.28;
        } else if (idx === 1) {
          stageState.targetRotY = 0.54; stageState.targetRotX = 0.14; stageState.targetExplode = 0.86;
        } else {
          stageState.targetRotY = -0.72; stageState.targetRotX = 0.30; stageState.targetExplode = 0.52;
        }
      }
    };
  }

  function initClassAbStage() {
    var canvas = document.getElementById("ampStageCanvas");
    if (!canvas) return;
    var stage = canvas.parentElement;
    var renderer = createRenderer(canvas, true);
    var scene = new THREE.Scene();
    scene.environment = getStudioEnv(renderer, true);
    var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0.35, 1.95, 4.25);
    camera.lookAt(0, 0.04, 0);
    setupLights(scene, true);

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var state = {
      isDragging: false, prevX: 0, prevY: 0,
      targetRotY: 0.26, targetRotX: 0.04, currentRotY: 0.26, currentRotX: 0.04,
      buildActive: false, buildProgress: reduced ? 1 : 0
    };
    bindPointerOrbit(stage, state);
    onStageVisible(stage, function () { state.buildActive = true; });

    var activeRoot = null;
    var activeMixer = null;
    var ampParts = {};

    function wrapAmpPivot(obj) {
      if (!obj || !obj.parent) return null;
      var p = new THREE.Group();
      obj.parent.add(p);
      p.add(obj);
      return p;
    }

    loadGlbStage("classab-stage.glb", {
      shadowW: 4.0, shadowH: 2.8, shadowY: -0.45,
      onReady: function (res) {
        activeRoot = res.root;
        activeRoot.rotation.set(state.currentRotX, state.currentRotY, 0);
        scene.add(activeRoot);
        ampParts = {
          toroidL: wrapAmpPivot(res.scene.getObjectByName("ToroidLeft")),
          toroidR: wrapAmpPivot(res.scene.getObjectByName("ToroidRight")),
          capBank: wrapAmpPivot(res.scene.getObjectByName("CapBank")),
          bias: wrapAmpPivot(res.scene.getObjectByName("BiasLEDs"))
        };
        activeMixer = new THREE.AnimationMixer(res.scene);
        if (res.clips["SignalPulse"]) {
          var pulse = activeMixer.clipAction(res.clips["SignalPulse"]);
          pulse.setLoop(THREE.LoopRepeat, Infinity);
          pulse.play();
        }
        Halden._gltfStages.ampStage = {
          url: res.url,
          clips: Object.keys(res.clips)
        };
      }
    });

    function resize() {
      var r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      var k = camera.aspect < 1.1 ? (1.1 / Math.max(0.72, camera.aspect)) : 1;
      camera.position.set(0.35 * k, 1.95 * (1 + (k - 1) * 0.35), 4.25 * k);
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    var clock = new THREE.Clock();
    (function tick() {
      requestAnimationFrame(tick);
      var dt = Math.min(clock.getDelta(), 0.05);
      if (state.buildActive && state.buildProgress < 1) {
        state.buildProgress = Math.min(1, state.buildProgress + dt / 1.45);
      }
      if (!state.isDragging) state.targetRotY += 0.0014;
      state.currentRotY += (state.targetRotY - state.currentRotY) * 0.07;
      state.currentRotX += (state.targetRotX - state.currentRotX) * 0.07;
      if (activeRoot) {
        activeRoot.rotation.y = state.currentRotY;
        activeRoot.rotation.x = state.currentRotX;
      }
      if (activeMixer) {
        activeMixer.update(dt);
        if (state.buildProgress < 1) {
          var tl = segProgress(state.buildProgress, 0.0, 0.45);
          var tr = segProgress(state.buildProgress, 0.18, 0.65);
          var cb = segProgress(state.buildProgress, 0.36, 0.85);
          var bl = segProgress(state.buildProgress, 0.58, 1.0);
          if (ampParts.toroidL) { ampParts.toroidL.position.set(0, (1 - tl) * 0.88, 0); ampParts.toroidL.scale.setScalar(0.55 + 0.45 * tl); }
          if (ampParts.toroidR) { ampParts.toroidR.position.set(0, (1 - tr) * 0.88, 0); ampParts.toroidR.scale.setScalar(0.55 + 0.45 * tr); }
          if (ampParts.capBank) { ampParts.capBank.position.set(0, (1 - cb) * 0.78, 0); }
          if (ampParts.bias) { ampParts.bias.scale.setScalar(0.1 + 0.9 * bl); }
        } else {
          ["toroidL", "toroidR", "capBank", "bias"].forEach(function (k) {
            if (ampParts[k]) {
              ampParts[k].position.set(0, 0, 0);
              ampParts[k].scale.setScalar(1);
            }
          });
        }
      }
      renderer.render(scene, camera);
    })();
  }

  Halden.initPage3D = function () {
    initEngineeringHero();
    initTurntableScene();
    Halden.anatomy3D = initAnatomyScene();
    initClassAbStage();
  };
  }

  function setActiveChapter(index) {
    var cards = document.querySelectorAll(".chapter-card");
    var labelEl = document.getElementById("anatomyStageLabel"), metricEl = document.getElementById("anatomyStageMetric");
    cards.forEach(function (card, i) { card.classList.toggle("is-active", i === index); });
    if (ANATOMY_LABELS[index]) {
      if (labelEl) labelEl.textContent = ANATOMY_LABELS[index].label;
      if (metricEl) metricEl.textContent = ANATOMY_LABELS[index].metric;
    }
    if (Halden.anatomy3D) Halden.anatomy3D.setChapter(index);
  }

  function initFreqLab() {
    var freqCanvas = document.getElementById("freqChartCanvas");
    if (!freqCanvas) return;
    var fctx = freqCanvas.getContext("2d");
    var modeWeights = { nearfield: 1, loft: 0, vinyl: 0 };
    var targetMode = "nearfield";
    var phase = 0;

    function curveY(t, weights, wTime) {
      var nf = Math.sin(t * Math.PI) * 14 - Math.pow(t - 0.5, 2) * 28;
      var lf = Math.sin(t * Math.PI * 1.3) * 22 + (1 - t) * 18;
      var vn = Math.cos(t * Math.PI) * 18 + Math.sin(t * 6) * 6;
      var ripple = Math.sin(t * 14 - wTime) * 2.2 + Math.cos(t * 23 + wTime * 0.7) * 1.1;
      return nf * weights.nearfield + lf * weights.loft + vn * weights.vinyl + ripple;
    }

    function drawFrame() {
      requestAnimationFrame(drawFrame);
      phase += 0.035;
      modeWeights.nearfield += ((targetMode === "nearfield" ? 1 : 0) - modeWeights.nearfield) * 0.08;
      modeWeights.loft += ((targetMode === "loft" ? 1 : 0) - modeWeights.loft) * 0.08;
      modeWeights.vinyl += ((targetMode === "vinyl" ? 1 : 0) - modeWeights.vinyl) * 0.08;

      var w = freqCanvas.width = freqCanvas.offsetWidth;
      var h = freqCanvas.height = freqCanvas.offsetHeight;
      if (!w || !h) return;
      fctx.clearRect(0, 0, w, h);

      fctx.strokeStyle = "rgba(242,236,226,0.1)";
      fctx.lineWidth = 1;
      [0.25, 0.5, 0.75].forEach(function (r) {
        fctx.beginPath(); fctx.moveTo(0, h * r); fctx.lineTo(w, h * r); fctx.stroke();
      });
      [0.22, 0.52, 0.80].forEach(function (r) {
        fctx.beginPath(); fctx.moveTo(w * r, 0); fctx.lineTo(w * r, h); fctx.stroke();
      });

      // Harmonic secondary brass trace
      fctx.beginPath();
      fctx.strokeStyle = "rgba(197, 164, 109, 0.42)";
      fctx.lineWidth = 1.5;
      for (var x = 0; x <= w; x += 6) {
        var t = x / w;
        var y2 = h * 0.54 - curveY(t, modeWeights, phase * 1.4) * 0.55 + Math.cos(t * 10 + phase) * 5;
        if (x === 0) fctx.moveTo(x, y2); else fctx.lineTo(x, y2);
      }
      fctx.stroke();

      // Primary acoustic response curve + gradient fill
      var grad = fctx.createLinearGradient(0, h * 0.25, 0, h);
      grad.addColorStop(0, "rgba(196, 81, 45, 0.28)");
      grad.addColorStop(1, "rgba(196, 81, 45, 0.0)");

      fctx.beginPath();
      for (var xp = 0; xp <= w; xp += 4) {
        var tp = xp / w;
        var yp = h * 0.5 - curveY(tp, modeWeights, phase);
        if (xp === 0) fctx.moveTo(xp, yp); else fctx.lineTo(xp, yp);
      }
      fctx.strokeStyle = "#c4512d";
      fctx.lineWidth = 3;
      fctx.stroke();

      fctx.lineTo(w, h);
      fctx.lineTo(0, h);
      fctx.closePath();
      fctx.fillStyle = grad;
      fctx.fill();

      // Crossover marker pulse at 2.4 kHz (~0.56 width)
      var cx = w * 0.56;
      var cy = h * 0.5 - curveY(0.56, modeWeights, phase);
      fctx.beginPath();
      fctx.arc(cx, cy, 4.5 + Math.sin(phase * 2) * 1.2, 0, Math.PI * 2);
      fctx.fillStyle = "#f2ece2";
      fctx.fill();
      fctx.fillStyle = "rgba(242,236,226,0.72)";
      fctx.font = "10px monospace";
      fctx.fillText("2.4 kHz X-OVER", cx + 8, cy - 8);
    }

    drawFrame();
    document.querySelectorAll("[data-eq-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-eq-mode]").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        targetMode = btn.getAttribute("data-eq-mode") || "nearfield";
        if (Halden.playClick) Halden.playClick();
      });
    });
  }

  function initAnechoicSweep() {
    var canvas = document.getElementById("anechoicSweepCanvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var readout = document.getElementById("anechoicSweepReadout");
    var t = 0;

    function tick() {
      requestAnimationFrame(tick);
      t += 0.028;
      var w = canvas.width = canvas.offsetWidth;
      var h = canvas.height = canvas.offsetHeight;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(242,236,226,0.12)";
      ctx.lineWidth = 1;
      [0.25, 0.5, 0.75].forEach(function (r) {
        ctx.beginPath(); ctx.moveTo(0, h * r); ctx.lineTo(w, h * r); ctx.stroke();
      });

      // Harmonic spectrum bars
      var barCount = 32;
      var stepW = w / barCount;
      for (var i = 0; i < barCount; i++) {
        var norm = i / barCount;
        var amp = (0.35 + 0.5 * Math.sin(norm * 5 + t) * Math.cos(norm * 2 - t * 0.6)) * h * 0.42;
        var barH = Math.max(4, Math.abs(amp));
        ctx.fillStyle = "rgba(243, 200, 167, 0.24)";
        ctx.fillRect(i * stepW + 2, h - barH, Math.max(2, stepW - 5), barH);
      }

      // Swept-sine waveform
      ctx.beginPath();
      ctx.strokeStyle = "#f3c8a7";
      ctx.lineWidth = 2.2;
      for (var x = 0; x <= w; x += 3) {
        var u = x / w;
        var freq = 4 + u * 18;
        var env = Math.sin(u * Math.PI);
        var y = h * 0.48 - Math.sin(u * freq * 3.1 - t * 2.5) * env * h * 0.28;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      var sweepPos = (Math.sin(t * 0.55) * 0.5 + 0.5);
      var sweepX = sweepPos * w;
      ctx.strokeStyle = "rgba(196, 81, 45, 0.85)";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(sweepX, 0); ctx.lineTo(sweepX, h); ctx.stroke();

      if (readout) {
        var hz = Math.round(20 * Math.pow(1000, sweepPos));
        var hzLabel = hz >= 1000 ? (hz / 1000).toFixed(1) + " KHZ" : hz + " HZ";
        readout.textContent = "SWEEP " + hzLabel + " · THD 0.024%";
      }
    }
    tick();
  }

  document.addEventListener("DOMContentLoaded", function () {
    Halden.runPreloader(function () { Halden.playHeroReveal(); });
    try { if (Halden.initPage3D) Halden.initPage3D(); } catch (e) { console.error(e); }
    try { Halden.initStore(); } catch (e) { console.error(e); }
    try {
      Halden.initSharedMotionAndShell();
      document.querySelectorAll(".chapter-card").forEach(function (card, idx) {
        if (typeof ScrollTrigger !== "undefined") {
          ScrollTrigger.create({ trigger: card, start: "top 58%", end: "bottom 42%", onEnter: function () { setActiveChapter(idx); }, onEnterBack: function () { setActiveChapter(idx); } });
        }
        card.addEventListener("click", function () { setActiveChapter(idx); if (Halden.playClick) Halden.playClick(); });
      });
      initFreqLab();
      initAnechoicSweep();
    } catch (e) { console.error(e); }
  });
})(window.Halden);
