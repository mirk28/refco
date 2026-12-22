/* referral-code.org */
/*
 * Click count. When a visitor follows a link to an exchange, the page asks our own server once for
 * /besuch/<exchange>.txt. That request in the server log is the whole count: no cookie, nothing stored in
 * the browser, no identifier. The query says which kind of link it was (k: ref = sign-up link, page = the
 * exchange's own page for the code, bind = page for adding a code later) and where it sits among the
 * counted links of the page (pos of of). Runs only if the script tag carries data-clicks.
 */
(function (d) {
  var s = d.currentScript;
  if (!s || !s.hasAttribute("data-clicks") || !window.fetch) return;
  function count(ev) {
    // click: main button or keyboard; auxclick: middle button (opens the link in a new tab)
    if (ev.button !== (ev.type === "click" ? 0 : 1)) return;
    var a = ev.target && ev.target.closest ? ev.target.closest("a[data-exchange]") : null;
    if (!a) return;
    var x = String(a.getAttribute("data-exchange")).replace(/[^a-z0-9-]/g, "");
    var k = String(a.getAttribute("data-kind") || "ref").replace(/[^a-z]/g, "");
    if (!x) return;
    var all = d.querySelectorAll("a[data-exchange]");
    var pos = Array.prototype.indexOf.call(all, a) + 1;
    try {
      fetch("/besuch/" + x + ".txt?k=" + k + "&pos=" + pos + "&of=" + all.length, { cache: "no-store", credentials: "omit", keepalive: true }).catch(function () {});
    } catch (e) {}
  }
  d.addEventListener("click", count, true);
  d.addEventListener("auxclick", count, true);
})(document);
