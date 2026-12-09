const filterButtons = [...document.querySelectorAll("[data-filter]")];
const archiveSections = [...document.querySelectorAll("[data-section]")];
const filterStatus = document.querySelector(".filter-status");

function filterArchive(category) {
  for (const section of archiveSections) {
    section.hidden = category !== "all" && section.dataset.section !== category;
  }
  for (const button of filterButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === category));
  }
  const count = archiveSections
    .filter(section => !section.hidden)
    .reduce((total, section) => total + section.querySelectorAll(".record").length, 0);
  if (filterStatus) filterStatus.textContent = count + " entries";
}

if (filterButtons.length) {
  document.querySelector(".filters").hidden = false;
  for (const button of filterButtons) {
    button.addEventListener("click", () => filterArchive(button.dataset.filter));
  }
  filterArchive("all");
  window.addEventListener("hashchange", () => {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target?.closest("[data-section]")?.hidden) {
      filterArchive("all");
      target.scrollIntoView();
    }
  });
}

const viewer = document.getElementById("proof-viewer");
if (viewer && typeof viewer.showModal === "function") {
  const image = document.getElementById("proof-image");
  for (const link of document.querySelectorAll("[data-proof]")) {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.dataset.caption + ", " + link.dataset.sourceTitle;
      document.getElementById("proof-caption").textContent = image.alt;
      document.getElementById("proof-original").href = link.href;
      viewer.showModal();
    });
  }
  document.getElementById("proof-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target === viewer) {
      const bounds = viewer.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    }
  });
}
