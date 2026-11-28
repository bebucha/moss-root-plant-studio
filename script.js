/* Moss hero — mobile burger menu */
(() => {
  const burger = document.querySelector(".burger");
  const mobileNav = document.getElementById("mobile-nav");

  if (!burger || !mobileNav) return;

  const close = () => {
    mobileNav.hidden = true;
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
  };

  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    mobileNav.hidden = open;
    burger.setAttribute("aria-expanded", String(!open));
    burger.setAttribute("aria-label", open ? "Open menu" : "Close menu");
  });

  mobileNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) close();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });

  document.addEventListener("click", (event) => {
    if (!mobileNav.hidden && !mobileNav.contains(event.target) && !burger.contains(event.target)) close();
  });

  /* active nav item follows the section in view */
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll('.nav__link[href^="#"], .mobile-nav a[href^="#"]')];

  const activate = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  navLinks.forEach((link) => link.addEventListener("click", () => activate(link.getAttribute("href").slice(1))));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) activate(visible.target.id);
    }, { rootMargin: "-18% 0px -55% 0px", threshold: [0, .2, .5] });
    sections.forEach((section) => observer.observe(section));
  }

  /* inquiry form — local confirmation, no backend */
  const form = document.getElementById("inquire-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = document.getElementById("form-note");
    if (note) note.textContent = "Thank you — your inquiry is ready. We'll be in touch soon.";
    form.reset();
  });
})();
