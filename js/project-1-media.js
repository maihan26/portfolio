// Project 1 only: add fly-through and PDF links after the shared renderer.
document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("project-page");
  const story = root?.querySelector(".project-embed-section");
  if (!story) return;
  const video = document.createElement("section");
  video.className = "project-embed-section project-video-section";
  video.innerHTML = `
    <div class="project-materials-header">
      <p class="subtitle">Video</p>
      <h4>Elk Creek Fly-through</h4>
    </div>
    <div class="project-embed-card">
      <div class="project-video-frame">
        <iframe src="https://www.youtube.com/embed/AEPqEBP0Lro" title="Elk Creek fly-through" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
      <div class="project-embed-body">
        <p>Explore Elk Creek from above through this fly-through video. Video made by Jot Saini, project team member.</p>
        <a class="text-link" href="https://youtu.be/AEPqEBP0Lro" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
      </div>
    </div>`;
  story.before(video);
  root.querySelectorAll('.project-material-card a[href$=".pdf"]').forEach(link => {
    link.textContent = "Open PDF";
    const card = link.closest(".project-material-card");
    const preview = card.querySelector(".project-material-image");
    if (preview) {
      const anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.setAttribute("aria-label", "Open " + card.querySelector("h6").textContent + " PDF");
      preview.replaceWith(anchor);
      anchor.append(preview);
    }
  });
});
