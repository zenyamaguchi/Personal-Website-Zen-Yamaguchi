(function () {
  var details = document.querySelector(".nav-details");
  if (!details) return;

  var summaryLabel = details.querySelector(".nav-toggle .sr-only");
  details.addEventListener("toggle", function () {
    if (summaryLabel) {
      summaryLabel.textContent = details.open ? "Close menu" : "Open menu";
    }
  });

  details.addEventListener("click", function (event) {
    var link = event.target.closest("a");
    if (!link) return;
    if (window.matchMedia("(max-width: 980px)").matches) {
      details.removeAttribute("open");
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && details.open) {
      details.removeAttribute("open");
      var summary = details.querySelector("summary");
      if (summary) summary.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.matchMedia("(min-width: 981px)").matches && details.open) {
      details.removeAttribute("open");
    }
  });
})();
