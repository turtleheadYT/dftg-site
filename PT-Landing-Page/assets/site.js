(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  const links = nav ? [...nav.querySelectorAll('a[href^="#"]')] : [];
  const sections = [...document.querySelectorAll(".site-shell > main > section")];
  const allInternalLinks = [...document.querySelectorAll('a[href^="#"]')];

  const moveUnderline = () => {
    const activeLink = links.find(link => link.classList.contains("active"));
    if (!activeLink || !nav) return;
    const width = activeLink.offsetWidth * 0.4;
    const left = activeLink.offsetLeft + activeLink.offsetWidth * 0.3;
    nav.style.setProperty("--underline-x", `${left}px`);
    nav.style.setProperty("--underline-width", `${width}px`);
  };

  const closeMenu = () => {
    if (!nav || !toggle) return;
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  };

  const showSection = (id, updateAddress = true) => {
    const target = sections.find(section => section.id === id);
    if (!target) return;

    sections.forEach(section => {
      const active = section === target;
      section.classList.toggle("is-active", active);
      section.setAttribute("aria-hidden", String(!active));
    });

    links.forEach(link => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    if (updateAddress && window.location.hash !== `#${id}`) {
      history.pushState({ section: id }, "", `#${id}`);
    }
    requestAnimationFrame(moveUnderline);
    closeMenu();
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
  }

  allInternalLinks.forEach(link => {
    link.addEventListener("click", event => {
      const id = link.getAttribute("href").slice(1);
      if (!sections.some(section => section.id === id)) return;
      event.preventDefault();
      showSection(id);
    });
  });

  window.addEventListener("popstate", () => {
    showSection(window.location.hash.slice(1) || "home", false);
  });
  window.addEventListener("hashchange", () => {
    showSection(window.location.hash.slice(1) || "home", false);
  });
  window.addEventListener("resize", moveUnderline);

  const initialId = window.location.hash.slice(1) || "home";
  showSection(initialId, false);

  // Layered space parallax: distant stars, mid-distance black hole, nearby planet.
  const hero = document.querySelector(".hero");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (hero && !motionPreference.matches) {
    const backgroundLayer = document.createElement("div");
    const blackHoleLayer = document.createElement("div");
    const planetLayer = document.createElement("div");
    backgroundLayer.className = "parallax-layer parallax-background";
    blackHoleLayer.className = "parallax-layer parallax-black-hole";
    planetLayer.className = "parallax-layer parallax-planet";
    backgroundLayer.setAttribute("aria-hidden", "true");
    blackHoleLayer.setAttribute("aria-hidden", "true");
    planetLayer.setAttribute("aria-hidden", "true");
    hero.prepend(backgroundLayer, blackHoleLayer, planetLayer);

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const updateParallax = () => {
      frame = 0;
      hero.style.setProperty("--background-x", `${pointerX * -7}px`);
      hero.style.setProperty("--background-y", `${pointerY * -5}px`);
      hero.style.setProperty("--black-hole-x", `${pointerX * -19}px`);
      hero.style.setProperty("--black-hole-y", `${pointerY * -13}px`);
      hero.style.setProperty("--planet-x", `${pointerX * -34}px`);
      hero.style.setProperty("--planet-y", `${pointerY * -23}px`);
    };
    const queueParallax = () => {
      if (!frame) frame = requestAnimationFrame(updateParallax);
    };
    hero.addEventListener("pointermove", event => {
      const bounds = hero.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      queueParallax();
    });
    hero.addEventListener("pointerleave", () => {
      pointerX = 0;
      pointerY = 0;
      queueParallax();
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();