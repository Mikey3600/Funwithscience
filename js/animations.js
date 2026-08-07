(function(){
  const NS='http://www.w3.org/2000/svg';
  const $=(tag,attrs={},kids=[])=>{const el=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));kids.forEach(k=>el.append(k));return el};
  const txt=(x,y,s,cls='label')=>$('text',{x,y,class:cls},[document.createTextNode(s)]);
  function callouts(svg,labels,components){
    const rawAnchors=[[62,35],[105,52],[151,62],[128,86],[84,91],[174,83],[110,113],[42,104]];
    const clean=(lab)=> (typeof lab==='string'?lab:lab.text).replace(/^\d+\s*/, '').split(' — ')[0];
    const source=(components&&components.length?components:labels).slice(0,10);
    const items=source.map((item,i)=>({
      i,
      text:item.label||clean(item),
      anchor:item.pin||rawAnchors[i]||[110,75],
      label:item.callout||null
    }));
    const left=items.filter(it=>it.anchor[0]<110).sort((a,b)=>a.anchor[1]-b.anchor[1]);
    const right=items.filter(it=>it.anchor[0]>=110).sort((a,b)=>a.anchor[1]-b.anchor[1]);
    const place=(group,side)=>{
      const slots=group.length<=1?[75]:Array.from({length:group.length},(_,i)=>22+i*(92/(group.length-1)));
      group.forEach((it,slot)=>{
        const [ax,ay]=it.anchor;
        const labelX=it.label?it.label[0]:(side==='left'?7:213);
        const labelY=it.label?it.label[1]:slots[slot];
        const textAnchor=side==='left'?'start':'end';
        const underlineEnd=side==='left'?54:166;
        const elbowX=side==='left'?60:160;
        const textOffset=side==='left'?0:-2;
        const underlineStart=side==='left'?labelX+28:labelX-28;
        svg.append(
          $('circle',{id:`callout-target-${it.i+1}`,class:'datum callout-marker',cx:ax,cy:ay,r:2.3}),
          $('path',{class:'label-line',d:`M${underlineStart} ${labelY+2} H${underlineEnd} L${elbowX} ${labelY+2} L${ax} ${ay}`}),
          txt(labelX+textOffset,labelY,`${it.i+1} ${it.text}`,'label callout-label')
        );
        svg.lastChild.setAttribute('text-anchor',textAnchor);
      });
    };
    place(left,'left'); place(right,'right');
  }
  function technical(svg,d){const isRocket=d.type==='rocket'||d.type==='launch'||d.type==='history', isJet=d.type==='jet', isOrbit=d.type==='orbit';
    if(d.id==='space-shuttle-orbiter-cutaway'){
      svg.append(
        $('path',{class:'part fill-light',d:'M22 72 C30 54 48 46 70 43 L126 39 C147 38 163 47 173 62 L197 72 C165 81 132 85 95 86 L52 88 C37 87 27 82 22 72Z'}),
        $('path',{class:'part',d:'M72 47 L134 23 L146 33 L113 67 M72 85 L134 127 L146 117 L113 67'}),
        $('path',{class:'part thin',d:'M57 50 C67 63 67 77 57 87 M82 43 L83 86 M101 41 L102 85 M126 40 L126 82 M150 48 L150 78'}),
        $('rect',{class:'part thin',x:75,y:49,width:49,height:28,rx:3}),
        $('path',{class:'accent-line',d:'M116 84 L136 116 M116 50 L136 32'}),
        $('path',{class:'part',d:'M173 62 C185 58 195 61 203 70 C194 79 184 82 173 78'}),
        $('circle',{class:'part',cx:188,cy:64,r:3}),$('circle',{class:'part',cx:193,cy:70,r:3}),$('circle',{class:'part',cx:188,cy:76,r:3}),
        $('path',{class:'flow',d:'M27 72 C38 68 45 68 55 72 M151 55 l16 -8 M151 79 l16 8'}),
        txt(80,135,'Space Shuttle Orbiter planform/cutaway: length 37.24 m; wingspan 23.79 m','micro')
      );
      callouts(svg,d.labels||[],d.components||[]);
      return;
    }
    if(isRocket){svg.append($('path',{class:'part',d:'M96 12 h28 l8 30 v31 l-18 42 h-8 L88 73 V42 Z'}),$('path',{class:'part thin',d:'M96 42 h28 M88 73 h44 M103 12 V4 h14 v8 M99 24 h22 M99 33 h22 M94 53 h34'}),$('path',{class:'flow',d:'M54 16 C77 26 88 39 101 56 M166 16 C143 26 132 39 119 56 M110 73 v55'}),$('path',{class:'accent-line',d:'M103 76 C99 92 91 111 78 136 M117 76 C121 92 129 111 142 136'})); for(let x=101;x<=119;x+=6)svg.append($('path',{class:'thin',d:`M${x} 42 v30`}));}
    else if(isJet){svg.append($('path',{class:'part',d:'M12 74 C42 35 178 34 210 72 C178 107 42 108 12 74Z'}),$('path',{class:'part thin',d:'M43 48 C65 65 65 82 43 100 M75 45 v57 M88 47 v53 M101 50 v47 M137 52 v42 M151 55 v36 M167 59 v28'}),$('rect',{class:'part',x:108,y:55,width:27,height:36,rx:3}),$('path',{class:'flow',d:'M8 72 H211 M36 48 C84 33 154 36 205 57 M36 99 C84 112 154 107 205 88'})); for(let a=0;a<12;a++)svg.append($('path',{class:'part thin rotor',d:`M64 73 l${24*Math.cos(a*Math.PI/6)} ${24*Math.sin(a*Math.PI/6)}`}));}
    else if(isOrbit){svg.append($('circle',{class:'fill-light',cx:91,cy:75,r:11}),$('ellipse',{class:'part',cx:112,cy:75,rx:86,ry:38}),$('ellipse',{class:'part thin',cx:112,cy:75,rx:47,ry:21}),$('path',{class:'flow',d:'M65 93 C96 125 162 110 198 75'}),$('circle',{class:'part mover',cx:26,cy:75,r:4}),$('path',{class:'accent-line',d:'M91 75 H198 M112 37 v76'}));}
    else {svg.append($('rect',{class:'part',x:76,y:43,width:68,height:54,rx:5}),$('path',{class:'part thin',d:'M28 58 h42 v32 H28 Z M150 58 h42 v32 h-42 Z M70 74 h80 M89 43 v54 M109 43 v54 M129 43 v54'}),$('path',{class:'flow',d:'M17 120 C65 101 147 101 204 120 M110 18 v105 M38 38 L183 110'}),$('circle',{class:'accent-line rotor',cx:110,cy:70,r:19}));}
    svg.append($('path',{class:'datum',d:'M14 132 H206 M18 128 v8 M202 128 v8'}),txt(73,145,(d.specs&&d.specs[0])?`${d.specs[0].label}: ${d.specs[0].value}`:d.title,'micro'));
    callouts(svg,d.labels||[],d.components||[]);
  }
  function base(id,title,type,labels=[],d={}){const svg=$('svg',{viewBox:'0 0 220 150',class:'svg-diagram',role:'img','aria-labelledby':`${id}-title`});svg.append($('title',{id:`${id}-title`},[document.createTextNode(title)])); svg.dataset.type=type; svg.dataset.diagramId=id; technical(svg,{...d,id,title,type,labels}); return svg}
  function prep(svg){svg.querySelectorAll('.part,.line,.flow,.accent-line,.label-line,.datum,.thin').forEach(el=>{try{const len=el.getTotalLength();el.style.strokeDasharray=len;el.style.strokeDashoffset=len}catch{}});svg.querySelectorAll('.label,.micro').forEach(el=>{el.style.opacity=0;el.style.transform='translateY(5px)'})}
  function animate(svg){if(!svg) return; if(!window.anime){svg.querySelectorAll('.part,.line,.flow,.accent-line,.label-line,.datum,.thin').forEach(el=>{el.style.strokeDasharray='';el.style.strokeDashoffset=''});svg.querySelectorAll('.label,.micro').forEach(el=>{el.style.opacity=1;el.style.transform='' }); return;} prep(svg); const tl=anime.timeline({autoplay:true}); tl.add({targets:svg.querySelectorAll('.part,.line,.flow,.accent-line,.datum,.thin'),strokeDashoffset:[anime.setDashoffset,0],easing:'easeInOutSine',duration:900,delay:anime.stagger(18)}).add({targets:svg.querySelectorAll('.label-line'),strokeDashoffset:[anime.setDashoffset,0],duration:360,delay:anime.stagger(35)},'-=100').add({targets:svg.querySelectorAll('.label,.micro'),opacity:[0,1],translateY:[5,0],duration:420,delay:anime.stagger(45)},'-=120'); return tl;}
  window.DiagramArt={create:base,animate};
})();
