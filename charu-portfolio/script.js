document.addEventListener("DOMContentLoaded", () => {
  const projectsGrid = document.getElementById("projectsGrid");
  const experienceTimeline = document.getElementById("experienceTimeline");
  const skillsGrid = document.getElementById("skillsGrid");
  const certsGrid = document.getElementById("certsGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  function renderProjects(filter = "all") {
    const filtered =
      filter === "all"
        ? PORTFOLIO_DATA.projects
        : PORTFOLIO_DATA.projects.filter((p) => p.category === filter);

    projectsGrid.innerHTML = filtered
      .map(
        (project) => `
        <article class="project-card ${project.featured ? "featured" : ""}">
          <div>
            <div class="project-top">
              <span class="project-badge">${project.badge}</span>
              <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="project-link">
                GitHub ↗
              </a>
            </div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
          </div>
          <div class="tag-list">
            ${project.tech.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderExperience() {
    experienceTimeline.innerHTML = PORTFOLIO_DATA.experience
      .map(
        (item) => `
        <article class="timeline-item ${item.isPlaceholder ? "is-placeholder" : ""}">
          <div class="timeline-head">
            <h3>${item.role}</h3>
            <span class="timeline-period">${item.period} · ${item.type}</span>
          </div>
          <div class="timeline-org">${item.organization}</div>
          <p>${item.summary}</p>
          <div class="tag-list">
            ${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderSkills() {
    skillsGrid.innerHTML = PORTFOLIO_DATA.skills
      .map(
        (group) => `
        <article class="skill-card">
          <h3>
            <span class="skill-dot dot-${group.accent}"></span>
            ${group.group}
          </h3>
          <div class="skill-pills">
            ${group.items.map((skill) => `<span class="skill-pill">${skill}</span>`).join("")}
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderCertificates() {
    certsGrid.innerHTML = PORTFOLIO_DATA.certificates
      .map(
        (cert) => `
        <article class="cert-card ${cert.isPlaceholder ? "is-placeholder" : ""}">
          <span class="cert-status">${cert.status}</span>
          <h3>${cert.title}</h3>
          <div class="cert-issuer">${cert.issuer}</div>
          <p>${cert.detail}</p>
        </article>
      `
      )
      .join("");
  }

  renderProjects("all");
  renderExperience();
  renderSkills();
  renderCertificates();

  // Filter click handlers
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter);
    });
  });

  // Mobile menu toggle
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Copy email button
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        const span = copyEmailBtn.querySelector("span");
        const prev = span.textContent;
        span.textContent = "Copied!";
        setTimeout(() => {
          span.textContent = prev;
        }, 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Scroll reveal observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
});
