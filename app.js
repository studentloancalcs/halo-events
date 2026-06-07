/* =====================================================================
   Halo Events — interactions, cart & animation
   ===================================================================== */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = (n) => "$" + n.toLocaleString("en-US");

  /* ---------- brand wiring ---------- */
  $("#logoImg").src = BRAND.logo;
  $("#footLogo").src = BRAND.logo;
  $("#bookLink").href = BRAND.bookUrl;
  $("#checkoutBtn").href = BRAND.bookUrl;
  const phone = $("#phoneLink");
  phone.textContent = "Call " + BRAND.phone;
  phone.href = "tel:" + BRAND.phone.replace(/[^\d]/g, "");
  const mail = $("#mailLink");
  mail.textContent = BRAND.email;
  mail.href = "mailto:" + BRAND.email;
  $("#areas").textContent = BRAND.areas;
  $("#yr").textContent = "2026";

  /* ---------- category marquee (duplicated for seamless loop) ---------- */
  const chipRail = $("#catChips");
  const railHtml = CATEGORIES.map((c) => `<span>${c.name}</span>`).join("");
  chipRail.innerHTML = railHtml + railHtml;

  /* ---------- filters ---------- */
  const filters = $("#filters");
  let active = "all";
  const allChips = [{ id: "all", name: "All Rentals" }, ...CATEGORIES];
  filters.innerHTML = allChips
    .map((c) => `<button class="chip${c.id === "all" ? " active" : ""}" data-cat="${c.id}">${c.name}</button>`)
    .join("");
  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    active = btn.dataset.cat;
    $$(".chip", filters).forEach((c) => c.classList.toggle("active", c === btn));
    renderGrid();
  });

  /* ---------- product grid ---------- */
  const grid = $("#grid");
  const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).tag || "";
  const catLabel = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || "";
  const PREVIEW = 2; // products shown per category on the default view

  const cardHTML = (p, i) => `
    <article class="card in" style="animation-delay:${(i % 8) * 60}ms">
      <div class="card__media">
        <span class="card__tag">${catName(p.cat)}</span>
        <img src="${p.img}" alt="${p.name}" loading="lazy"
             onerror="this.style.opacity=0;this.parentElement.style.background='radial-gradient(circle,#23233a,#0c0c16)'" />
      </div>
      <div class="card__body">
        <h3 class="card__name">${p.name}</h3>
        <div class="card__row">
          ${
            p.quote
              ? `<span class="card__price quote">Request Quote</span>`
              : `<span class="card__price">${money(p.price)} <small>/ night</small></span>`
          }
          <button class="add" data-id="${p.id}" aria-label="Add ${p.name} to cart">+</button>
        </div>
      </div>
    </article>`;

  function renderGrid() {
    if (active === "all") {
      // Default: a short preview from each category + "View all"
      grid.innerHTML = CATEGORIES.map((c) => {
        const items = PRODUCTS.filter((p) => p.cat === c.id);
        const preview = items.slice(0, PREVIEW);
        return `
          <div class="cat-block">
            <div class="cat-block__head">
              <h3>${c.name} <span class="cat-block__count">${items.length} items</span></h3>
              <button class="viewall" data-cat="${c.id}">View all ${c.name} →</button>
            </div>
            <div class="grid">${preview.map(cardHTML).join("")}</div>
          </div>`;
      }).join("");
    } else {
      // Single category: full list
      const list = PRODUCTS.filter((p) => p.cat === active);
      grid.innerHTML = `
        <div class="cat-head">
          <button class="viewall viewall--back" data-cat="all">← All rentals</button>
          <h3>${catLabel(active)} <span class="cat-block__count">${list.length} items</span></h3>
        </div>
        <div class="grid">${list.map(cardHTML).join("")}</div>`;
    }
  }

  function setCategory(cat) {
    active = cat;
    $$(".chip", filters).forEach((c) => c.classList.toggle("active", c.dataset.cat === cat));
    renderGrid();
  }
  renderGrid();

  grid.addEventListener("click", (e) => {
    const view = e.target.closest(".viewall");
    if (view) {
      setCategory(view.dataset.cat);
      $("#shop").scrollIntoView({ behavior: "smooth" });
      return;
    }
    const btn = e.target.closest(".add");
    if (!btn) return;
    flyToCart(btn);
    addToCart(btn.dataset.id);
  });

  /* ---------- services ---------- */
  $("#svcGrid").innerHTML = SERVICES.map(
    (s) => `
    <a class="svc" href="${BRAND.bookUrl}" target="_blank" rel="noopener">
      <img src="${s.img}" alt="${s.name}" loading="lazy" />
      <div class="svc__label">${s.name}<small>Request a quote →</small></div>
    </a>`
  ).join("");

  /* =====================================================================
     CART
     ===================================================================== */
  const CART_KEY = "halo_cart_v1";
  let cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  const save = () => localStorage.setItem(CART_KEY, JSON.stringify(cart));

  const cartEl = $("#cart");
  const overlay = $("#cartOverlay");
  const itemsEl = $("#cartItems");
  const countEl = $("#cartCount");
  const totalEl = $("#cartTotal");

  function openCart() { cartEl.classList.add("open"); overlay.classList.add("open"); }
  function closeCart() { cartEl.classList.remove("open"); overlay.classList.remove("open"); }
  $("#cartBtn").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeCart());

  function addToCart(id) {
    const prod = PRODUCTS.find((p) => p.id === id);
    if (!prod) return;
    const line = cart.find((l) => l.id === id);
    if (line) line.qty++;
    else cart.push({ id, qty: 1 });
    save();
    renderCart();
    bump();
    toast(`Added “${prod.name}”`);
  }

  function changeQty(id, delta) {
    const line = cart.find((l) => l.id === id);
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) cart = cart.filter((l) => l.id !== id);
    save();
    renderCart();
  }

  function removeLine(id) {
    cart = cart.filter((l) => l.id !== id);
    save();
    renderCart();
  }

  function renderCart() {
    const count = cart.reduce((s, l) => s + l.qty, 0);
    countEl.textContent = count;
    countEl.classList.toggle("show", count > 0);

    if (!cart.length) {
      itemsEl.innerHTML = `
        <div class="cart__empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>
            <path d="M2 3h2.2l2.3 12.4a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 2-1.6L21 7H6"/>
          </svg>
          <p>Your cart is empty.<br/>Add some sparkle to your event.</p>
        </div>`;
      totalEl.textContent = "$0";
      return;
    }

    let total = 0;
    itemsEl.innerHTML = cart
      .map((l) => {
        const p = PRODUCTS.find((x) => x.id === l.id);
        if (!p) return "";
        const lineTotal = p.price * l.qty;
        total += lineTotal;
        return `
        <div class="citem">
          <img src="${p.img}" alt="${p.name}" onerror="this.style.opacity=.2"/>
          <div>
            <div class="citem__name">${p.name}</div>
            <div class="citem__price">${p.quote ? "Quote on request" : money(p.price) + " / night"}</div>
            <div class="qty">
              <button data-dec="${p.id}" aria-label="Decrease">−</button>
              <span>${l.qty}</span>
              <button data-inc="${p.id}" aria-label="Increase">+</button>
            </div>
          </div>
          <button class="citem__rm" data-rm="${p.id}" aria-label="Remove">&times;</button>
        </div>`;
      })
      .join("");
    totalEl.textContent = money(total);
  }

  itemsEl.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.inc) changeQty(t.dataset.inc, 1);
    else if (t.dataset.dec) changeQty(t.dataset.dec, -1);
    else if (t.dataset.rm) removeLine(t.dataset.rm);
  });

  function bump() {
    countEl.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.5)" }, { transform: "scale(1)" }],
      { duration: 350, easing: "cubic-bezier(.16,1,.3,1)" }
    );
  }

  /* ---------- toast ---------- */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  renderCart();

  /* =====================================================================
     ANIMATION
     ===================================================================== */
  const reduce0 = matchMedia("(prefers-reduced-motion:reduce)").matches;

  // preloader: hide once everything is ready
  const preloader = $("#preloader");
  $("#preLogo").src = BRAND.logo;
  const hidePreloader = () => preloader && preloader.classList.add("done");
  window.addEventListener("load", () => setTimeout(hidePreloader, 500));
  setTimeout(hidePreloader, 2500); // safety net

  // scroll progress bar
  const progress = $("#scrollProgress");
  const updateProgress = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  };
  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });

  // cursor glow follower (desktop only)
  const glow = $("#cursorGlow");
  if (!reduce0 && matchMedia("(hover:hover)").matches) {
    let gx = 0, gy = 0, cx = 0, cy = 0, glowOn = false;
    window.addEventListener("mousemove", (e) => {
      gx = e.clientX; gy = e.clientY;
      if (!glowOn) { glow.style.opacity = "1"; glowOn = true; }
    });
    const followGlow = () => {
      cx += (gx - cx) * 0.15; cy += (gy - cy) * 0.15;
      glow.style.left = cx + "px"; glow.style.top = cy + "px";
      requestAnimationFrame(followGlow);
    };
    followGlow();
  }

  // 3D tilt + spotlight on product cards
  if (!reduce0 && matchMedia("(hover:hover)").matches) {
    grid.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", px * 100 + "%");
      card.style.setProperty("--my", py * 100 + "%");
      card.style.transform =
        `translateY(-8px) rotateY(${(px - 0.5) * 10}deg) rotateX(${(0.5 - py) * 10}deg)`;
    });
    grid.addEventListener("mouseout", (e) => {
      const card = e.target.closest(".card");
      if (card) card.style.transform = "";
    });
  }

  // fly-to-cart: clone the product image and arc it into the cart button
  function flyToCart(btn) {
    if (reduce0) return;
    const card = btn.closest(".card");
    const img = card && card.querySelector(".card__media img");
    const cartBtn = $("#cartBtn");
    if (!img || !cartBtn) return;
    const s = img.getBoundingClientRect();
    const t = cartBtn.getBoundingClientRect();
    const clone = img.cloneNode(true);
    clone.className = "fly";
    clone.style.left = s.left + "px";
    clone.style.top = s.top + "px";
    clone.style.width = s.width + "px";
    clone.style.height = s.height + "px";
    document.body.appendChild(clone);
    const dx = t.left + t.width / 2 - (s.left + s.width / 2);
    const dy = t.top + t.height / 2 - (s.top + s.height / 2);
    clone.animate(
      [
        { transform: "translate(0,0) scale(1)", opacity: 1 },
        { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 60}px) scale(.5)`, opacity: .9, offset: .6 },
        { transform: `translate(${dx}px, ${dy}px) scale(.12)`, opacity: .2 },
      ],
      { duration: 750, easing: "cubic-bezier(.5,0,.4,1)" }
    ).onfinish = () => clone.remove();
  }
  window.flyToCart = flyToCart;

  // navbar background on scroll
  const nav = $("#nav");

  // mobile menu toggle
  const navToggle = $("#navToggle");
  const closeMenu = () => { nav.classList.remove("open"); navToggle.setAttribute("aria-expanded", "false"); };
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$("#navLinks a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());

  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // reveal-on-scroll for .reveal
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
    { threshold: 0.12 }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

  // GSAP hero entrance + count up
  if (window.gsap && !reduce) {
    gsap.to(".reveal-word", {
      y: "0%", rotate: 0, opacity: 1, duration: 1.1, ease: "power4.out",
      stagger: 0.07, delay: 0.15,
    });

    // animated counters
    $$("[data-count]").forEach((el) => {
      const end = +el.dataset.count;
      const obj = { v: 0 };
      gsap.to(obj, {
        v: end, duration: 2, ease: "power2.out", delay: 0.6,
        onUpdate: () => (el.textContent = Math.round(obj.v) + (end >= 55 ? "+" : "")),
      });
    });

    // subtle parallax on aura
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(".aura-1", { yPercent: 30, ease: "none", scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 1 } });
    gsap.to(".aura-2", { yPercent: -25, ease: "none", scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 1 } });
  } else {
    $$(".reveal-word").forEach((el) => (el.style.opacity = 1, el.style.transform = "none"));
    $$("[data-count]").forEach((el) => (el.textContent = el.dataset.count + (+el.dataset.count >= 55 ? "+" : "")));
  }

  // magnetic buttons
  if (!reduce) {
    $$(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      btn.addEventListener("mouseleave", () => (btn.style.transform = ""));
    });
  }

  // smooth-scroll nav links + close cart
  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length > 1) {
        const tgt = $(id);
        if (tgt) { e.preventDefault(); tgt.scrollIntoView({ behavior: "smooth" }); }
      }
    })
  );
})();
