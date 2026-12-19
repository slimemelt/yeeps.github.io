import { $ } from "../dom.js";

const box = $("player");
const video = $("stream-video");
const volume = $("player-volume");
const IDLE_MS = 2500;
let idle;

function wake() {
  box.classList.add("awake");
  clearTimeout(idle);
  idle = setTimeout(() => box.classList.remove("awake"), IDLE_MS);
}

function togglePlay() {
  if (video.paused) video.play();
  else video.pause();
}

function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (box.requestFullscreen) box.requestFullscreen();
  else video.webkitEnterFullscreen?.();
}

export function startControls() {
  $("player-play").addEventListener("click", togglePlay);
  video.addEventListener("click", togglePlay);
  video.addEventListener("play", () => box.classList.add("playing"));
  video.addEventListener("pause", () => box.classList.remove("playing"));
  $("player-mute").addEventListener("click", () => (video.muted = !video.muted));
  volume.addEventListener("input", () => {
    video.volume = volume.value;
    video.muted = volume.value === "0";
  });
  video.addEventListener("volumechange", () => {
    box.classList.toggle("muted", video.muted);
    volume.value = video.muted ? 0 : video.volume;
  });
  $("player-fullscreen").addEventListener("click", toggleFullscreen);
  box.addEventListener("pointermove", wake);
}
