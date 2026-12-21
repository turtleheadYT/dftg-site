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

  // The "turnable": the tilted layers follow the mouse (see style.css).
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };
  let frame = 0;

  const turn = () => {
    current.x += (target.x - current.x) * 0.08;
    current.y += (target.y - current.y) * 0.08;
    const settled = Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001;
    if (settled) Object.assign(current, target);
    const root = document.documentElement.style;
    root.setProperty("--turn", `${current.x * 5}deg`);
    root.setProperty("--eye-y", `${50 + current.y * 30}%`);
    frame = settled ? 0 : requestAnimationFrame(turn);
  };

  const aim = (x, y) => {
    target.x = x;
    target.y = y;
    if (!frame) frame = requestAnimationFrame(turn);
  };

  window.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || !finePointer.matches || reducedMotion.matches) return;
    // -1 at the left/top edge, +1 at the right/bottom edge.
    aim((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
  });
  document.documentElement.addEventListener("mouseleave", () => aim(0, 0));

})();
