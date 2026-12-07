/* NextPlan hero: a code editor types out a client project, then shows "Deployed successfully". */
(function () {
  var pre = document.getElementById("heroCode"), toast = document.getElementById("heroToast");
  var glyphBox = document.querySelector(".hero-glyphs");
  if (!pre) return;
  if (glyphBox) {
    var words = ["<div>", "const", "</>", "{ }", "=>", "async", "fetch()", "npm run", "git push", "200 OK", "<html>", "deploy"];
    var row = []; for (var i = 0; i < 40; i++) row.push(words[i % words.length]);
    glyphBox.textContent = new Array(26).join(row.join("     ") + "\n"); // textContent: shown as text, never as page code
  }
  var LINES = [
    [["c", "// NextPlan Technologies"]],
    [["k", "const "], ["p", "project"], ["", " = {"]],
    [["", "  client: "], ["s", "\"Your Business\""], ["", ","]],
    [["", "  website: "], ["k", "true"], ["", ","]],
    [["", "  system: "], ["s", "\"Inventory & Sales\""], ["", ","]],
    [["", "  payments: ["], ["s", "\"MoMo\""], ["", ", "], ["s", "\"Card\""], ["", "],"]],
    [["", "};"]],
    [["k", "await "], ["f", "build"], ["", "(project);"]],
    [["f", "deploy"], ["", "(project); "], ["c", "// ✓ Live worldwide"]]
  ];
  var flat = [];
  LINES.forEach(function (ln, i) { ln.forEach(function (part) { for (var j = 0; j < part[1].length; j++) flat.push([i, part[0], part[1][j]]); }); });
  function draw(n) {
    var last = n ? flat[n - 1][0] : 0;
    pre.textContent = "";
    for (var i = 0; i <= last; i++) {
      var line = document.createElement("span"); line.className = "l";
      var run = null;
      for (var j = 0; j < n; j++) {
        if (flat[j][0] !== i) continue;
        if (!run || run.cls !== flat[j][1]) { run = { cls: flat[j][1], el: document.createElement("span") }; if (run.cls) run.el.className = run.cls; line.appendChild(run.el); }
        run.el.textContent += flat[j][2];
      }
      if (i === last) { var c = document.createElement("span"); c.className = "cur"; line.appendChild(c); }
      pre.appendChild(line);
    }
  }
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { draw(flat.length); toast.classList.add("on"); return; }
  var n = 0, timer = null;
  function tick() {
    if (document.hidden) { timer = setTimeout(tick, 800); return; } // pause when the tab isn't visible
    n++; draw(n);
    if (n < flat.length) { timer = setTimeout(tick, 28 + Math.random() * 40); return; }
    toast.classList.add("on");
    timer = setTimeout(function () { toast.classList.remove("on"); n = 0; timer = setTimeout(tick, 700); }, 4000);
  }
  draw(0);
  timer = setTimeout(tick, 600);
})();
