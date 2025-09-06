
const player = document.getElementById("player");
const playPause = document.getElementById("playPause");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

playPause.addEventListener("click", () => {
  if (player.paused) {
    player.play();
    playPause.textContent = "⏸️";
  } else {
    player.pause();
    playPause.textContent = "▶️";
  }
});

player.addEventListener("timeupdate", () => {
  progress.max = player.duration;
  progress.value = player.currentTime;
});

progress.addEventListener("input", () => {
  player.currentTime = progress.value;
});

volume.addEventListener("input", () => {
  player.volume = volume.value;
});
