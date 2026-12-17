(function(){
var d=document,RM=window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches;
d.documentElement.classList.add("js");

var b=d.querySelector(".menu-btn"),n=d.getElementById("nav"),hd=d.querySelector(".hd");
function closeMenu(){if(n&&b){n.classList.remove("open");b.setAttribute("aria-expanded","false")}}
if(b&&n){
  b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o?"true":"false")});
  n.addEventListener("click",function(e){if(e.target.closest("a"))closeMenu()});
  d.addEventListener("keydown",function(e){if(e.key==="Escape")closeMenu()})
}
var y=d.getElementById("yr");if(y)y.textContent=new Date().getFullYear();
function onScroll(){if(hd)hd.classList.toggle("sc",window.scrollY>24)}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();

/* Word-by-word split reveal preserving inline highlight spans */
var splits=[].slice.call(d.querySelectorAll("[data-split]"));
splits.forEach(function(el){
  var idx=0,raw=el.textContent.trim();
  el.setAttribute("aria-label",raw);
  function wrapWords(text){
    return text.split(/(\s+)/).map(function(tok){
      if(!tok||/^\s+$/.test(tok))return tok;
      return '<span class="w" aria-hidden="true"><span style="--i:'+(idx++)+'">'+tok+'</span></span>';
    }).join("");
  }
  var out="";
  [].slice.call(el.childNodes).forEach(function(node){
    if(node.nodeType===3){out+=wrapWords(node.textContent)}
    else if(node.nodeType===1){
      if(node.tagName==="BR"){out+="<br>"}
      else if(node.classList.contains("lime-hl")){
        out+='<span class="lime-hl" aria-hidden="true">'+wrapWords(node.textContent)+'</span>';
      }else{
        var clone=node.cloneNode(false);
        clone.innerHTML=wrapWords(node.textContent);
        clone.setAttribute("aria-hidden","true");
        out+=clone.outerHTML;
      }
    }
  });
  el.innerHTML=out;
});

/* Scroll & initial viewport reveals */
var targets=[].slice.call(d.querySelectorAll(".r,.reveal,[data-split],#steps,#tools-row"));
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}
    });
  },{rootMargin:"60px 0px -4% 0px",threshold:.05});
  targets.forEach(function(el){
    if(el.getBoundingClientRect().top<window.innerHeight+40){el.classList.add("in","imm")}
    else{io.observe(el)}
  });
}else{
  targets.forEach(function(el){el.classList.add("in","imm")});
}
d.body.classList.add("go","imm");

/* Active nav section tracking */
var navLinks=[].slice.call(d.querySelectorAll('.nl a.l[href^="#"]'));
if(navLinks.length&&"IntersectionObserver" in window){
  var so=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        navLinks.forEach(function(a){
          var on=a.getAttribute("href")==="#"+e.target.id;
          a.classList.toggle("on",on);
          if(on)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current");
        });
      }
    });
  },{rootMargin:"-42% 0px -52% 0px"});
  navLinks.forEach(function(a){
    var sec=d.querySelector(a.getAttribute("href"));
    if(sec)so.observe(sec);
  });
}

if(RM)return;

/* Hero 3D mouse parallax */
var st=d.getElementById("stage");
if(st){
  var fs=[].slice.call(st.querySelectorAll(".f")),mx=0,my=0,cx=0,cy=0;
  window.addEventListener("mousemove",function(e){
    mx=e.clientX/window.innerWidth-.5;
    my=e.clientY/window.innerHeight-.5;
  },{passive:true});
  (function loop(){
    cx+=(mx-cx)*.07;cy+=(my-cy)*.07;
    st.style.transform="rotateX("+(-cy*7)+"deg) rotateY("+(cx*10)+"deg)";
    fs.forEach(function(f){
      var depth=+f.dataset.d||0;
      f.style.transform="translate3d("+(cx*depth*-1.2)+"px,"+(cy*depth*-1.2)+"px,"+depth+"px)";
    });
    requestAnimationFrame(loop);
  })();
}

/* Subtle project card preview scroll parallax */
var pzs=[].slice.call(d.querySelectorAll(".pcard-vis .pz")),tick=0;
if(pzs.length){
  function px(){
    tick=0;
    pzs.forEach(function(p){
      var r=p.parentNode.getBoundingClientRect();
      if(r.bottom<0||r.top>window.innerHeight)return;
      p.style.translate="0 "+((r.top+r.height/2-window.innerHeight/2)*-.035).toFixed(1)+"px";
    });
  }
  window.addEventListener("scroll",function(){if(!tick)tick=requestAnimationFrame(px)},{passive:true});
  px();
}

/* Magnetic hover on key CTAs */
[].slice.call(d.querySelectorAll("[data-mag]")).forEach(function(btn){
  btn.addEventListener("mousemove",function(e){
    var r=btn.getBoundingClientRect();
    btn.style.transition="color .35s";
    btn.style.transform="translate("+((e.clientX-r.left-r.width/2)*.2)+"px,"+((e.clientY-r.top-r.height/2)*.3)+"px)";
  });
  btn.addEventListener("mouseleave",function(){
    btn.style.transition="color .35s,transform .65s cubic-bezier(.22,1,.36,1)";
    btn.style.transform="";
  });
});
})();
