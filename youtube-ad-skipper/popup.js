// Texts live in _locales; the browser picks the viewer's language, or English.
const t = (key) => chrome.i18n.getMessage(key);
const byId = (id) => document.getElementById(id);

document.documentElement.lang = chrome.i18n.getUILanguage();
document.documentElement.dir = t("@@bidi_dir");
byId("toggle").textContent = t("toggle");
byId("note").textContent = t("refreshNote");

const box = byId("enabled");
chrome.storage.local.get({ enabled: true }, (s) => { box.checked = s.enabled; });
box.addEventListener("change", () => chrome.storage.local.set({ enabled: box.checked }));

const version = `${t("version")} ${chrome.runtime.getManifest().version}`;
chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
  chrome.tabs.sendMessage(tab.id, "status", (s) => {
    const running = !chrome.runtime.lastError && s && s.active;
    byId("status").textContent = running
      ? `${version}\n✅ ${t("active")}\n${t("removed")}: ${s.removed}\n${t("leaked")}: ${s.leaked}`
      : `${version}\n❌ ${t("inactive")}`;
  });
});
