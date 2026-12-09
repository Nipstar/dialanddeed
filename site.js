(function(){
  "use strict";
  var header = document.getElementById("site-header");
  function onScroll(){ header.classList.toggle("scrolled", window.scrollY > 30); }
  window.addEventListener("scroll", onScroll, { passive:true });
  onScroll();

  var burger = document.getElementById("burger");
  var menu = document.getElementById("mobile-menu");
  burger.addEventListener("click", function(){
    var open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  menu.addEventListener("click", function(e){
    if (e.target.tagName === "A") {
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded","false");
    }
  });

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.addEventListener("click", function(e){
    var nav = e.target.closest ? e.target.closest("[data-nav]") : null;
    if (!nav) return;
    var href = nav.getAttribute("href");
    if (href && href.charAt(0) === "#") {
      var target = document.querySelector(href === "#top" ? ".hero" : href);
      if (target) {
        e.preventDefault();
        history.pushState(null, "", href);
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      }
    }
  });

  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function(el){ io.observe(el); });
  }
})();
