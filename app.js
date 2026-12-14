(() => {
  const PRODUCTS = window.SASYA_PRODUCTS || [];
  const PACKS = ["100g", "200g", "500g", "1kg"];
  const PHONE = "918790500278";
  const SHORT_LINK = "https://wa.me/message/ZLUVB4WNRL6A1";
  const cart = new Map();
  let activeFilter = "all";
  let searchTerm = "";
  let toastTimer;

  const $ = (selector, root=document) => root.querySelector(selector);
  const money = n => "₹" + Number(n).toLocaleString("en-IN");
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const categoryName = key => ({powders:"Powders",fruits:"Dehydrated fruits",vegetables:"Dehydrated vegetables",leaves:"Leaves & herbs",spices:"Spices & seasonings"}[key] || "SASYA collection");

  function renderProducts() {
    const filtered = PRODUCTS.filter(p => {
      const categoryMatch = activeFilter === "all" || p.category === activeFilter;
      const searchMatch = p.name.toLowerCase().includes(searchTerm);
      return categoryMatch && searchMatch;
    });
    $("#productCount").textContent = filtered.length;
    $("#productGrid").innerHTML = filtered.map(p => {
      const image = p.image
        ? `<img src="${p.image}" alt="${p.name} SASYA product pack" loading="lazy">`
        : `<div class="pack-placeholder"><span class="placeholder-leaf">✳</span><b>SASYA</b><small>THE NATURAL ESSENTIALS</small><i>${categoryName(p.category)}</i></div>`;
      const selectedPrice = p.prices["100g"];
      return `<article class="product-card" data-id="${p.id}" role="link" tabindex="0" aria-label="View ${p.name} product details">
        <div class="product-image">${image}<span class="product-tag">${p.image ? "SASYA ORIGINAL PACK" : categoryName(p.category)}</span></div>
        <div class="product-details">
          <small class="product-category">${categoryName(p.category)}</small>
          <h3><a class="product-title-link" href="product.html?id=${encodeURIComponent(p.id)}">${p.name}</a></h3>
          <a class="view-details-link" href="product.html?id=${encodeURIComponent(p.id)}">View product details <span>↗</span></a>
          <div class="price-line"><span>From</span><b>${money(selectedPrice)}</b></div>
          <label class="size-label" for="size-${p.id}">PACK SIZE</label>
          <div class="buy-row">
            <select id="size-${p.id}" class="size-select" aria-label="Choose pack size for ${p.name}">
              ${PACKS.map(size => `<option value="${size}">${size} · ${money(p.prices[size])}</option>`).join("")}
            </select>
            <button class="add-button" data-add="${p.id}">ADD <span>＋</span></button>
          </div>
          <div class="card-quantity" data-card-qty="${p.id}" hidden></div>
        </div>
      </article>`;
    }).join("");
    if (!filtered.length) $("#productGrid").innerHTML = `<div class="no-results">No products found. Try another search.</div>`;
    syncCardQuantities();
  }

  function addItem(productId, size) {
    const p = PRODUCTS.find(x => x.id === productId);
    if (!p) return;
    const key = `${productId}|${size}`;
    const existing = cart.get(key);
    if (existing) existing.qty += 1;
    else cart.set(key, {key, productId, name:p.name, size, price:p.prices[size], qty:1});
    renderCart();
    showToast(`${p.name} added to your cart`);
  }

  function changeQty(key, delta) {
    const item = cart.get(key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart.delete(key);
    renderCart();
  }

  function itemCount() {
    return [...cart.values()].reduce((sum, item) => sum + item.qty, 0);
  }
  function cartTotal() {
    return [...cart.values()].reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function syncCardQuantities() {
    document.querySelectorAll("[data-card-qty]").forEach(el => {
      const productId = el.dataset.cardQty;
      const productItems = [...cart.values()].filter(x => x.productId === productId);
      const totalQty = productItems.reduce((n, x) => n + x.qty, 0);
      el.hidden = totalQty === 0;
      el.innerHTML = totalQty ? `<span>${totalQty} in cart</span><button data-view-cart="${productId}">View cart ↗</button>` : "";
      const add = document.querySelector(`[data-add="${productId}"]`);
      if (add) add.textContent = totalQty ? "ADD MORE ＋" : "ADD ＋";
    });
  }

  function renderCart() {
    const count = itemCount();
    const total = cartTotal();
    $("#headerCartCount").textContent = count;
    $("#drawerCount").textContent = count;
    $("#summaryItems").textContent = `${count} item${count === 1 ? "" : "s"} · ${cart.size} selection${cart.size === 1 ? "" : "s"}`;
    $("#summaryTotal").textContent = money(total);
    $("#mobileCartText").textContent = count ? `${count} item${count === 1 ? "" : "s"} in your cart` : "Your cart is empty";
    $("#mobileCartTotal").textContent = money(total);
    $("#mobileCartBar").classList.toggle("has-items", count > 0);
    $("#cartItems").innerHTML = count ? [...cart.values()].map(item => `
      <div class="cart-line">
        <div class="cart-line-icon">✳</div>
        <div class="cart-line-info"><b>${item.name}</b><small>${item.size} · ${money(item.price)} each</small><strong>${money(item.price * item.qty)}</strong></div>
        <div class="qty-control">
          <button data-minus="${item.key}" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-plus="${item.key}" aria-label="Increase quantity">＋</button>
        </div>
        <button class="remove-item" data-remove="${item.key}" aria-label="Remove ${item.name}">×</button>
      </div>`).join("") : `<div class="empty-cart"><span>▣</span><h3>Your cart is waiting.</h3><p>Browse the SASYA collection and add the products you love.</p><button id="emptyBrowse">Explore products</button></div>`;
    $("#cartSummary").hidden = count === 0;
    syncCardQuantities();
  }

  function openCart() {
    $("#cartDrawer").classList.add("open");
    $("#drawerScrim").classList.add("open");
    $("#cartDrawer").setAttribute("aria-hidden","false");
    document.body.classList.add("cart-open");
  }
  function closeCart() {
    $("#cartDrawer").classList.remove("open");
    $("#drawerScrim").classList.remove("open");
    $("#cartDrawer").setAttribute("aria-hidden","true");
    document.body.classList.remove("cart-open");
  }

  function orderOnWhatsApp() {
    if (!cart.size) return;
    const lines = [...cart.values()];
    const count = itemCount();
    const total = cartTotal();
    const orderLines = lines.map((item, i) =>
      `${i+1}. ${item.name}\n   Pack: ${item.size} | Qty: ${item.qty} | Unit: ${money(item.price)} | Subtotal: ${money(item.price * item.qty)}`
    );
    const message = [
      "Hello SASYA Foods! I would like to place an order.",
      "",
      "MY ORDER",
      ...orderLines,
      "",
      `Total product selections: ${lines.length}`,
      `Total quantity: ${count} item(s)`,
      `Order total: ${money(total)}`,
      "",
      "Please confirm product availability, delivery charges and the next steps. Thank you!"
    ].join("\n");
    // Use the supplied WhatsApp business number so the complete cart message is prefilled.
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  // Product cards open their dedicated detail page when the image or card body is clicked.
  // Form controls and action buttons keep their own behaviour.
  function openProductDetails(card) {
    if (!card || !card.dataset.id) return;
    window.location.href = `product.html?id=${encodeURIComponent(card.dataset.id)}`;
  }

  $("#productGrid").addEventListener("click", e => {
    const add = e.target.closest("[data-add]");
    if (add) {
      const id = add.dataset.add;
      const size = $(`#size-${id}`).value;
      addItem(id, size);
      return;
    }
    const view = e.target.closest("[data-view-cart]");
    if (view) { openCart(); return; }
    if (e.target.closest("a, button, select, input, label")) return;
    openProductDetails(e.target.closest(".product-card"));
  });

  $("#productGrid").addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("product-card")) {
      e.preventDefault();
      openProductDetails(e.target);
    }
  });

  $("#cartItems").addEventListener("click", e => {
    const plus = e.target.closest("[data-plus]");
    const minus = e.target.closest("[data-minus]");
    const remove = e.target.closest("[data-remove]");
    if (plus) changeQty(plus.dataset.plus, 1);
    if (minus) changeQty(minus.dataset.minus, -1);
    if (remove) cart.delete(remove.dataset.remove), renderCart();
    if (e.target.id === "emptyBrowse") closeCart();
  });

  $("#filters").addEventListener("click", e => {
    const button = e.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach(x => x.classList.toggle("active", x === button));
    renderProducts();
  });
  $("#searchInput").addEventListener("input", e => {
    searchTerm = e.target.value.trim().toLowerCase();
    renderProducts();
  });
  document.querySelectorAll(".category-tile").forEach(tile => tile.addEventListener("click", () => {
    activeFilter = tile.dataset.category;
    document.querySelectorAll(".filter").forEach(x => x.classList.toggle("active", x.dataset.filter === activeFilter));
    renderProducts();
  }));

  $("#openCart").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closeCart);
  $("#drawerScrim").addEventListener("click", closeCart);
  $("#continueShopping").addEventListener("click", closeCart);
  $("#orderNow").addEventListener("click", orderOnWhatsApp);
  $("#mobileCartBar").addEventListener("click", openCart);
  $("#menuToggle").addEventListener("click", () => $("#mainNav").classList.toggle("open"));
  $("#mainNav").querySelectorAll("a").forEach(a => a.addEventListener("click", () => $("#mainNav").classList.remove("open")));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeCart(); });

  // Lightweight reveal-on-scroll animation; gracefully falls back to visible content.
  const revealTargets = document.querySelectorAll(
    ".categories .section-head, .category-grid, .shop .section-head, .shop-toolbar, .story-photo, .story-copy, .order-steps .section-head, .steps-grid, .contact"
  );
  revealTargets.forEach(el => el.classList.add("reveal-on-scroll"));
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12, rootMargin: "0px 0px -35px 0px"});
    revealTargets.forEach(el => revealObserver.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add("is-visible"));
  }

  $("#year").textContent = new Date().getFullYear();
  renderProducts();
  renderCart();
})();