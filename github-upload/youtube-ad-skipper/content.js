// If YouTube changes its page, these selectors are what needs updating.
const PLAYER = ".html5-video-player";
const AD_CLASSES = ["ad-showing", "ad-interrupting"];
const SKIP_BUTTONS =
  ".ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern";
const AD_SPEED = 16; // the fastest rate Chrome allows

let enabled = true;
let saved = null; // the viewer's own sound and speed, kept while an ad plays

function restore() {
  if (!saved) return;
  saved.video.muted = saved.muted;
  saved.video.playbackRate = saved.rate;
  saved = null;
}

function tick() {
  const player = [...document.querySelectorAll(PLAYER)].find((p) =>
    AD_CLASSES.some((c) => p.classList.contains(c))
  );
  const video = player && player.querySelector("video");

  if (!enabled || !video) {
    restore();
    return;
  }
  if (saved && saved.video !== video) restore();
  if (!saved) {
    saved = { video, muted: video.muted, rate: video.playbackRate };
  }
  video.muted = true;
  if (video.playbackRate !== AD_SPEED) video.playbackRate = AD_SPEED;
  player.querySelectorAll(SKIP_BUTTONS).forEach((b) => b.click());
}

function setEnabled(value) {
  enabled = value;
  document.documentElement.classList.toggle("yas-on", enabled);
  // block.js cannot read extension storage, so leave it a note for the next page load.
  try { localStorage.setItem("yas-enabled", String(enabled)); } catch {}
  tick();
}

chrome.storage.local.get({ enabled: true }, (s) => setEnabled(s.enabled));
chrome.storage.onChanged.addListener((changes) => {
  if (changes.enabled) setEnabled(changes.enabled.newValue);
});

setInterval(tick, 200);

chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (message !== "status") return;
  const { yasBlocker, yasRemoved, yasLeaked } = document.documentElement.dataset;
  reply({ active: yasBlocker === "on", removed: yasRemoved, leaked: yasLeaked });
});
