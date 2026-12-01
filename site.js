const page = document.body.dataset.page;
const navigation = [
  ["home", "Home", "index.html"],
  ["services", "Services", "services.html"],
  ["about", "About Us", "about.html"],
  ["portfolio", "Portfolio", "portfolio.html"],
  ["testimonials", "Testimonials", "testimonials.html"],
  ["contact", "Contact", "contact.html"]
];

const icons = {
  brand: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9 5l3 3 3-3M9 19l3-3 3 3M4.5 10.5l4.1-1.1L7.5 5.3m9 13.4-1.1-4.1 4.1-1.1M7.5 18.7l1.1-4.1-4.1-1.1m15-3-4.1-1.1 1.1-4.1"/>',
  heat: '<path d="M12 22c4 0 7-3 7-7 0-3-2-5-4-7 0 3-1 4-2 4 0-4-2-7-4-10 1 5-4 7-4 13 0 4 3 7 7 7Z"/><path d="M12 22a3 3 0 0 0 3-3c0-1.5-1.4-3.5-3-5-1.6 1.5-3 3.5-3 5a3 3 0 0 0 3 3Z"/>',
  air: '<path d="M3 8h13a2.5 2.5 0 1 0-2.5-2.5M2 12h19M3 16h10a2.5 2.5 0 1 1-2.5 2.5"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>'
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

const brand = `
  <a href="index.html" class="brand" aria-label="Royal Heating & Cooling home">
    <span class="brand-icon">${icon("brand")}</span>
    <span class="brand-text"><strong>ROYAL</strong><span>HEATING &amp; COOLING</span></span>
  </a>`;

function navLinks(items) {
  return items.map(([key, label, href]) =>
    `<a href="${href}"${key === page ? ' aria-current="page"' : ""}>${label}</a>`
  ).join("");
}

document.querySelector("#site-header").innerHTML = `
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header class="site-header">
    <div class="container header-inner">
      ${brand}
      <button class="menu-toggle" type="button" aria-label="Open navigation" aria-controls="primary-nav" aria-expanded="false">${icon("menu")}</button>
      <nav class="primary-nav" id="primary-nav" aria-label="Main navigation">${navLinks(navigation)}</nav>
      <a class="button button-primary header-cta" href="contact.html">Request an Estimate ${icon("arrow")}</a>
    </div>
  </header>`;

document.querySelector("#site-footer").innerHTML = `
  <footer class="site-footer">
    <div class="container footer-main">
      <div>${brand}<p>Residential heating, cooling, and indoor air.</p></div>
      <nav aria-label="Footer navigation">${navLinks(navigation.slice(1))}</nav>
    </div>
    <div class="container footer-bottom">
      <span>Royal Heating &amp; Cooling · Class &amp; portfolio project</span>
      <a href="https://www.royalheatingandcooling.com/" rel="external">Company reference ${icon("arrow")}</a>
    </div>
  </footer>`;

document.querySelectorAll("[data-icon]").forEach((element) => {
  element.innerHTML = icon(element.dataset.icon);
});

const menuButton = document.querySelector(".menu-toggle");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});
