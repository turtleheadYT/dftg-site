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

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Subtle 3D pointer response for the interface and interactive surfaces.
  const floatingElements = [
    ...document.querySelectorAll(
      ".nav, .topbar-cta, .hero-content, .feature-card, .primary-button, .secondary-button, .project-card, .email-link"
    )
  ];

  const canTilt = window.matchMedia(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
  ).matches;

  if (canTilt && floatingElements.length) {
    let pointerX = 0;
    let pointerY = 0;
    let framePending = false;

    floatingElements.forEach(element => element.classList.add("pt-float"));

    const updateFloat = () => {
      const x = (pointerX / window.innerWidth - 0.5) * 2;
      const y = (pointerY / window.innerHeight - 0.5) * 2;

      floatingElements.forEach((element, index) => {
        const strength = element.matches(".hero-content, .project-card") ? 3.2 : 5;
        const depth = (index % 3) + 1;
        element.style.setProperty("--pt-rotate-x", `${-y * strength}deg`);
        element.style.setProperty("--pt-rotate-y", `${x * strength}deg`);
        element.style.setProperty("--pt-shift-x", `${x * depth * 1.15}px`);
        element.style.setProperty("--pt-shift-y", `${y * depth * 1.15}px`);
      });

      framePending = false;
    };

    document.addEventListener("pointermove", event => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!framePending) {
        framePending = true;
        requestAnimationFrame(updateFloat);
      }
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      floatingElements.forEach(element => {
        element.style.setProperty("--pt-rotate-x", "0deg");
        element.style.setProperty("--pt-rotate-y", "0deg");
        element.style.setProperty("--pt-shift-x", "0px");
        element.style.setProperty("--pt-shift-y", "0px");
      });
    });
  }

})();