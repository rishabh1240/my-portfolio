// All scene times are in seconds. The browser gives requestAnimationFrame milliseconds.
function setupIntro() {
  const intro = document.querySelector("#intro");
  const canvas = intro.querySelector("canvas");
  const context = canvas.getContext("2d");
  const codeStarts = 3.8;
  const photosStart = 8;
  const roomStart = 12;
  const nameStart = 15.6;
  const duration = 19;
  const height = 440;
  let frameId, startTime;

  const art = document.querySelector("#art");
  // Load the original photos before the three cards appear at eight seconds.
  const coding = new Image();
  coding.src = "photos/build-week.webp";
  const jersey = new Image();
  jersey.src = "photos/rishabh-124.webp";
  const album = document.querySelector(".album");
  const team = document.querySelector(".one");
  const room = document.querySelector("#room");

  // Use the same sequence of numbers each time. This keeps windows and roofs
  // in the same places between frames and on subsequent replays.
  let seed = 47;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }

  const buildings = [];
  for (let depth = 3; depth >= 1; depth--) {
    for (let column = -19; column <= 19; column++) {
      const isCenter = column === 0 && depth === 1;
      const building = {
        x: column * 104,
        depth,
        height: isCenter ? 100 : random() * 110 + 20,
        lights: [],
      };
      for (let windowIndex = 0; windowIndex < 90; windowIndex++) {
        building.lights.push(random() > 0.68);
      }
      buildings.push(building);
    }
  }

  function drawSkyline(progress, width) {
    const sky = context.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#322355");
    sky.addColorStop(0.5, "#fe8878");
    sky.addColorStop(0.7, "#ffcb8c");
    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);
    context.fillStyle = "#ffe8a9";
    context.beginPath();
    context.arc(width * 0.68, height * 0.4, 26, 0, 2 * Math.PI);
    context.fill();

    for (const building of buildings) {
      // As the camera approaches, nearby buildings grow faster than distant ones.
      const scale = height / 340 / (building.depth - 0.976 * progress ** 4);
      const x = width / 2 + (building.x + 90 * (1 - progress)) * scale;
      if (x + 50 * scale < 0 || x - 50 * scale > width) continue;
      const y = height * 0.48 + (60 - building.height) * scale;
      context.save();
      context.translate(Math.round(x), Math.round(y));
      context.scale(scale, scale);
      context.fillStyle = ["", "#17132c", "#563453", "#99536b"][building.depth];
      context.fillRect(-49, 0, 98, height / scale + 200);
      context.fillRect(-29, -10, 24, 10);
      context.fillRect(26, -32, 2, 32);
      building.lights.forEach((lit, index) => {
        // Five windows per row. Remainder selects the column and division the row.
        context.fillStyle = lit ? "#fa9c65" : "#2a2542";
        context.fillRect((index % 5) * 18 - 41, 10 + Math.floor(index / 5) * 22, 10, 12);
      });
      if (building.x === 0 && building.depth === 1) {
        context.fillStyle = "#ffdb8b";
        context.fillRect(-11, 27, 22, 22);
      }
      context.restore();
    }
  }

  function drawCode(seconds, width) {
    // Frame the desk, then bring up the editor over the lit monitor.
    context.fillStyle = "#111123";
    context.fillRect(0, 0, width, height);
    if (art.naturalWidth) {
      const frameWidth = Math.min(1600, (510 * width) / height);
      context.drawImage(
        art,
        Math.min(1672 - frameWidth, 940 - frameWidth / 2),
        220,
        frameWidth,
        510,
        0,
        0,
        width,
        height,
      );
    }
    context.save();
    context.globalAlpha = Math.min(1, seconds * 3);
    const editorWidth = Math.min(width, 505);
    context.translate((width - editorWidth) / 2, 0);
    width = editorWidth;
    context.fillStyle = "#2c2844";
    context.fillRect(0.09 * width, 0.13 * height, 0.82 * width, 0.53 * height);
    context.font = Math.min(width / 32, 18) + "px monospace";
    const lines = [
      "> contest.cpp",
      "while (!solved) {",
      "  try_another_idea();",
      "}",
      "> Accepted",
    ];
    const colors = ["#b0a4e4", "#ffd08c", "#ffc6be", "#ffd08c", "#88e9b3"];
    lines.forEach((line, index) => {
      // Start lines half a second apart and type 40 characters per second.
      const count = Math.max(0, Math.floor((seconds - index * 0.5) * 40));
      context.fillStyle = colors[index];
      context.fillText(line.slice(0, count), width * 0.14, height * (0.22 + index * 0.09));
    });
    context.restore();
  }

  // Frame the Kyrenis editor, album cover and actual jersey in square photos.
  function drawMemories(seconds, width) {
    context.fillStyle = "#18142a";
    context.fillRect(0, 0, width, height);
    if (team.naturalWidth) {
      context.globalAlpha = 0.18;
      const scale = Math.max(width / team.naturalWidth, height / team.naturalHeight);
      const w = team.naturalWidth * scale,
        h = team.naturalHeight * scale;
      context.drawImage(team, (width - w) / 2, (height - h) / 2, w, h);
      context.globalAlpha = 1;
    }
    const cards = [
      [coding, 150, 150, 640, 640],
      [album, 0, 0, album.naturalWidth, album.naturalHeight],
      [jersey, 495, 320, 1020, 1020],
    ];
    const size = Math.min(width * 0.345, height * 0.44);
    cards.forEach(([image, x, y, w, h], index) => {
      const elapsed = seconds - index * 1.1;
      if (elapsed < 0 || !image.naturalWidth) return;
      const progress = Math.min(elapsed * 2.6, 1);
      context.save();
      context.translate(
        width / 2 + (index - 1) * size * 0.82,
        height * 0.36 - (1 - progress) ** 2 * height,
      );
      context.rotate([-0.16, 0.09, -0.07][index]);
      context.fillStyle = "#f6ddb9";
      context.fillRect(-size * 0.53, -size * 0.53, size * 1.06, size * 1.14);
      // The original jersey photo is sideways. Rotate only the print inside the frame.
      if (image === jersey) context.rotate(-Math.PI / 2);
      context.drawImage(image, x, y, w, h, -size / 2, -size / 2, size, size);
      context.restore();
    });
  }

  function caption(title, subtitle) {
    document.querySelector("#line").textContent = title;
    document.querySelector("#sub").textContent = subtitle;
  }

  function drawFrame(now) {
    const seconds = (now - startTime) / 1000;
    const width = (height * canvas.clientWidth) / canvas.clientHeight;
    if (seconds >= duration) return finish();
    document.querySelector("#progress").style.width = (seconds / duration) * 100 + "%";
    if (seconds < codeStarts) {
      drawSkyline(seconds / codeStarts, width);
      caption("I never really had a grand plan.", "");
    } else if (seconds < photosStart) {
      drawCode(seconds - codeStarts, width);
      caption("I just followed the things that made me lose track of time.", "");
    } else if (seconds < roomStart) {
      const elapsed = seconds - photosStart;
      drawMemories(elapsed, width);
      const phrases = ["One more problem.", "One more song.", "One more over."];
      caption(phrases.slice(0, 1 + Math.floor(elapsed / 1.1)).join(" "), "");
    } else {
      // Reveal the live room underneath the canvas so the last frame lines up.
      const elapsed = seconds - roomStart;
      canvas.style.opacity = Math.max(0, 1 - elapsed * 2);
      room.style.transform = "scale(" + (1 + 0.32 * Math.max(0, 1 - elapsed / 3.6) ** 3) + ")";
      if (seconds < nameStart) {
        caption("And I’m still curious to see where it all takes me.", "");
      } else {
        intro.classList.add("signature");
        caption("RISHABH AGRAWAL", "Currently somewhere between curiosity and ambition.");
      }
    }
    intro.style.opacity = Math.min(1, (duration - seconds) / 0.75);
    frameId = requestAnimationFrame(drawFrame);
  }

  // The drawing uses 440 logical units vertically. Use the screen's pixel density
  // for the actual canvas, up to 12 million pixels to limit memory use.
  function resizeIntro() {
    const width = canvas.clientWidth;
    const screenHeight = canvas.clientHeight;
    if (!width || !screenHeight) return;
    const ratio = Math.min(
      window.devicePixelRatio || 1,
      Math.sqrt(12000000 / (width * screenHeight)),
    );
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(screenHeight * ratio);
    context.setTransform(
      (canvas.width * screenHeight) / (width * height),
      0,
      0,
      canvas.height / height,
      0,
      0,
    );
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
  }

  function finish() {
    cancelAnimationFrame(frameId);
    room.style.transform = "";
    intro.classList.remove("signature");
    canvas.style.opacity = "";
    intro.hidden = true;
    document.querySelector("main").inert = false;
    try {
      sessionStorage.setItem("room-intro", "seen");
    } catch {
      // Privacy settings may block storage. The intro still closes normally.
    }
  }

  function replay() {
    centerRoom();
    // Temporarily prevent keyboard focus from moving behind the intro.
    document.querySelector("main").inert = true;
    intro.hidden = false;
    intro.style.opacity = 1;
    resizeIntro();
    startTime = performance.now();
    frameId = requestAnimationFrame(drawFrame);
  }

  document.querySelector("#skip").onclick = finish;
  document.querySelector("#replay").onclick = replay;
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !intro.hidden) finish();
  });
  window.addEventListener("resize", () => {
    if (!intro.hidden) resizeIntro();
  });

  let seen = false;
  try {
    seen = sessionStorage.getItem("room-intro");
  } catch {
    // Without storage, treat a fresh page load as a first visit.
  }
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!location.hash && !seen && !reducedMotion) replay();
}
