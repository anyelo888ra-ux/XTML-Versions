(() => {
  "use strict";
  const KEY = "xtml-versions:v1";
  const catalog = {
    vscode: [
      {value:"1.0",label:"1.0 — Initial stable release (April 2016)",note:"Early VS Code interface era. This is an educational recreation, not a pixel-perfect historical build."},
      {value:"1.50",label:"1.50 — September 2020",note:"Selected historical milestone. Exact feature parity is not implied."},
      {value:"1.70",label:"1.70 — July 2022",note:"Selected historical milestone. Exact feature parity is not implied."},
      {value:"1.90",label:"1.90 — June 2024",note:"Selected historical milestone. Exact feature parity is not implied."}
    ],
    visualstudio: [
      {value:"2005",label:"Visual Studio 2005",note:"Classic generation interface recreation. Not the original IDE."},
      {value:"2010",label:"Visual Studio 2010",note:"Classic generation interface recreation. Not the original IDE."},
      {value:"2015",label:"Visual Studio 2015",note:"Generation-specific interface recreation. Not the original IDE."},
      {value:"2019",label:"Visual Studio 2019",note:"Generation-specific interface recreation. Not the original IDE."},
      {value:"2022",label:"Visual Studio 2022",note:"Generation-specific interface recreation. Not the original IDE."}
    ]
  };
  const $ = id => document.getElementById(id);
  let state = {product:null,version:null};
  try { const saved=JSON.parse(localStorage.getItem(KEY)||"null"); if(saved&&catalog[saved.product]?.some(v=>v.value===saved.version)) state=saved; } catch (_) {}
  const selector=$("selector"), version=$("version");
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(_){$("chosen-note").textContent+=" (Browser storage unavailable; selection is temporary.)";}}
  function refresh(){
    const item=catalog[state.product].find(v=>v.value===state.version);
    $("chosen-note").textContent=item?.note||"";
    $("code-product").textContent=state.product==="vscode"?"Visual Studio Code":"Microsoft Visual Studio";
    $("code-version").textContent=state.version;
    $("explorer-label").textContent=state.product==="vscode"?"OPEN EDITORS":"SOLUTION";
    save();
  }
  function choose(product){
    state.product=product;
    const options=catalog[product];
    if(!options.some(v=>v.value===state.version))state.version=options[options.length-1].value;
    version.replaceChildren(...options.map(item=>{const o=document.createElement("option");o.value=item.value;o.textContent=item.label;return o;}));
    version.value=state.version;
    $("chosen-title").textContent=product==="vscode"?"Visual Studio Code":"Microsoft Visual Studio";
    selector.classList.add("visible");
    document.querySelectorAll("[data-product]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.product===product)));
    refresh();
  }
  document.querySelectorAll("[data-product]").forEach(b=>b.addEventListener("click",()=>choose(b.dataset.product)));
  version.addEventListener("change",()=>{state.version=version.value;refresh();});
  $("open-simulator").addEventListener("click",()=>{
    $("window-title").textContent=(state.product==="vscode"?"Visual Studio Code":"Microsoft Visual Studio")+" · "+state.version+" · Simulation";
    selector.classList.remove("visible");$("workspace").classList.remove("hidden");$("workspace").classList.add("visible");
    $("workspace").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"});
  });
  $("back").addEventListener("click",()=>{$("workspace").classList.remove("visible");$("workspace").classList.add("hidden");selector.classList.add("visible");});
  $("reset").addEventListener("click",()=>{state={product:null,version:null};try{localStorage.removeItem(KEY);}catch(_){}selector.classList.remove("visible");$("workspace").classList.remove("visible");$("workspace").classList.add("hidden");document.querySelectorAll("[data-product]").forEach(b=>b.setAttribute("aria-pressed","false"));});
  if(state.product)choose(state.product);
})();