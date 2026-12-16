(() => {
  "use strict";
  // Set only after the owner approves the collector and supplies their public site name.
  const site = "xiaobai-run";
  const prefix = "/xiaobai-run/";
  const version = /^\/xiaobai-run\/(v[1-8]|v81)\.html$/.exec(location.pathname);
  const lobby = location.pathname === prefix || location.pathname === prefix + "index.html";
  const allowed = location.origin === "https://linyf85.github.io"
    && (lobby || version) && window.self === window.top
    && navigator.globalPrivacyControl !== true && navigator.doNotTrack !== "1"
    && window.doNotTrack !== "1" && !navigator.webdriver
    && /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(site);
  if (!allowed) return;
  const token = version ? version[1] : "";
  let started = false;
  function record(path, title, event) {
    try {
      const url = new URL("https://" + site + ".goatcounter.com/count");
      url.searchParams.set("p", path);
      url.searchParams.set("t", title);
      url.searchParams.set("rnd", Date.now().toString(36) + Math.random().toString(36).slice(2));
      if (event) url.searchParams.set("e", "1");
      window.fetch(url.href, {mode: "no-cors", credentials: "omit", keepalive: true, referrerPolicy: "no-referrer", cache: "no-store"}).catch(() => {});
    } catch (_) { /* Analytics must never interrupt gameplay. */ }
  }
  if (token) {
    window.xiaobaiRecordStart = () => {
      if (started) return;
      started = true;
      record("start-game-" + token, "开始游戏 " + token.toUpperCase(), true);
    };
  }
  record(lobby ? prefix : prefix + token + ".html", lobby ? "小白，快跑！游戏大厅" : "小白，快跑！" + token.toUpperCase(), false);
})();
