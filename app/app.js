// App für den Home-Bildschirm: offline spielbar, Hinweis zum Installieren. Gehört nicht in die Artefakt-Fassung.
"use strict";
{
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  // iPhones beenden Apps im Hintergrund ohne Vorwarnung, darum beim Verlassen sofort speichern
  addEventListener("visibilitychange", () => { if (document.hidden && S) save(); });
  // Safari und die installierte App haben getrennte Speicher: Der Hinweis steht darum schon vor der Gründung
  const KEY = "eiszeit.install", ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1), app = navigator.standalone || matchMedia("(display-mode:standalone)").matches;
  let no = null; try { no = localStorage.getItem(KEY); } catch (e) { /* kein Speicher */ }
  if (ios && !app && !no) {
    const show = () => {
      const f = document.querySelector(".start #found"); if (!f || document.querySelector("#inst") || no) return;
      const en = LANG === "en", d = document.createElement("div"); d.id = "inst"; d.setAttribute("translate", "no");
      d.innerHTML = en ? '<p><b>Play as an app</b>Tap Share, then “Add to Home Screen”. Do this before you found your club, because the app keeps its own save.</p><button type="button">Got it</button>'
        : '<p><b>Als App spielen</b>Tippe auf „Teilen“ und dann auf „Zum Home-Bildschirm“. Am besten vor der Gründung, denn die App hat einen eigenen Spielstand.</p><button type="button">Verstanden</button>';
      d.lastChild.onclick = () => { no = "1"; d.remove(); try { localStorage.setItem(KEY, "1"); } catch (e) { /* kein Speicher */ } };
      f.prepend(d);
    };
    new MutationObserver(show).observe(document.querySelector("#app"), { childList: true }); show();
  }
}
