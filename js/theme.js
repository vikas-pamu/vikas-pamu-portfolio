(function(){
  const root=document.documentElement;
  root.classList.add("js");
  function apply(mode){
    root.dataset.theme=mode;
    document.querySelector('meta[name="theme-color"]').content=mode==="dark"?"#151614":"#faf9f5";
    document.querySelectorAll("[data-mode]").forEach(button=>{
      button.setAttribute("aria-pressed",String(button.dataset.mode===mode));
    });
  }
  function restore(){
    let mode="light";
    try{if(localStorage.getItem("portfolio-theme")==="dark")mode="dark"}catch{}
    apply(mode);
  }
  restore();
  window.addEventListener("pageshow",restore);
  window.addEventListener("storage",restore);
  document.addEventListener("DOMContentLoaded",()=>{
    apply(root.dataset.theme);
    document.querySelector(".theme-picker").addEventListener("click",event=>{
      const button=event.target.closest("[data-mode]");
      if(!button)return;
      apply(button.dataset.mode);
      try{localStorage.setItem("portfolio-theme",button.dataset.mode)}catch{}
    });
  });
})();