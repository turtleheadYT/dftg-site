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

  // True three-image parallax: clean background plate, transparent black hole, transparent planet.
  const hero = document.querySelector(".hero");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (hero && !motionPreference.matches) {
    const makePlane = (className, source, alt = "") => {
      const img = document.createElement("img");
      img.className = `parallax-plane ${className}`;
      img.src = `./assets/images/${source}`;
      img.alt = alt;
      img.setAttribute("aria-hidden", "true");
      img.draggable = false;
      return img;
    };

    const backgroundLayer = makePlane("parallax-background", "background.png");
    const blackHoleLayer = makePlane("parallax-black-hole", "Blackhole.png");
    const planetLayer = makePlane("parallax-planet", "planet.png");
    hero.prepend(backgroundLayer, blackHoleLayer, planetLayer);

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const updateParallax = () => {
      frame = 0;
      backgroundLayer.style.transform = `translate3d(${pointerX * -5}px,${pointerY * -4}px,0) scale(1.04)`;
      blackHoleLayer.style.transform = `translate3d(${pointerX * -17}px,${pointerY * -12}px,0) scale(1.06)`;
      planetLayer.style.transform = `translate3d(${pointerX * -30}px,${pointerY * -21}px,0) scale(1.08)`;
    };
    const queueParallax = () => {
      if (!frame) frame = requestAnimationFrame(updateParallax);
    };
    hero.addEventListener("pointermove", event => {
      const bounds = hero.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      queueParallax();
    }, { passive: true });
    hero.addEventListener("pointerleave", () => {
      pointerX = 0;
      pointerY = 0;
      queueParallax();
    }, { passive: true });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();