// ==UserScript==
// @name         YouTube Ad Blocker (mobile and tablet)
// @name:bn      YouTube অ্যাড ব্লকার (মোবাইল ও ট্যাবলেট)
// @namespace    https://github.com/hr035209/youtube-ad-blocker
// @version      1.0.0
// @description  Removes YouTube video ads before they start and hides banner ads.
// @match        https://m.youtube.com/*
// @match        https://www.youtube.com/*
// @run-at       document-start
// @inject-into  page
// @grant        none
// @noframes
// @license      MIT
// @homepageURL  https://github.com/hr035209/youtube-ad-blocker
// @downloadURL  https://raw.githubusercontent.com/hr035209/youtube-ad-blocker/main/youtube-ad-blocker.user.js
// @updateURL    https://raw.githubusercontent.com/hr035209/youtube-ad-blocker/main/youtube-ad-blocker.user.js
// ==/UserScript==

(() => {
  "use strict";
  // If YouTube changes its site, these lists are what needs updating.
  const AD_KEYS = ["adPlacements", "adSlots", "playerAds", "adBreakHeartbeatParams"];
  const AD_PLAYER =
    ".html5-video-player.ad-showing, .html5-video-player.ad-interrupting";
  const SKIP_BUTTONS =
    ".ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern";
  const CSS = `
    ad-slot-renderer, ytm-companion-slot, ytm-promoted-sparkles-web-renderer,
    ytm-promoted-video-renderer, ytm-rich-item-renderer:has(ad-slot-renderer),
    #masthead-ad, #player-ads, ytd-ad-slot-renderer, ytd-in-feed-ad-layout-renderer,
    ytd-companion-slot-renderer, ytd-rich-item-renderer:has(ytd-ad-slot-renderer),
    ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-ads"],
    .ytp-ad-overlay-container { display: none !important; }
    .html5-video-player.ad-showing video,
    .html5-video-player.ad-interrupting video { opacity: 0 !important; }`;

  // The desktop extension already does this job on the same page.
  if (document.documentElement?.dataset.yasBlocker === "on") return;

  function clean(data) {
    if (!data || typeof data !== "object") return data;
    for (const item of Array.isArray(data) ? data : [data]) {
      for (const target of [item, item?.playerResponse]) {
        if (!target || typeof target !== "object") continue;
        for (const key of AD_KEYS) if (key in target) delete target[key];
      }
    }
    return data;
  }

  // First video: its data is written straight into the page.
  let initial = clean(window.ytInitialPlayerResponse);
  try {
    Object.defineProperty(window, "ytInitialPlayerResponse", {
      configurable: true,
      enumerable: true,
      get: () => initial,
      set: (value) => { initial = clean(value); },
    });
  } catch {
    // The page's own script ran first; the cleaning above already covered it.
  }

  // Later videos: their data arrives over the network.
  const parse = JSON.parse;
  JSON.parse = function (...args) {
    return clean(parse.apply(this, args));
  };
  const json = Response.prototype.json;
  Response.prototype.json = function () {
    return json.call(this).then(clean);
  };

  // Backup: an ad that starts anyway is muted, hidden and jumped to its end.
  // The length check makes sure the real video is never the one being jumped.
  let muted = null; // the video we muted, if it was not muted before
  setInterval(() => {
    const player = document.querySelector(AD_PLAYER);
    const video = player?.querySelector("video");
    if (!video) {
      if (muted) { muted.muted = false; muted = null; }
      return;
    }
    if (!video.muted) { video.muted = true; muted = video; }
    player.querySelectorAll(SKIP_BUTTONS).forEach((b) => b.click());
    const length = Number(player.getPlayerResponse?.()?.videoDetails?.lengthSeconds);
    if (!length || !Number.isFinite(video.duration)) return;
    if (Math.abs(video.duration - length) > 2 && video.currentTime < video.duration - 0.2) {
      video.currentTime = video.duration;
    }
  }, 100);

  function addStyle() {
    const style = document.createElement("style");
    style.textContent = CSS;
    document.documentElement.append(style);
  }
  if (document.documentElement) addStyle();
  else document.addEventListener("readystatechange", addStyle, { once: true });

  // There is no popup on a phone, so the first three visits show a short note.
  document.addEventListener("DOMContentLoaded", () => {
    let seen = 0;
    try {
      seen = Number(localStorage.getItem("yas-note")) || 0;
      localStorage.setItem("yas-note", String(seen + 1));
    } catch {}
    if (seen >= 3) return;
    const note = document.createElement("div");
    note.id = "yas-note";
    note.textContent = navigator.language.startsWith("bn")
      ? "অ্যাড ব্লকার চলছে" : "Ad blocker is running";
    note.style.cssText =
      "position:fixed;left:50%;bottom:72px;transform:translateX(-50%);z-index:99999;" +
      "background:#14532d;color:#fff;font:600 15px/1.4 system-ui,sans-serif;" +
      "padding:10px 18px;border-radius:10px;white-space:nowrap;pointer-events:none";
    document.body.append(note);
    setTimeout(() => note.remove(), 4000);
  });
})();
