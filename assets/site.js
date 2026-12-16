/* ysynko.de — the only script on the site. No cookies, no tracking, no external requests. */
(function () {
  "use strict";

  // 1) Refuse to be shown inside someone else's frame (GitHub Pages cannot send
  //    X-Frame-Options / frame-ancestors headers, so this is done on the page).
  if (window.top !== window.self) {
    try { window.top.location.replace(window.self.location.href); }
    catch (e) { document.documentElement.style.display = "none"; }
  }

  // 2) The contact address is not in the HTML source. It is assembled only when
  //    a visitor clicks the button, which keeps simple address harvesters away.
  document.querySelectorAll("[data-reveal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var addr = btn.getAttribute("data-reveal").split("").reverse().join("");
      var out = document.getElementById(btn.getAttribute("aria-controls"));
      if (!out) return;
      var a = document.createElement("a");
      a.href = "mailto:" + addr;
      a.textContent = addr;
      out.textContent = "";
      out.appendChild(a);
      out.hidden = false;
      btn.hidden = true;
      a.focus();
    });
  });
})();
