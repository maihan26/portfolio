// Project 3 only: make the poster thumbnail open the original PDF.
document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("project-page");
  if (!root) return;
  root.querySelectorAll('.project-material-card a[href$=".pdf"]').forEach(link => {
    link.textContent = "Open PDF";
    const card = link.closest(".project-material-card");
    const preview = card.querySelector(".project-material-image");
    if (!preview || preview.parentElement.tagName === "A") return;
    const anchor = document.createElement("a");
    anchor.href = link.href;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.setAttribute("aria-label", "Open " + card.querySelector("h6").textContent + " PDF");
    preview.replaceWith(anchor);
    anchor.append(preview);
  });
});
