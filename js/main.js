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

/* Keep the selected project page when returning from a case study. */
var work=d.getElementById("work");
if(work){
  var panels=work.querySelectorAll(".gallery-page");
  var pageNav=work.querySelector(".project-pages"), pager=work.querySelector(".project-switch");
  var currentPage=history.state?.projectPage || Number(new URLSearchParams(location.search).get("projects"));
  function displayProjects(page,animate){
    currentPage=page===2?2:1;
    panels.forEach(function(panel,i){panel.hidden=i+1!==currentPage});
    work.querySelectorAll(".project-pages button,.page-dots button").forEach(function(button){
      if(+button.dataset.page===currentPage)button.setAttribute("aria-current","page");
      else button.removeAttribute("aria-current");
    });
    pager.querySelectorAll(":scope > button").forEach(function(button){
      button.disabled=+button.dataset.page===currentPage;
    });
    if(animate && !RM){
      panels[currentPage-1].animate([
        {opacity:0,transform:"translateX("+((currentPage===2?1:-1)*Math.min(22,window.innerWidth*.03))+"px)"},
        {opacity:1,transform:"translateX(0)"}
      ],{duration:390,easing:"cubic-bezier(.22,1,.36,1)"});
    }
  }
  pageNav.hidden=pager.hidden=false;
  displayProjects(currentPage,false);
  work.addEventListener("click",function(event){
    var button=event.target.closest("button[data-page]");
    if(!button || +button.dataset.page===currentPage)return;
    displayProjects(+button.dataset.page,true);
    history.replaceState({...history.state,projectPage:currentPage},"");
    if(pager.contains(button)){
      pageNav.querySelector('[aria-current]').focus({preventScroll:true});
      work.scrollIntoView({behavior:RM?"instant":"smooth"});
    }
  });
}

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
d.querySelectorAll(".work-heading,.r2,.journey,.prototype,.uis").forEach(function(el){el.classList.add("reveal")});
var targets=[].slice.call(d.querySelectorAll(".r,.reveal,[data-split],#steps,#tools-row,#ai-grid"));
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

var copy=d.querySelector(".copy-email");
if(copy){
  var email=d.querySelector('.ct-link[href^="mailto:"]').textContent;
  copy.hidden=false;
  var resetLabel;
  copy.addEventListener("click",async function(){
    clearTimeout(resetLabel);
    try{
      await navigator.clipboard.writeText(email);
      copy.textContent="Email copied";
    }catch(error){
      window.prompt("Copy my email address",email);
    }
    resetLabel=setTimeout(function(){copy.textContent="Copy email"},2400);
  });
}
var demo=d.querySelector(".prototype");
if(demo){
  var frames=demo.querySelectorAll(".frame"), back=demo.querySelector(".back-step"), step=0;
  function showStep(next){
    var shouldFocusNext=next===0 || d.activeElement!==back;
    frames[step].hidden=true;
    step=next;
    frames[step].hidden=false;
    back.disabled=step===0;
    if(shouldFocusNext)frames[step].querySelector("button").focus({preventScroll:true});
  }
  demo.addEventListener("click",function(e){
    if(e.target.closest(".advance"))showStep((step+1)%frames.length);
    if(e.target===back && step>0)showStep(step-1);
  });
}
if(RM)return;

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
