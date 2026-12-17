(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  const links = nav ? [...nav.querySelectorAll('a[href^="#"]')] : [];
  const sections = links
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const moveUnderline = () => {
    const activeLink = links.find(link => link.classList.contains("active"));
    if (!activeLink || !nav) return;
    const width = activeLink.offsetWidth * 0.4;
    const left = activeLink.offsetLeft + activeLink.offsetWidth * 0.3;
    nav.style.setProperty("--underline-x", `${left}px`);
    nav.style.setProperty("--underline-width", `${width}px`);
  };

  const setActiveLink = (id) => {
    links.forEach(link => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    requestAnimationFrame(moveUnderline);
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    links.forEach(link => {
      link.addEventListener("click", () => {
        const id = link.getAttribute("href").slice(1);
        setActiveLink(id);
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  if (sections.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveLink(visible.target.id);
    }, {
      root: document.querySelector("main"),
      threshold: [0.35, 0.55, 0.75]
    });

    sections.forEach(section => observer.observe(section));
  }

  window.addEventListener("resize", moveUnderline);

  const initialId = window.location.hash.slice(1) || "home";
  setActiveLink(initialId);
  window.addEventListener("hashchange", () => {
    setActiveLink(window.location.hash.slice(1) || "home");
  });

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
