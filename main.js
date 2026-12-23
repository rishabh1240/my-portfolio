// Entry point. Deferred scripts run in the order shown in index.html.
// Build the camp gallery before attaching the photo viewer to its images.
setupGalleries();
setupPhotoViewer();
setupReturnButton();
setupRoom();
setupMusic();
setupGame();
setupSkills();
setupIntro();

function setupGalleries() {
  createGallery("#memories .gallery", [
    ["photos/11.webp", "The team behind the camp."],
    ["photos/0.webp", "The Vedantu visit. I helped guide the NST Bengaluru campus tour."],
    ["photos/1.webp", "A break with the volunteer team."],
    ["photos/boardroom.webp", "Planning the day with the Winter Camp team."],
    ["photos/2.webp", "My view from the operations desk."],
  ]);
}

function createGallery(selector, photos) {
  const gallery = document.querySelector(selector);
  gallery.innerHTML =
    '<img><p aria-live="polite"></p><div class="pair"><button class="chip">Previous</button><span></span><button class="chip">Next</button></div>';
  const image = gallery.querySelector("img");
  const caption = gallery.querySelector("p");
  const counter = gallery.querySelector("span");
  const [previous, next] = gallery.querySelectorAll("button");

  let index = 0;
  function displayPhoto() {
    const [file, description] = photos[index];
    image.src = file;
    image.alt = description;
    caption.textContent = description;
    counter.textContent = index + 1 + " / " + photos.length;
  }
  previous.onclick = () => {
    index = index === 0 ? photos.length - 1 : index - 1;
    displayPhoto();
  };
  next.onclick = () => {
    index = (index + 1) % photos.length;
    displayPhoto();
  };
  displayPhoto();
}

function setupPhotoViewer() {
  const viewer = document.querySelector("#viewer");
  const imageArea = document.querySelector("#imageArea");
  const fullPhoto = imageArea.querySelector("img");
  const zoomButton = document.querySelector("#zoom");
  const closeButton = document.querySelector("#dismiss");

  function setActualSize(enabled) {
    imageArea.classList.toggle("actual", enabled);
    zoomButton.textContent = enabled ? "Fit to screen" : "Actual size";
    imageArea.scrollTo(0, 0);
  }

  function openPhoto(image) {
    // Read the current source on click because galleries reuse one image element.
    fullPhoto.src = image.currentSrc || image.src;
    fullPhoto.alt = image.alt;
    // Prefer the caption the visitor saw on the page. Alt text describes the
    // image for screen readers, so it may sound out of place under a photo.
    const caption = image.closest("figure")?.querySelector("figcaption");
    document.querySelector("#photoTitle").textContent =
      caption?.textContent.trim() || image.alt;
    setActualSize(false);
    viewer.showModal();
    closeButton.focus({ preventScroll: true });
  }
  function toggleZoom() {
    setActualSize(!imageArea.classList.contains("actual"));
  }
  zoomButton.onclick = toggleZoom;
  fullPhoto.onclick = toggleZoom;
  closeButton.onclick = () => viewer.close();
  viewer.onclick = (event) => {
    if (event.target === viewer || event.target === imageArea) viewer.close();
  };
  document.querySelectorAll("#pages img").forEach((image) => {
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.title = "View larger";
    image.onclick = () => openPhoto(image);
    image.onkeydown = (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openPhoto(image);
      }
    };
  });
}

function setupReturnButton() {
  const dock = document.querySelector("#dock");
  document.querySelector("#top").onclick = () => {
    location.hash = "home";
  };
  // The browser tells us when the room enters or leaves the viewport.
  const observer = new IntersectionObserver(
    ([entry]) => {
      dock.hidden = entry.isIntersecting;
    },
    { threshold: 0.15 },
  );
  observer.observe(document.querySelector("#hero"));
}

// Paste the new repository URL here once it is public.
// On GitHub Pages, the project name is already in the page URL.
const portfolioRepository = "";
const sourceLink = document.getElementById("portfolio-source");
const projectName = location.pathname.split("/")[1];
const onGitHubPages = location.hostname === "rishabh1240.github.io";
if (portfolioRepository || (onGitHubPages && /^[a-z0-9_-]+$/i.test(projectName))) {
  sourceLink.href = portfolioRepository || "https://github.com/rishabh1240/" + projectName;
  sourceLink.hidden = false;
}
