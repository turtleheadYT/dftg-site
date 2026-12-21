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

  // Lift the line of text (or button) closest to the mouse (styles: .liftable).
  // Each word gets its own span, so lines can be found however the text wraps.
  const wordsOf = block => {
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      node.replaceWith(...node.textContent.split(/(\s+)/).filter(Boolean).map(part => {
        if (!part.trim()) return document.createTextNode(part);
        const word = document.createElement("pt-word"); // not a span, so site styles for spans skip it
        word.className = "liftable word";
        word.textContent = part;
        return word;
      }));
    });
    return [...block.querySelectorAll(".word")];
  };
  const blocks = [...document.querySelectorAll(
    ".hero-content h1, .hero-copy, .feature-card h2, .feature-card p, .section-kicker, " +
    ".about-layout h2, .about-copy p, .section-heading h2, .section-heading > p, " +
    ".project-label, .project-info h3, .project-info p, .project-index, " +
    ".contact-layout h2, .contact-copy p")].map(element => ({ element, words: wordsOf(element) }));
  // These are flex rows or buttons, so they lift in one piece.
  const wholes = [...document.querySelectorAll(
    ".eyebrow, .primary-button, .secondary-button, .email-link")];
  wholes.forEach(item => item.classList.add("liftable"));
  let lifted = [];

  // Every line in the visible section, as a list of the elements that form it.
  const visibleLines = () => {
    const shown = element => element.closest("section").classList.contains("is-active");
    const lines = wholes.filter(shown).map(item => [item]);
    blocks.filter(block => shown(block.element)).forEach(({ words }) => {
      const rows = new Map();
      words.forEach(word => {
        if (!rows.has(word.offsetTop)) rows.set(word.offsetTop, []);
        rows.get(word.offsetTop).push(word);
      });
      lines.push(...rows.values());
    });
    return lines;
  };

  // Distance from the mouse to a line (0 when over it).
  const distance = (line, x, y) => {
    const boxes = line.map(item => item.getBoundingClientRect());
    const left = Math.min(...boxes.map(b => b.left));
    const right = Math.max(...boxes.map(b => b.right));
    const top = Math.min(...boxes.map(b => b.top));
    const bottom = Math.max(...boxes.map(b => b.bottom));
    return Math.hypot(Math.max(left - x, 0, x - right), Math.max(top - y, 0, y - bottom));
  };

  const lift = line => {
    if (line[0] === lifted[0] && line.length === lifted.length) return;
    lifted.forEach(item => item.classList.remove("lifted"));
    line.forEach(item => {
      // Grow every word from the start of its line, so the line moves as one.
      if (item.classList.contains("word")) {
        item.style.transformOrigin = `${line[0].offsetLeft - item.offsetLeft}px 50%`;
      }
      item.classList.add("lifted");
    });
    lifted = line;
  };

  // The camera drifts toward whatever is hovered and zooms in a little.
  const stage = document.querySelector(".site-shell > main");
  const ZOOM = 1.04;       // 1 = no zoom
  const ATTRACTION = 0.06; // share of the way the item is pulled to the centre
  let focus = null;        // { item, x, y }

  const look = (item, x, y) => {
    if (!item) {
      focus = null;
      stage.style.translate = stage.style.scale = "";
      return;
    }
    if (item === focus?.item) return;
    focus = { item, x, y };
    // Offsets are aimed from where the mouse first arrived, so the moving
    // page cannot chase itself. The stage's origin is its left centre.
    const width = stage.offsetWidth;
    const height = stage.offsetHeight;
    const dx = x * (1 - ZOOM) + (width / 2 - x) * ATTRACTION;
    const dy = (y - height / 2) * (1 - ZOOM) + (height / 2 - y) * ATTRACTION;
    stage.style.translate = `${dx}px ${dy}px`;
    stage.style.scale = ZOOM;
  };
  stage.addEventListener("click", () => look(null));

  window.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || !finePointer.matches || reducedMotion.matches) return;
    if (event.target.closest(".topbar")) {
      look(null);
      return lift([]);
    }
    let best = [];
    let bestDistance = Infinity;
    for (const line of visibleLines()) {
      // The small head start for the lifted line stops flickering between two.
      const d = distance(line, event.clientX, event.clientY) - (line[0] === lifted[0] ? 6 : 0);
      if (d < bestDistance) [best, bestDistance] = [line, d];
    }
    lift(best);

    const card = event.target.closest(".feature-card, .project-card");
    const hovered = card || (bestDistance <= 4 ? best[0] : null);
    if (hovered) look(hovered, event.clientX, event.clientY);
    // Some slack before letting go, so edges do not jitter.
    else if (focus && Math.hypot(event.clientX - focus.x, event.clientY - focus.y) > 60) look(null);
  });
  document.documentElement.addEventListener("mouseleave", () => {
    look(null);
    lift([]);
  });

})();
