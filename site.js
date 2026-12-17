/* Each link comes alive in its own color. Edit these to change the set (dark-mode versions below). */
/* Colors taken from the paintings, deepened just enough to read as text on white. */
var COLORS = ["#B83229","#2B5DAA","#1E5B44","#9A7616","#2878B5","#23706D"];
/* The four answers each get the main color of their painting's mood: red, blue, teal, ochre. */
var OPTION_COLORS = ["#B83229","#2B5DAA","#23706D","#9A7616"];

(function(){
  var set = COLORS;
  var links = document.querySelectorAll("main a:not(.btn), .nav a, .site-footer a:not(.brand)");
  for (var i = 0; i < links.length; i++) links[i].style.setProperty("--k", set[i % set.length]);
  var opts = document.querySelectorAll(".option");
  for (var o = 0; o < opts.length; o++) opts[o].style.setProperty("--k", OPTION_COLORS[o % OPTION_COLORS.length]);

  // Photos turn to color on hover; on phones (no hover) they come alive as they scroll into view.
  var noHover = window.matchMedia && window.matchMedia("(hover: none)").matches;
  if (noHover && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ e.target.classList.toggle("alive", e.isIntersecting); });
    }, { threshold: 0.6 });
    document.querySelectorAll(".photo").forEach(function(el){ io.observe(el); });
  }
})();
