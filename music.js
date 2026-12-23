// songs.js holds the data. Each row below controls one remote audio preview.
function setupMusic() {
  const list = document.querySelector("#tracks");
  let currentAudio = null;
  let currentButton = null;

  function stopPreview() {
    if (!currentAudio) return;
    currentAudio.pause();
    currentButton.classList.remove("active");
    currentButton.querySelector("b").textContent = "Preview";
    currentButton = null;
    currentAudio = null;
  }

  async function togglePreview(song, button, link) {
    const wasPlaying = currentButton === button;
    stopPreview();
    if (wasPlaying) return;

    const audio = new Audio(song.preview);
    currentAudio = audio;
    currentButton = button;
    button.classList.add("active");
    button.querySelector("b").textContent = "Stop";

    // An older request can finish after the visitor has selected a different song.
    audio.onended = () => {
      if (currentAudio === audio) stopPreview();
    };
    try {
      await audio.play();
    } catch {
      if (currentAudio !== audio) return;
      stopPreview();
      button.querySelector("b").textContent = "Retry";
      link.textContent = "Open song";
    }
  }

  for (const song of songs) {
    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML =
      '<button class="track"><span><small></small></span><b>Preview</b></button><a target="_blank" rel="noopener">Spotify</a>';
    const button = row.querySelector("button");
    const link = row.querySelector("a");
    row.querySelector("span").prepend(song.title);
    row.querySelector("small").textContent = song.artist;
    link.href = song.url;
    link.setAttribute("aria-label", "Listen to " + song.title + " on Spotify");
    button.onclick = () => togglePreview(song, button, link);
    list.append(row);
  }
}
