(function(){
  function anime(opts){
    const targets=[...(opts.targets||[])];
    targets.forEach((el,i)=>{ if(opts.opacity) el.style.opacity=Array.isArray(opts.opacity)?opts.opacity[1]:opts.opacity; if(opts.strokeDashoffset) el.style.strokeDashoffset=0; });
    return {play(){},pause(){}};
  }
  anime.stagger=(n)=> (_,i)=>i*n;
  anime.setDashoffset=(el)=>{try{return el.getTotalLength()}catch{return 0}};
  anime.timeline=()=>({add(opts){anime(opts);return this}});
  window.anime=anime;
})();
