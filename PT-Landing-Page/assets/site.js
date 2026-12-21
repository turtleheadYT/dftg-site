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

  // The "turnable": the mouse acts like a weight on the tilted page (see style.css).
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const MAX_PRESS = 1.5;    // degrees when the cursor is at an edge
  const STIFFNESS = 0.025; // higher = snappier
  const DAMPING = 0.8;     // higher = more wobble (keep below 1)
  const target = { x: 0, y: 0 };
  const position = { x: 0, y: 0 };
  const velocity = { x: 0, y: 0 };
  let frame = 0;

  const settle = () => {
    let moving = false;
    for (const axis of ["x", "y"]) {
      velocity[axis] = (velocity[axis] + (target[axis] - position[axis]) * STIFFNESS) * DAMPING;
      position[axis] += velocity[axis];
      if (Math.abs(velocity[axis]) > 0.0005 || Math.abs(target[axis] - position[axis]) > 0.001) moving = true;
      else position[axis] = target[axis];
    }
    const root = document.documentElement.style;
    // Negative X sinks the bottom edge; positive Y sinks the right edge.
    root.setProperty("--press-x", `${-position.y * MAX_PRESS}deg`);
    root.setProperty("--press-y", `${position.x * MAX_PRESS}deg`);
    frame = moving ? requestAnimationFrame(settle) : 0;
  };

  const press = (x, y) => {
    target.x = x;
    target.y = y;
    if (!frame) frame = requestAnimationFrame(settle);
  };

  window.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || !finePointer.matches || reducedMotion.matches) return;
    // -1 at the left/top edge, +1 at the right/bottom edge.
    press((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
  });
  document.documentElement.addEventListener("mouseleave", () => press(0, 0));

  // Lift whatever is closest to the mouse (styles: .liftable in style.css).
  const textItems = [...document.querySelectorAll(
    ".eyebrow, .hero-content h1, .hero-copy, .section-kicker, .about-layout h2, .about-copy p, " +
    ".section-heading h2, .section-heading > p, .contact-layout h2, .contact-copy p, .email-link")];
  const boxItems = [...document.querySelectorAll(
    ".primary-button, .secondary-button, .feature-card, .project-card")];
  textItems.forEach(item => item.classList.add("liftable", "lift-text"));
  boxItems.forEach(item => item.classList.add("liftable", "lift-box"));
  let lifted = null;

  // Distance from the mouse to an item (0 when over it). Text is measured
  // by its glyphs, not by the full width of its block.
  const distance = (item, x, y) => {
    let box = item;
    if (item.classList.contains("lift-text")) {
      box = document.createRange();
      box.selectNodeContents(item);
    }
    const r = box.getBoundingClientRect();
    return Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
  };

  const lift = item => {
    if (item === lifted) return;
    lifted?.classList.remove("lifted");
    item?.classList.add("lifted");
    lifted = item;
  };

  window.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || !finePointer.matches || reducedMotion.matches) return;
    if (event.target.closest(".topbar")) return lift(null);
    let best = null;
    let bestDistance = Infinity;
    for (const item of [...textItems, ...boxItems]) {
      if (!item.closest("section").classList.contains("is-active")) continue;
      // The small head start for the lifted item stops flickering between two.
      const d = distance(item, event.clientX, event.clientY) - (item === lifted ? 8 : 0);
      if (d < bestDistance) [best, bestDistance] = [item, d];
    }
    lift(best);
  });
  document.documentElement.addEventListener("mouseleave", () => lift(null));

})();
