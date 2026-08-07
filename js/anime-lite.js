(function(){
  function asTargets(targets){return targets instanceof NodeList||Array.isArray(targets)?[...targets]:(targets?[targets]:[])}
  function val(v,el,i){return typeof v==='function'?v(el,i):v}
  function anime(opts={}){
    const targets=asTargets(opts.targets), duration=opts.duration||600, easing=opts.easing||'ease', delayOpt=opts.delay||0;
    const animations=targets.map((el,i)=>{
      const delay=val(delayOpt,el,i)||0;
      const keyframes={};
      if(opts.strokeDashoffset){const from=Array.isArray(opts.strokeDashoffset)?val(opts.strokeDashoffset[0],el,i):el.style.strokeDashoffset; const to=Array.isArray(opts.strokeDashoffset)?opts.strokeDashoffset[1]:opts.strokeDashoffset; el.style.strokeDashoffset=from; keyframes.strokeDashoffset=[`${from}`,`${to}`];}
      if(opts.opacity){const from=Array.isArray(opts.opacity)?opts.opacity[0]:getComputedStyle(el).opacity; const to=Array.isArray(opts.opacity)?opts.opacity[1]:opts.opacity; el.style.opacity=from; keyframes.opacity=[from,to];}
      if(opts.translateY){const from=Array.isArray(opts.translateY)?opts.translateY[0]:0; const to=Array.isArray(opts.translateY)?opts.translateY[1]:opts.translateY; keyframes.transform=[`translateY(${from}px)`,`translateY(${to}px)`];}
      const a=el.animate(keyframes,{duration,delay,easing:easing.includes('Sine')?'ease-in-out':easing,fill:'forwards'});
      return a;
    });
    return {play(){animations.forEach(a=>a.play())},pause(){animations.forEach(a=>a.pause())},finished:Promise.all(animations.map(a=>a.finished.catch(()=>{})))};
  }
  anime.stagger=(n)=>(_,i)=>i*n;
  anime.setDashoffset=(el)=>{try{return el.getTotalLength()}catch{return 0}};
  anime.timeline=({autoplay=true}={})=>{let chain=Promise.resolve(); const api={add(opts){chain=chain.then(()=>anime(opts).finished);return api},play(){}};return api};
  window.anime=window.anime||anime;
})();
