/* Search Converts interactive heroes: leak meter, locked door, 5-second phone test */
(function(){'use strict';
var D=document,W=window,NS='http://www.w3.org/2000/svg';
var RM=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(n,a){var e=D.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e}
function visible(node,cb){if(!('IntersectionObserver' in W)){cb(true);return}var io=new IntersectionObserver(function(es){es.forEach(function(e){cb(e.isIntersecting)})},{threshold:.15});io.observe(node)}

/* ---------------- LEAK METER ---------------- */
(function(){
 var box=D.getElementById('lk');if(!box)return;
 var SRC=['#4285f4','#34a853','#f97316','#8b5cf6'];
 var M=box.clientWidth<470,FS=M?20:17,PY=156;
 var L=[{x:128,loss:.36,n:'Slow page'},{x:306,loss:.42,n:'Unclear offer'},{x:484,loss:.6,n:'Hidden phone'}],fixed=[0,0,0];
 var SLOT=[[-39,391],[-13,391],[13,391],[39,391],[-26,369],[0,369],[26,369],[-13,347],[13,347]];
 var lk=D.getElementById('lk-leaks'),flow=D.getElementById('lk-flow'),fx=D.getElementById('lk-fxl'),hit=D.getElementById('lk-hit'),jar=D.getElementById('lk-liq'),bub=D.getElementById('lk-bub');
 var callsE=D.getElementById('lk-calls'),upE=D.getElementById('lk-up'),jarN=D.getElementById('lk-jn');
 var btns=D.querySelectorAll('#lk .lk-fx button');
 var FF='Inter,system-ui,sans-serif';
 function ball(c){var g=el('g',{});g.appendChild(el('circle',{r:12,fill:c,stroke:'#fff','stroke-width':2.2}));g.appendChild(el('circle',{cx:0,cy:-3.8,r:3.3,fill:'#fff'}));g.appendChild(el('path',{d:'M-6.2 7a6.2 5.8 0 0 1 12.4 0z',fill:'#fff'}));return g}
 function put(d){d.e.setAttribute('transform','translate('+d.x.toFixed(1)+' '+d.y.toFixed(1)+')'+(d.s!=null?' scale('+d.s.toFixed(2)+')':''))}
 L.forEach(function(l,i){var g=el('g',{}),x=l.x;l.heap=[];
  g.appendChild(el('ellipse',{cx:x,cy:198,rx:34,ry:11,fill:'#ef4444',opacity:.45,filter:'url(#lkGlow)','class':'lk-g'}));
  var open=el('g',{'class':'lk-open'});
  open.appendChild(el('path',{d:'M'+(x-13)+' 196 H'+(x+13)+' L'+(x+26)+' 398 H'+(x-26)+' Z',fill:'url(#lkDrip)',opacity:.32}));
  open.appendChild(el('path',{d:'M'+(x-19)+' 195 l5 -10 l6 7 l5 -13 l6 12 l5 -8 l5 6 l6 -5 v11 Z',fill:'#7f1d1d'}));
  open.appendChild(el('path',{d:'M'+(x-24)+' 188 l7 -9 M'+(x+23)+' 187 l-5 -11 l7 -4',fill:'none',stroke:'#7f1d1d','stroke-width':2,'stroke-linecap':'round'}));
  [-9,0,9].forEach(function(dx,k){open.appendChild(el('line',{x1:x+dx,y1:200,x2:x+dx*1.9,y2:330,stroke:'#ef4444','stroke-width':2.4,'stroke-linecap':'round','stroke-dasharray':'7 25',opacity:.4,'class':'lk-st lk-st'+k}))});
  g.appendChild(open);
  var cl=el('g',{opacity:0,'class':'lk-clamp'});
  cl.appendChild(el('rect',{x:x-22,y:108,width:44,height:96,rx:9,fill:'url(#lkClamp)',stroke:'#166534','stroke-width':1.5}));
  cl.appendChild(el('rect',{x:x-16,y:113,width:6,height:86,rx:3,fill:'#fff',opacity:.45}));
  cl.appendChild(el('circle',{cx:x,cy:204,r:8,fill:'#e6ebf7',stroke:'#55648a','stroke-width':1.5}));
  cl.appendChild(el('path',{d:'M'+(x-4)+' 204 h8 M'+x+' 200 v8',stroke:'#55648a','stroke-width':1.6,'stroke-linecap':'round'}));
  g.appendChild(cl);
  var w=Math.round(l.n.length*FS*.54)+34,tg=el('g',{'class':'lk-tag'});
  tg.appendChild(el('path',{d:'M'+(x-7)+' 106 L'+x+' 116 L'+(x+7)+' 106 Z','class':'lk-tb'}));
  tg.appendChild(el('rect',{x:x-w/2,y:106-FS-15,width:w,height:FS+15,rx:(FS+15)/2,'class':'lk-tb'}));
  var t=el('text',{x:x,y:106-13,'text-anchor':'middle','font-family':FF,'font-weight':800,'font-size':FS});t.textContent=l.n;tg.appendChild(t);g.appendChild(tg);
  var pc=el('text',{x:x,y:428,'text-anchor':'middle','font-family':FF,'font-weight':800,'font-size':FS-2,'class':'lk-pc'});g.appendChild(pc);
  l.t=t;l.cl=cl;l.g=g;l.pc=pc;lk.appendChild(g);
  var h=el('rect',{x:x-74,y:84,width:148,height:330,fill:'transparent',style:'cursor:pointer'});h.addEventListener('click',function(){btns[i]&&btns[i].click()});hit.appendChild(h)});
 function eff(i){return fixed[i]?L[i].loss*.5:L[i].loss}
 function rate(){var r=1;L.forEach(function(l,i){r*=1-eff(i)});return r}
 var base=rate();
 function read(){var r=rate(),calls=r*100*.14;callsE.textContent=calls.toFixed(1);jarN.textContent=calls.toFixed(1);
  var up=Math.round((r/base-1)*100);upE.textContent=up>0?('+'+up+'%'):'0%';upE.className=up>0?'up':'';
  var h=Math.min(1,calls/7.5)*150;jar.setAttribute('height',h.toFixed(0));jar.setAttribute('y',(400-h).toFixed(0));
  L.forEach(function(l,i){l.g.setAttribute('class',fixed[i]?'lk-fixed':'');l.t.textContent=(fixed[i]?'\u2713 ':'')+l.n;l.pc.textContent=Math.round(eff(i)*100)+(fixed[i]?(M?'% still':'% still leave'):(M?'% leave':'% leave here'));l.cl.setAttribute('opacity',fixed[i]?1:0)})}
 btns.forEach(function(b){b.addEventListener('click',function(){var i=+b.getAttribute('data-i');fixed[i]=fixed[i]?0:1;b.setAttribute('aria-pressed',fixed[i]?'true':'false');b.querySelector('small').textContent=fixed[i]?'Plugged':'Leaking';
  var l=L[i];
  if(fixed[i]){l.heap.forEach(function(d,k){d.st='v';d.life=18;d.wait=k*5});l.heap=[];
   if(!RM&&l.cl.animate)l.cl.animate([{transform:'translateY(-26px)',opacity:0},{transform:'translateY(0)',opacity:1}],{duration:340,easing:'cubic-bezier(.2,1.4,.4,1)'})}
  read()})});
 read();
 var drops=[],parts=[],on=false,t0=0,sp=0,raf=0;
 if(RM){for(var k=0;k<9;k++){var e0=ball(SRC[k%4]);flow.appendChild(e0);put({e:e0,x:50+k*62,y:PY+(k%3-1)*11})}
  L.forEach(function(l){for(var q=0;q<7;q++){var e1=ball(SRC[q%4]);fx.appendChild(e1);var d1={e:e1,x:l.x+SLOT[q][0],y:SLOT[q][1],st:'h'};put(d1);drops.push(d1);l.heap.push(d1)}});
  btns.forEach(function(b){b.addEventListener('click',function(){drops=drops.filter(function(d){if(d.st==='v'){d.e.remove();return false}return true})})});return}
 function spawn(x){var c=SRC[Math.floor(Math.random()*4)],e=ball(c);flow.appendChild(e);var li=0,xx=x||30;while(L[li]&&L[li].x<=xx)li++;drops.push({e:e,x:xx,y:PY+(Math.random()*22-11),y0:0,vx:2.3,vy:0,st:'p',li:li,c:c,ph:Math.random()*6})}
 function splash(x,y,c){for(var i=0;i<6;i++){var p=el('circle',{r:2.6,fill:c});fx.appendChild(p);parts.push({e:p,x:x,y:y,vx:(Math.random()-.5)*4,vy:-Math.random()*3.4-1,life:30})}}
 function bubble(){var b=el('circle',{cx:612+Math.random()*66,cy:398,r:2+Math.random()*3,fill:'#fff',opacity:.7});bub.appendChild(b);parts.push({e:b,x:+b.getAttribute('cx'),y:398,vx:0,vy:-.9-Math.random(),life:120,bub:1})}
 for(var s0=0;s0<8;s0++)spawn(60+s0*70+Math.random()*20);
 function tick(ts){if(!on){raf=0;return}var dt=Math.min(40,ts-(t0||ts))/16;t0=ts;sp+=dt;if(sp>13){sp=0;spawn()}if(Math.random()<.08*dt)bubble();
  drops.forEach(function(d){
   if(d.st==='p'){d.x+=d.vx*dt;d.ph+=.08*dt;var l=L[d.li];
    if(l&&d.x>=l.x){if(Math.random()<eff(d.li)){if(fixed[d.li]){d.st='v';d.life=22;d.wait=0}else{d.st='f';d.vx=(Math.random()-.5)*.6;d.vy=1.2;d.lk=l;d.slot=l.heap.length<SLOT.length?l.heap.length:-1;if(d.slot>=0)l.heap.push(d);fx.appendChild(d.e)}}d.li++}
    if(d.st==='p'&&d.x>=626){d.st='j';d.vy=0;d.vx=1.5;fx.appendChild(d.e)}}
   else if(d.st==='f'){d.vy+=.42*dt;d.y+=d.vy*dt;
    if(d.slot>=0){var S=SLOT[d.slot],tx=d.lk.x+S[0];d.x+=(tx-d.x)*.09*dt;if(d.y>=S[1]){d.y=S[1];d.x=tx;d.st=fixed[L.indexOf(d.lk)]?'v':'h';d.life=18;d.wait=0}}
    else{d.x+=d.vx*dt;if(d.y>=336){d.st='x';splash(d.x,336,d.c)}}}
   else if(d.st==='j'){d.x+=(645-d.x)*.1*dt;d.vy+=.42*dt;d.y+=d.vy*dt;if(d.y>+jar.getAttribute('y')+8){d.st='x';splash(d.x,+jar.getAttribute('y')+2,'#fdba74')}}
   else if(d.st==='v'){if(d.wait>0){d.wait-=dt}else{d.life-=dt;d.s=Math.max(0,d.life/20);d.e.setAttribute('opacity',d.s.toFixed(2));if(d.life<=0)d.st='x'}}
   put(d)});
  drops=drops.filter(function(d){if(d.st==='x'){d.e.remove();return false}return true});
  parts.forEach(function(p){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.bub)p.vy+=.25*dt;p.e.setAttribute('cx',p.x.toFixed(1));p.e.setAttribute('cy',p.y.toFixed(1));if(p.bub&&p.y<+jar.getAttribute('y'))p.life=0});
  parts=parts.filter(function(p){if(p.life<=0){p.e.remove();return false}return true});
  raf=requestAnimationFrame(tick)}
 visible(box,function(v){on=v;if(v&&!raf){t0=0;raf=requestAnimationFrame(tick)}});
})();

/* ---------------- LOCKED DOOR ---------------- */
(function(){
 var root=D.getElementById('dr');if(!root)return;
 var g=D.getElementById('dr-people'),outE=D.getElementById('dr-out'),inE=D.getElementById('dr-in'),btn=D.getElementById('dr-btn'),sign=D.getElementById('dr-sign');
 var open=false,out=0,inn=0,ws=[],t0=0,on=false,raf=0,acc=0;
 function person(){var p=el('g',{});p.appendChild(el('ellipse',{cx:0,cy:2,rx:22,ry:6,fill:'#000',opacity:.28,filter:'url(#drSoft2)'}));var b=el('g',{});
  b.appendChild(el('path',{d:'M-9 0 L-6 -44 L6 -44 L9 0 Z',fill:'#1b2230'}));b.appendChild(el('path',{d:'M-15 -44 Q-16 -86 0 -88 Q16 -86 15 -44 Z',fill:'url(#drPerson)'}));
  b.appendChild(el('circle',{cx:0,cy:-100,r:13,fill:'url(#drPerson)'}));b.appendChild(el('path',{d:'M-8 -108 A13 13 0 0 1 8 -110',stroke:'#fff','stroke-opacity':.25,'stroke-width':2,fill:'none'}));
  p.appendChild(b);p._b=b;g.appendChild(p);return p}
 function spawn(x,d){var L=Math.random()<.5;ws.push({e:person(),x:x!=null?x:(L?-40:940),dir:d||(L?1:-1),st:'in',t:0,y:520+Math.random()*40,sp:2.4+Math.random()*.8,ph:Math.random()*6})}
 function tick(ts){if(!on){raf=0;return}var dt=Math.min(40,ts-(t0||ts));t0=ts;acc+=dt;if(acc>(open?650:1050)&&ws.length<(open?8:6)){acc=0;spawn()}
  ws.forEach(function(w){w.ph+=dt*.012;
   if(w.st==='in'){w.x+=w.dir*w.sp*dt*.06;if(Math.abs(w.x-450)<(open?4:26)){w.st=open?'en':'try';w.t=0}}
   else if(w.st==='try'){w.t+=dt;if(w.t>900){w.st='aw';out++;outE.textContent=out}}
   else if(w.st==='aw'){w.x-=w.dir*w.sp*1.2*dt*.06;w.y+=dt*.01}
   else if(w.st==='en'){w.t+=dt;w.y-=dt*.05}
   var s=.95+(w.y-480)/260,bob=w.st==='try'?Math.sin(w.t*.03)*2:Math.abs(Math.sin(w.ph))*-3,op=w.st==='en'?Math.max(0,1-w.t/700):1;
   w.e.setAttribute('transform','translate('+w.x.toFixed(1)+' '+w.y.toFixed(1)+') scale('+(w.dir*s).toFixed(3)+' '+s.toFixed(3)+')');w.e.setAttribute('opacity',op.toFixed(2));w.e._b.setAttribute('transform','translate(0 '+bob.toFixed(1)+')');
   if(w.st==='en'&&op<=0&&!w.done){w.done=1;inn++;inE.textContent=inn}});
  ws=ws.filter(function(w){var dead=(w.st==='aw'&&(w.x<-80||w.x>980))||w.done;if(dead)w.e.remove();return !dead});
  raf=requestAnimationFrame(tick)}
 btn.addEventListener('click',function(){open=!open;root.classList.toggle('open',open);btn.textContent=open?'Lock it again':'Unlock the door';sign.textContent=open?'OPEN':'CLOSED';sign.setAttribute('fill',open?'#15803d':'#b42318')});
 if(RM){outE.textContent='37';return}
 spawn(330,1);
 visible(root,function(v){on=v;if(v&&!raf){t0=0;raf=requestAnimationFrame(tick)}});
})();

/* ---------------- 5-SECOND PHONE TEST ---------------- */
(function(){
 var scr=D.getElementById('p5-scr');if(!scr)return;
 var eye=D.getElementById('p5-eye'),rg=D.getElementById('p5-rg'),rt=D.getElementById('p5-rt'),after=D.getElementById('p5-after'),hdl=D.getElementById('p5-hdl'),sl=D.getElementById('p5-sl'),again=D.getElementById('p5-again');
 var pts=[[30,12],[70,30],[40,55],[75,62],[25,70],[60,82],[50,40],[80,20]],run=0;
 function set(v){after.style.clipPath='inset(0 0 0 '+(100-v)+'%)';hdl.style.left=(100-v)+'%';if(v>2)scr.classList.remove('show')}
 sl.addEventListener('input',function(){set(+sl.value)});
 function test(){run++;var my=run;scr.classList.remove('show');sl.value=0;set(0);var start=performance.now(),i=-1;eye.style.opacity=1;
  function step(ts){if(my!==run)return;var e=(ts-start)/1000,left=Math.max(0,5-e);rt.textContent=Math.ceil(left);rg.setAttribute('stroke-dashoffset',(138.2*(1-left/5)).toFixed(1));
   var k=Math.floor(e/.6);if(k!==i&&k<pts.length){i=k;eye.style.left=pts[k][0]+'%';eye.style.top=pts[k][1]+'%'}
   if(left>0)requestAnimationFrame(step);else{eye.style.opacity=0;scr.classList.add('show');setTimeout(function(){if(my!==run)return;var v=0;(function sld(){if(my!==run||+sl.value>v+1)return;v+=2.2;sl.value=v;set(v);if(v<55)requestAnimationFrame(sld)})()},1600)}}
  requestAnimationFrame(step)}
 again.addEventListener('click',test);
 if(RM){set(50);sl.value=50;return}
 var done=false;visible(scr,function(v){if(v&&!done){done=true;test()}});
})();
})();
