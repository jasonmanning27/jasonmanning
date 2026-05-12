const projects = [
  {
    title: "Personal Website",
    status: "In progress",
    summary: "A small home base for my work, photography, and contact info.",
    details: "Built as a no-build static site so it can run on GitHub Pages and point cleanly at jasonmanning.me.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: ""
  },
  {
    title: "Grant Writing Assistant",
    status: "Prototype",
    summary: "A local tool for tracking grant applications and drafting from approved reference material.",
    details: "Explores practical workflows around structured data, document export, Google Drive setup, and grounded writing support.",
    tags: ["Node.js", "Local-first", "Automation"],
    link: ""
  },
  {
    title: "Next Project",
    status: "Planning",
    summary: "A placeholder for the next thing worth sharing.",
    details: "Replace this card with a real repo, demo link, notes on the problem, and what you learned while building it.",
    tags: ["Idea", "Build log"],
    link: ""
  }
];

const photoManifest = [
  {
    src: "/photos/hero-placeholder.svg",
    alt: "Abstract darkroom-inspired placeholder image",
    caption: "Photography collection coming soon"
  }
];

function renderProjects() {
  const grid = document.querySelector("#projectGrid");
  if (!grid) return;

  grid.innerHTML = projects.map((project, index) => `
    <article class="project-card">
      <header>
        <div class="project-meta">${escapeHtml(project.status)}</div>
        <h3>${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.summary)}</p>
      </header>
      <div class="tag-list" aria-label="${escapeHtml(project.title)} technologies">
        ${project.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
      </div>
      <button class="expand-button" type="button" aria-expanded="false" data-project="${index}">Read more</button>
      <div class="project-details" id="project-details-${index}">
        <p>${escapeHtml(project.details)}</p>
        ${project.link ? `<a class="text-link" href="${escapeHtml(project.link)}" target="_blank" rel="noreferrer">Open project</a>` : ""}
      </div>
    </article>
  `).join("");
}

function renderPhotos() {
  const grid = document.querySelector("#photoGrid");
  if (!grid) return;

  grid.innerHTML = photoManifest.map((photo) => `
    <figure class="photo-card">
      <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" loading="lazy">
      <figcaption>${escapeHtml(photo.caption)}</figcaption>
    </figure>
  `).join("");
}

function wireProjectCards() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-project]");
    if (!button) return;

    const card = button.closest(".project-card");
    const isOpen = card.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(isOpen));
    button.textContent = isOpen ? "Show less" : "Read more";
  });
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

renderProjects();
renderPhotos();
wireProjectCards();
