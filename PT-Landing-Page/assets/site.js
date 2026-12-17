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

  // Three independent artwork planes: background, black hole, and planet.
  // Keep the images present even when reduced motion is enabled; only disable movement.
  const hero = document.querySelector(".hero");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (hero) {
    const makePlane = (className, source) => {
      const img = document.createElement("img");
      img.className = `parallax-plane ${className}`;
      img.src = `./assets/images/${source}`;
      img.alt = "";
      img.setAttribute("aria-hidden", "true");
      img.draggable = false;
      return img;
    };

    const backgroundLayer = makePlane("parallax-background", "background.png");
    const blackHoleLayer = makePlane("parallax-black-hole", "Blackhole.png");
    const planetLayer = makePlane("parallax-planet", "planet.png");
    hero.prepend(backgroundLayer, blackHoleLayer, planetLayer);

    if (!motionPreference.matches) {
      let frame = 0;
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;

      const renderParallax = () => {
        // Ease toward the pointer instead of making the artwork snap to it.
        currentX += (targetX - currentX) * 0.085;
        currentY += (targetY - currentY) * 0.085;

        backgroundLayer.style.transform =
          `translate3d(${currentX * -7}px,${currentY * -5}px,0) scale(1.045)`;
        blackHoleLayer.style.transform =
          `translate3d(${currentX * -19}px,${currentY * -14}px,0) scale(1.065)`;
        planetLayer.style.transform =
          `translate3d(${currentX * -32}px,${currentY * -23}px,0) scale(1.085)`;

        const remaining = Math.abs(targetX - currentX) + Math.abs(targetY - currentY);
        if (remaining > 0.002) {
          frame = requestAnimationFrame(renderParallax);
        } else {
          frame = 0;
        }
      };

      const queueParallax = () => {
        if (!frame) frame = requestAnimationFrame(renderParallax);
      };

      hero.addEventListener("pointermove", event => {
        const bounds = hero.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;
        targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
        targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
        queueParallax();
      }, { passive: true });

      hero.addEventListener("pointerleave", () => {
        targetX = 0;
        targetY = 0;
        queueParallax();
      }, { passive: true });
    }
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();