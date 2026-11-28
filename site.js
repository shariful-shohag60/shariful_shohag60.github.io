(() => {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const progress = document.createElement("div");
  progress.className = "reading-progress";
  progress.setAttribute("aria-hidden", "true");
  header.appendChild(progress);
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const nav = header.querySelector(".main-nav");
  const links = nav && nav.querySelector(".nav-links");
  if (nav && links) {
    const toggle = document.createElement("button");
    toggle.className = "menu-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    toggle.innerHTML = "<span></span><span></span><span></span>";
    nav.parentNode.insertBefore(toggle, nav);
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
    });
    links.addEventListener("click", event => {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  const targets = document.querySelectorAll(".section, .card, .edu-row, .pub, .contact-card, .skill-group, .award-list li");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    targets.forEach(el => el.classList.add("will-reveal"));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: .10 });
    targets.forEach(el => observer.observe(el));
  }

  const list = document.querySelector(".pub-list");
  if (list && list.querySelector(".pub")) {
    const section = list.closest(".section");
    const tools = document.createElement("div");
    tools.className = "publication-tools";
    tools.innerHTML = '<label class="sr-only" for="publication-search">Search publications</label><input id="publication-search" type="search" placeholder="Search by title, author, or venue…"><div class="filter-pills" role="group" aria-label="Filter publications"><button type="button" class="filter-pill active" data-filter="all">All</button><button type="button" class="filter-pill" data-filter="published">Published</button><button type="button" class="filter-pill" data-filter="review">Under review</button></div>';
    section.querySelector(".section-head").after(tools);
    const search = tools.querySelector("input");
    const filters = [...tools.querySelectorAll(".filter-pill")];
    const items = [...section.querySelectorAll(".pub")];
    let filter = "all";
    const apply = () => items.forEach(item => {
      const text = item.textContent.toLowerCase();
      const status = item.querySelector(".pub-status")?.textContent.toLowerCase() || "";
      const matchesStatus = filter === "all" ||
        (filter === "published" && status.includes("published")) ||
        (filter === "review" && status.includes("review"));
      item.hidden = !(text.includes(search.value.trim().toLowerCase()) && matchesStatus);
    });
    search.addEventListener("input", apply);
    filters.forEach(button => button.addEventListener("click", () => {
      filter = button.dataset.filter;
      filters.forEach(b => b.classList.toggle("active", b === button));
      apply();
    }));
  }

  const top = document.createElement("button");
  top.className = "back-to-top";
  top.type = "button";
  top.setAttribute("aria-label", "Back to top");
  top.textContent = "↑";
  document.body.appendChild(top);
  const updateTop = () => top.classList.toggle("visible", window.scrollY > 500);
  window.addEventListener("scroll", updateTop, { passive: true });
  updateTop();
  top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
})();