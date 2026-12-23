// One entry per Room index button. The SVG viewBox is 1000 by 563.
// M starts a path, L draws a line, H and V go across or down, Q curves, Z closes.
// Several outlines can point to one section. The lamp has no destination.
const roomObjects = [
  {
    object: "Window",
    label: "The story so far.",
    section: "journey",
    outlines: ["M77 60 H245 Q269 186 302 236 L282 331 H21 L4 237 Q66 177 77 60Z"],
  },
  {
    object: "Laptop",
    label: "Projects",
    section: "projects",
    outlines: ["M400 270 L466 268 474 320 498 326 498 330 432 337 407 330Z"],
  },
  {
    object: "Monitor",
    label: "Competitive programming",
    section: "cp",
    outlines: [
      "M478 212 H651 V304 H574 V316 H584 V319 H547 V316 H556 V304 H478Z",
      "M508 321 H601 L606 338 H504Z",
    ],
  },
  {
    object: "Lanyard",
    label: "Go For Gold – Winter Camp",
    section: "camp",
    outlines: [
      "M520 339 H528 L536 390 540 339 H548 L540 414 V433 H547 V462 H526 V433 H533 V414Z",
    ],
  },
  {
    object: "Headphones",
    label: "On repeat",
    section: "music",
    outlines: [
      "M688 278 Q687 251 709 250 Q730 251 732 278 L729 282 Q741 295 726 311 L715 313 Q707 309 710 295 Q713 279 725 279 Q723 257 709 257 Q695 257 694 279 Q707 278 709 299 Q711 312 701 312 Q681 308 688 285 L691 280Z",
      "M743 259 L802 260 801 267 Q831 292 795 322 L794 328 734 323Z",
    ],
  },
  {
    object: "Photo board",
    label: "Camp memories",
    section: "memories",
    outlines: ["M505 106 H684 V205 L505 203Z"],
  },
  {
    object: "Jersey",
    label: "Cricket",
    section: "cricket",
    outlines: [
      "M741 101 Q762 117 783 101 L807 114 825 157 803 172 800 167 802 233 Q762 242 721 233 L724 167 720 172 698 158 717 116Z",
      "M838 279 Q842 276 849 279 L840 351 Q841 360 849 362 L835 496 Q823 501 808 496 L822 362 Q832 358 832 350Z",
    ],
  },
  {
    object: "Bookshelf",
    label: "Skills",
    section: "skills",
    // Each closed outline follows the books and leaves the storage box untouched.
    outlines: [
      "M867 212 V163 H875 V170 H883 V178 H889 V164 H897 V170 H905 V176 H914 V212 Z M867 286 V227 H875 V234 H881 V227 H889 V234 H902 V227 H911 V240 H923 V227 H942 V235 H951 V227 H970 V237 H978 V227 H989 V236 H999 V286 Z M867 355 V300 H875 V307 H880 V301 H887 V313 H897 V321 H915 V308 H929 V301 H940 V308 H957 V301 H966 V305 H980 V300 H999 V355 Z M944 423 V372 H956 V377 H968 V374 H980 V378 H990 V375 H999 V423 Z M867 489 V430 H875 V436 H883 V429 H893 V437 H904 V432 H920 V440 H934 V442 H953 V489 Z",
    ],
  },
  {
    object: "Trophy & certificate",
    label: "Achievements",
    section: "achievements",
    outlines: [
      "M910 93 L920 91 921 86 925 86 926 91 934 93 Q951 88 934 112 L926 118 924 121 925 130 931 132 V144 H913 V132 L919 129 920 119 Q905 112 903 98 Q903 91 910 93Z",
      "M923 164 H981 V213 H923Z",
    ],
  },
  {
    object: "Notebook",
    label: "What’s next",
    section: "next",
    outlines: [
      "M656 343 L668 327 Q690 323 701 328 Q714 324 741 330 L736 345 699 344 695 347 691 344Z",
    ],
  },
  {
    object: "Phone",
    label: "Contact",
    section: "contact",
    outlines: ["M746 341 L762 330 781 332 765 346Z"],
  },
  {
    object: "Lamp",
    label: "Toggle lighting",
    section: null,
    outlines: [
      "M385 314 L376 243 Q366 235 378 228 L428 191 434 189 Q434 169 445 173 L448 177 454 177 460 191 Q472 193 478 207 L440 223 Q435 209 444 195 L432 198 386 237 396 313Z",
    ],
  },
  {
    object: "Portrait",
    label: "About me",
    section: "about",
    outlines: [],
  },
];

// The intro also calls this when replaying. On narrow screens the desk sits
// slightly to the right of centre, so show 58% of the available scroll distance.
function centerRoom() {
  const view = document.querySelector("#view");
  const room = document.querySelector("#room");
  view.scrollLeft = (room.offsetWidth - view.clientWidth) * 0.58;
}

function setupRoom() {
  const room = document.querySelector("#room");
  const menu = document.querySelector("#content").closest("dialog");
  const hint = document.querySelector("#hint");
  const hintsButton = document.querySelector("#hints");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let transitioning = false;

  function chooseObject(item) {
    if (menu.open) menu.close();
    if (item.section) {
      location.hash = item.section;
    } else {
      const night = room.classList.toggle("night");
      document.querySelector("#lamp").setAttribute("aria-pressed", String(night));
    }
  }

  function openMenu() {
    const content = document.querySelector("#content");
    content.innerHTML = '<div class="grid"></div>';
    for (const item of roomObjects) {
      const button = document.createElement("button");
      const objectName = document.createElement("small");
      objectName.textContent = item.object;
      button.append(objectName, item.label);
      button.onclick = () => chooseObject(item);
      content.querySelector(".grid").append(button);
    }
    menu.showModal();
    menu.scrollTop = 0;
  }

  function showHint(item, path) {
    const box = path.getBoundingClientRect();
    const artwork = room.getBoundingClientRect();
    hint.textContent = item.label;
    if (!item.section)
      hint.textContent = room.classList.contains("night") ? "Light on" : "Light off";

    // Measure after changing the label. Keep its edges inside the window, then
    // subtract the room's offset to convert screen coordinates to room coordinates.
    const margin = hint.offsetWidth / 2 + 8;
    const center = box.left + box.width / 2;
    const position = Math.max(margin, Math.min(innerWidth - margin, center));
    hint.style.left = position - artwork.left + "px";
    // The label sits above most objects. On the window, move it inside the
    // glass if it would otherwise run underneath the profile or menu buttons.
    const header = document.querySelector("header");
    const controlsBottom = Math.max(
      ...Array.from(header.children, (control) => control.getBoundingClientRect().bottom),
    );
    const above = box.top - 10;
    const inside = Math.max(box.top, controlsBottom) + 10 + hint.offsetHeight;
    const bottom = above - hint.offsetHeight < controlsBottom + 8 ? inside : above;
    hint.style.top = bottom - artwork.top + "px";
  }

  async function activate(item, path) {
    if (transitioning) return;
    if (!item.section || reducedMotion.matches) {
      chooseObject(item);
      if (!item.section) showHint(item, path);
      return;
    }
    transitioning = true;
    path.classList.add("chosen");
    hint.hidden = true;
    try {
      await revealSection(path, document.getElementById(item.section));
    } finally {
      // Restore interaction even if the browser cancels an animation.
      hint.hidden = false;
      hint.textContent = "";
      path.classList.remove("chosen");
      transitioning = false;
    }
  }

  function addOutline(item, coordinates) {
    // SVG needs a namespace so the browser interprets the coordinates as a path.
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", coordinates);
    path.setAttribute("tabindex", "0");
    path.setAttribute("role", "button");
    path.setAttribute("aria-label", item.label);
    if (!item.section) path.id = "lamp";
    document.querySelector("#spots").append(path);

    // Keep mouse clicks from leaving a rectangular focus ring on the lamp.
    path.onmousedown = (event) => {
      if (event.button === 0) event.preventDefault();
    };
    path.onpointerenter = () => showHint(item, path);
    path.onfocus = () => showHint(item, path);
    path.onpointerleave = () => {
      hint.textContent = "";
    };
    path.onblur = () => {
      hint.textContent = "";
    };
    path.onclick = () => activate(item, path);
    path.onkeydown = (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate(item, path);
      }
    };
  }

  for (const item of roomObjects) {
    for (const coordinates of item.outlines) addOutline(item, coordinates);
  }
  document.querySelector("#profile").onclick = () => {
    location.hash = "about";
  };
  hintsButton.onclick = () => {
    const visible = room.classList.toggle("labels");
    hintsButton.setAttribute("aria-pressed", String(visible));
  };
  document.querySelector("#menu").onclick = openMenu;
  document.querySelector("#close").onclick = () => menu.close();
  menu.onclick = (event) => {
    if (event.target === menu) menu.close();
  };
  centerRoom();
  window.addEventListener("resize", centerRoom);
}

// Cover the screen from the chosen object, move to the section, then fade out.
async function revealSection(path, section) {
  const iris = document.querySelector("#iris");
  const box = path.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  // Pythagoras gives the distance to the farthest corner.
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const circle = (size) => "circle(" + size + "px at " + x + "px " + y + "px)";
  // Zoom towards the actual shelf, including when the room is panned on mobile.
  const shelf = section.id === "skills";
  let zoom;
  if (shelf) {
    const view = document.querySelector("#view");
    const origin = x + "px " + (y - view.getBoundingClientRect().top) + "px";
    zoom = view.animate(
      [
        { transformOrigin: origin, transform: "scale(1)" },
        { transformOrigin: origin, transform: "scale(2.6)" },
      ],
      { duration: 700, easing: "ease-in", fill: "forwards" },
    );
  }
  iris.hidden = false;
  const cover = iris.animate([{ clipPath: circle(0) }, { clipPath: circle(radius) }], {
    duration: 380,
    delay: shelf ? 340 : 0,
    fill: "both",
    easing: "cubic-bezier(.65,0,.35,1)",
  });
  try {
    await cover.finished;
    history.pushState(null, "", "#" + section.id);
    section.scrollIntoView({ behavior: "instant", block: "start" });
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
    section.animate(
      [
        { opacity: 0.5, transform: "translateY(22px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 420, easing: "ease-out" },
    );
    await iris.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).finished;
  } finally {
    iris.hidden = true;
    zoom?.cancel();
    cover.cancel();
  }
}
