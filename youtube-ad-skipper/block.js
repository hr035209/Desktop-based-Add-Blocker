// Runs inside the YouTube page, before its own code. Removes the ad entries
// from the player data so that the player has no ads to start.
// If YouTube renames these fields, this list is what needs updating.
(() => {
  const AD_KEYS = ["adPlacements", "adSlots", "playerAds", "adBreakHeartbeatParams"];

  try {
    if (localStorage.getItem("yas-enabled") === "false") return;
  } catch {}

  // Status for the popup, shared through attributes on <html>.
  let removed = 0;
  let leaked = 0;
  function report() {
    const root = document.documentElement;
    if (!root) return;
    root.dataset.yasBlocker = "on";
    root.dataset.yasRemoved = removed;
    root.dataset.yasLeaked = leaked;
  }

  function clean(data) {
    if (!data || typeof data !== "object") return data;
    for (const item of Array.isArray(data) ? data : [data]) {
      for (const target of [item, item?.playerResponse]) {
        if (!target || typeof target !== "object") continue;
        for (const key of AD_KEYS) {
          if (key in target) { delete target[key]; removed++; }
        }
      }
    }
    return data;
  }

  // First video: its data is written straight into the page.
  let initial;
  Object.defineProperty(window, "ytInitialPlayerResponse", {
    configurable: true,
    enumerable: true,
    get: () => initial,
    set: (value) => { initial = clean(value); },
  });

  // Later videos: their data arrives over the network.
  const parse = JSON.parse;
  JSON.parse = function (...args) {
    return clean(parse.apply(this, args));
  };
  const json = Response.prototype.json;
  Response.prototype.json = function () {
    return json.call(this).then(clean);
  };

  // Backup: an ad that starts anyway is jumped to its end. The length check
  // makes sure the real video is never the one being jumped.
  let inAd = false;
  setInterval(() => {
    report();
    const player = document.querySelector(
      ".html5-video-player.ad-showing, .html5-video-player.ad-interrupting"
    );
    if (player && !inAd) leaked++;
    inAd = !!player;
    if (!player || !document.documentElement.classList.contains("yas-on")) return;
    const video = player.querySelector("video");
    const length = Number(player.getPlayerResponse?.()?.videoDetails?.lengthSeconds);
    if (!video || !Number.isFinite(video.duration) || !length) return;
    if (Math.abs(video.duration - length) > 2 && video.currentTime < video.duration - 0.2) {
      video.currentTime = video.duration;
    }
  }, 100);
})();
