(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var details = document.querySelector(".nav-details");

  if (details) {
    var summaryLabel = details.querySelector(".nav-toggle .sr-only");
    details.addEventListener("toggle", function () {
      if (summaryLabel) {
        summaryLabel.textContent = details.open ? "Close menu" : "Open menu";
      }
    });

    details.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (!link) return;
      if (window.matchMedia("(max-width: 860px)").matches) {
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
      if (window.matchMedia("(min-width: 861px)").matches && details.open) {
        details.removeAttribute("open");
      }
    });
  }

  var nodes = document.querySelectorAll("[data-reveal]");
  if (!nodes.length) return;

  if (reduce || !("IntersectionObserver" in window)) {
    nodes.forEach(function (el) {
      el.classList.add("is-in");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
  );

  nodes.forEach(function (el) {
    observer.observe(el);
  });
})();
