(function () {
  var root = document.documentElement;

  function isDark() {
    var t = root.getAttribute("data-theme");
    if (t === "dark") return true;
    if (t === "light") return false;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  var toggle = document.getElementById("theme-toggle");
  function labelToggle() { toggle.textContent = isDark() ? "Light mode" : "Dark mode"; }
  toggle.addEventListener("click", function () {
    root.setAttribute("data-theme", isDark() ? "light" : "dark");
    labelToggle();
  });
  labelToggle();

  var clock = document.getElementById("clock");
  function tick() {
    try {
      var t = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Africa/Lagos" }).format(new Date());
      clock.textContent = t + " WAT";
    } catch (e) { clock.textContent = "WAT"; }
  }
  tick();
  setInterval(tick, 30000);

  var copyBtn = document.getElementById("copy-email");
  var emailEl = document.getElementById("email-text");
  function selectEmail() {
    var r = document.createRange();
    r.selectNodeContents(emailEl);
    var s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
  }
  copyBtn.addEventListener("click", function () {
    var text = emailEl.textContent;
    function done(msg) {
      copyBtn.textContent = msg;
      setTimeout(function () { copyBtn.textContent = "Copy"; }, 1600);
    }
    try {
      navigator.clipboard.writeText(text).then(function () { done("Copied"); }, function () { selectEmail(); done("Selected"); });
    } catch (e) { selectEmail(); done("Selected"); }
  });
})();
