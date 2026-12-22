// Small touches. The page reads fine without this file.
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The path: hovering, focusing or tapping a year shows its note in one reading line.
  var marks = document.querySelectorAll(".path li");
  var readout = document.querySelector(".readout");
  var current = document.querySelector(".path li.now");

  function show(li) {
    marks.forEach(function (m) { m.classList.remove("active"); });
    if (!li) return;
    li.classList.add("active");
    readout.textContent = li.querySelector(".note").textContent;
  }

  marks.forEach(function (li) {
    li.setAttribute("tabindex", "0");
    li.addEventListener("mouseenter", function () { show(li); });
    li.addEventListener("focus", function () { show(li); });
    li.addEventListener("click", function () { show(li); });
  });
  var path = document.querySelector(".path");
  if (path) path.addEventListener("mouseleave", function () { show(current); });
  if (current) show(current);

  // Blocks settle into place as they scroll into view.
  var blocks = document.querySelectorAll(".block, .sign");
  if (reduce || !("IntersectionObserver" in window)) return;

  blocks.forEach(function (el) { el.classList.add("reveal"); });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  blocks.forEach(function (el) { observer.observe(el); });
})();
