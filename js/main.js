(function(){
var d=document;d.documentElement.classList.add("js");
var b=d.querySelector(".menu-btn"),n=d.getElementById("nav"),hd=d.querySelector(".hd");
function close(){if(n&&b){n.classList.remove("open");b.setAttribute("aria-expanded","false")}}
if(b&&n){b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o?"true":"false")});
n.addEventListener("click",function(e){if(e.target.closest("a"))close()});
d.addEventListener("keydown",function(e){if(e.key==="Escape")close()})}
var y=d.getElementById("yr");if(y)y.textContent=new Date().getFullYear();
function sc(){if(hd)hd.classList.toggle("sc",window.scrollY>8)}
window.addEventListener("scroll",sc,{passive:true});sc();
var rv=[].slice.call(d.querySelectorAll(".reveal"));
if("IntersectionObserver" in window){
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ro.unobserve(e.target)}})},{rootMargin:"200px 0px",threshold:0});
rv.forEach(function(el){if(el.getBoundingClientRect().top<window.innerHeight+200)el.classList.add("in");else ro.observe(el)});
var ls=[].slice.call(d.querySelectorAll('.nl a[href^="#"]'));
if(ls.length){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){ls.forEach(function(a){var on=a.getAttribute("href")==="#"+e.target.id;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")})}})},{rootMargin:"-40% 0px -55% 0px"});
ls.forEach(function(a){var s=d.querySelector(a.getAttribute("href"));if(s)so.observe(s)})}
}else{rv.forEach(function(el){el.classList.add("in")})}
var wg=d.getElementById("work-grid"),fb=[].slice.call(d.querySelectorAll(".fbtn"));
if(wg&&fb.length){
var cards=[].slice.call(wg.querySelectorAll(".wcard"));
fb.forEach(function(btn){btn.addEventListener("click",function(){
var f=btn.getAttribute("data-filter");
fb.forEach(function(x){var act=x===btn;x.classList.toggle("on",act);x.setAttribute("aria-pressed",act?"true":"false")});
wg.classList.toggle("is-filtered",f!=="all");
cards.forEach(function(c){var show=f==="all"||c.getAttribute("data-cat")===f;c.hidden=!show;if(show)c.classList.add("in")})
})})
}
})();
