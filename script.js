/* =========================================================
   MOUNTAIN OAKS BAR & GRILL — SITE SCRIPT
   ========================================================= */

(function(){
  "use strict";

  /* ---------- Menu data ---------- */
  const MENU = {
    appetizers: [
      { name: "Smoked Trout Dip", price: "$12", desc: "House-smoked trout, crème fraîche, charred sourdough.", img: "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=200&q=60", tag: "Chef's Pick" },
      { name: "Cast Iron Cornbread", price: "$9", desc: "Honey butter, jalapeño, served warm from the skillet.", img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=200&q=60" },
      { name: "Oak-Fired Wings", price: "$14", desc: "Bourbon glaze, blue cheese crumble, pickled celery.", img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=200&q=60" },
      { name: "Charcuterie Board", price: "$19", desc: "Local cheeses, cured meats, preserves, grilled bread.", img: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&w=200&q=60" },
    ],
    burgers: [
      { name: "The Mountain Oaks", price: "$16", desc: "Double smashed patty, aged cheddar, oak-smoked bacon, special sauce.", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=60", tag: "Best Seller" },
      { name: "Bacon Bourbon Burger", price: "$17", desc: "Bourbon glaze, candied bacon, caramelized onion, gruyère.", img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=200&q=60" },
      { name: "Black Bean Trail Burger", price: "$15", desc: "House-made black bean patty, avocado, chipotle aioli.", img: "https://images.unsplash.com/photo-1525164286253-04b3d36e7861?auto=format&fit=crop&w=200&q=60" },
      { name: "Green Chile Burger", price: "$16", desc: "Roasted Hatch chiles, pepper jack, smoked aioli.", img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=200&q=60" },
    ],
    steaks: [
      { name: "12oz Ribeye", price: "$34", desc: "Hardwood grilled, herb butter, choice of two sides.", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=200&q=60", tag: "Chef's Pick" },
      { name: "8oz Filet Mignon", price: "$38", desc: "Center-cut, peppercorn jus, roasted garlic mash.", img: "https://images.unsplash.com/photo-1607116667981-ee4b59362b91?auto=format&fit=crop&w=200&q=60" },
      { name: "New York Strip", price: "$31", desc: "14oz, charred onions, smoked sea salt, fries.", img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=200&q=60" },
      { name: "Tri-Tip Plate", price: "$26", desc: "Santa Maria style, chimichurri, grilled vegetables.", img: "https://images.unsplash.com/photo-1558030137-a56c1b004fa3?auto=format&fit=crop&w=200&q=60" },
    ],
    seafood: [
      { name: "Cedar Plank Salmon", price: "$27", desc: "Maple glaze, wild rice pilaf, charred lemon.", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=200&q=60", tag: "Chef's Pick" },
      { name: "Baja Fish Tacos", price: "$18", desc: "Beer-battered cod, cabbage slaw, chipotle crema.", img: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=200&q=60" },
      { name: "Grilled Shrimp Skewers", price: "$22", desc: "Garlic herb marinade, citrus rice, grilled corn.", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=200&q=60" },
      { name: "Mountain Trout", price: "$24", desc: "Pan-seared, brown butter, almonds, seasonal greens.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=200&q=60" },
    ],
    desserts: [
      { name: "Bourbon Bread Pudding", price: "$10", desc: "Warm brioche, bourbon caramel, vanilla bean ice cream.", img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=200&q=60", tag: "Best Seller" },
      { name: "Campfire S'mores Skillet", price: "$11", desc: "Dark chocolate, toasted marshmallow, graham crumble.", img: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?auto=format&fit=crop&w=200&q=60" },
      { name: "Oak-Aged Apple Crisp", price: "$9", desc: "Local orchard apples, oat streusel, salted caramel.", img: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=200&q=60" },
    ],
    drinks: [
      { name: "Smoked Old Fashioned", price: "$14", desc: "Bourbon, oak smoke, orange bitters, demerara.", img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=200&q=60", tag: "Signature" },
      { name: "Foothills Margarita", price: "$13", desc: "Reposado tequila, fresh lime, prickly pear.", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=200&q=60" },
      { name: "Local Draft Beer", price: "$7", desc: "Rotating taps from California foothill breweries.", img: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=200&q=60" },
      { name: "Cedar &amp; Sage Spritz", price: "$12", desc: "Gin, sage, soda, cedar bitters, grapefruit twist.", img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=200&q=60" },
    ],
  };

  const menuGrid = document.getElementById("menuGrid");
  const tabs = document.querySelectorAll(".menu-tab");

  function renderMenu(cat){
    const items = MENU[cat] || [];
    menuGrid.innerHTML = items.map((item, i) => `
      <div class="menu-card" style="animation-delay:${i * 70}ms">
        <div class="menu-card-thumb"><img src="${item.img}" alt="${item.name}" loading="lazy"></div>
        <div class="menu-card-body">
          <div class="menu-card-top">
            <h4>${item.name}</h4>
            <span class="menu-card-price">${item.price}</span>
          </div>
          <p>${item.desc}</p>
          ${item.tag ? `<span class="menu-tag">${item.tag}</span>` : ""}
        </div>
      </div>
    `).join("");
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => { t.classList.remove("is-active"); t.setAttribute("aria-selected", "false"); });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderMenu(tab.dataset.cat);
    });
  });

  renderMenu("appetizers");

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById("siteHeader");
  function onScroll(){
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mainNav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach(el => el.classList.add("is-visible"));
  }

  /* ---------- Hero subtle parallax ---------- */
  const heroImg = document.getElementById("heroImg");
  if (heroImg && window.matchMedia("(prefers-reduced-motion: no-preference)").matches){
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      if (y < window.innerHeight){
        heroImg.style.transform = `scale(1.08) translateY(${y * 0.18}px)`;
      }
    }, { passive: true });
  }

  /* ---------- Reservation form ---------- */
  const resForm = document.getElementById("reservationForm");
  const formNote = document.getElementById("formNote");
  const dateInput = document.getElementById("resDate");
  if (dateInput){
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }
  resForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!resForm.checkValidity()){
      formNote.textContent = "Please fill in all fields to request your table.";
      formNote.style.color = "#b5532c";
      resForm.reportValidity();
      return;
    }
    const name = document.getElementById("resName").value.trim();
    formNote.style.color = "#2e3b2c";
    formNote.textContent = `Thank you, ${name.split(" ")[0]} — your request has been received. We'll confirm by phone or email shortly.`;
    resForm.reset();
  });

  /* ---------- Footer newsletter ---------- */
  const footerForm = document.getElementById("footerForm");
  if (footerForm){
    footerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = footerForm.querySelector("input");
      input.placeholder = "Thanks — you're on the list!";
      input.value = "";
    });
  }

  /* ---------- Year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
