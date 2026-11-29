/* Everyday Christmas 시즌 테마 — 페이지 원본은 건드리지 않고 덧입히기만 합니다 */
(function(){
var NS='http://www.w3.org/2000/svg';
function el(tag,attrs,parent){var e=document.createElementNS(NS,tag);for(var k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e;}

/* 1) 띠 배너 */
var nav=document.querySelector('nav');
if(nav){var bar=document.createElement('a');bar.className='xmas-bar';bar.href='nanum.html';
bar.innerHTML='<b>Everyday Christmas</b><span class="pill">김일두 리더님의 나눔 이야기 보기 →</span>';
nav.parentNode.insertBefore(bar,nav);}

/* 2) 내리는 눈 (첫 화면 그림 위에만) */
var hero=document.querySelector('.hero');
if(hero&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
var box=document.createElement('div');box.className='xmas-snow';box.setAttribute('aria-hidden','true');
var n=innerWidth<640?16:28,h='';
for(var i=0;i<n;i++){var s=2+Math.random()*4;
h+='<i style="left:'+(Math.random()*100).toFixed(1)+'%;width:'+s.toFixed(1)+'px;height:'+s.toFixed(1)+'px;opacity:'+(.55+Math.random()*.4).toFixed(2)+';animation-duration:'+(9+Math.random()*10).toFixed(1)+'s;animation-delay:-'+(Math.random()*18).toFixed(1)+'s"></i>';}
box.innerHTML=h;hero.appendChild(box);}

/* 3) 첫 화면 그림을 눈 내린 마을로 (index.html에만 있음) */
var sc=document.querySelector('.hero .scene');if(!sc)return;
var hills=sc.querySelectorAll(':scope > path');
if(hills.length>=4){hills[0].setAttribute('fill','var(--snow3)');hills[0].setAttribute('opacity','1');
hills[1].setAttribute('fill','var(--snow2)');hills[2].setAttribute('fill','var(--snow1)');hills[3].setAttribute('stroke','var(--snowroad)');}
var sun=sc.querySelector('.sun');if(sun)sun.setAttribute('opacity','.7');

/* 나무: 눈 쌓인 전나무 */
var tg=sc.querySelector('#trees');
if(tg){var xs=[60,170,300,1010,1360,1420,420],seed=7,r=function(){return (seed=seed*16807%2147483647)/2147483647;};
tg.innerHTML='';
xs.forEach(function(x){var hh=(80+r()*70)*(x<500?.62:1),y=575+r()*35+(x<500?18:0),w=hh*.36,g=el('g',{transform:'translate('+x+' '+y+')'},tg);
el('rect',{x:-5,y:-6,width:10,height:22,fill:'#3b2e26'},g);
for(var k=0;k<3;k++){var top=-hh+k*hh*.26,bot=-hh*.42+k*hh*.24,ww=w*(.6+k*.25);
el('path',{d:'M0 '+top+' L'+ww+' '+bot+' L'+(-ww)+' '+bot+'Z',fill:k%2?'#1d6650':'#185a47'},g);
el('path',{d:'M0 '+top+' L'+(ww*.42)+' '+(top+(bot-top)*.42)+' Q0 '+(top+(bot-top)*.5)+' '+(-ww*.42)+' '+(top+(bot-top)*.42)+'Z',fill:'#fff',opacity:.9},g);}});}

/* 가족 옆 큰 크리스마스트리 */
var T=el('g',{transform:'translate(680 628)'},sc);
var fam=sc.querySelector('g[transform="translate(820 600)"]');if(fam)sc.appendChild(fam);
el('ellipse',{cx:0,cy:6,rx:70,ry:8,fill:'#000',opacity:.12},T);
el('rect',{x:-9,y:-22,width:18,height:28,fill:'#5a3d2b'},T);
[[-200,-120,52],[-150,-70,68],[-100,-20,84]].forEach(function(a){el('path',{d:'M0 '+a[0]+' L'+a[2]+' '+a[1]+' Q0 '+(a[1]+10)+' '+(-a[2])+' '+a[1]+'Z',fill:'#17694d'},T);});
var L=el('g',{},T),cols=['#e0393f','#f0c75e','#ffffff','#5fb8e8'];
[[-14,-150],[18,-138],[-30,-118],[34,-104],[-8,-98],[-46,-82],[14,-78],[48,-62],[-24,-58],[-62,-36],[30,-40],[-4,-30],[62,-24],[-40,-18]].forEach(function(p,i){
el('circle',{cx:p[0],cy:p[1],r:i%3?4.5:6,fill:cols[i%4],'class':'xm-tw'},L);});
el('path',{d:'M0 -222 L6 -208 L21 -207 L9 -198 L13 -183 L0 -192 L-13 -183 L-9 -198 L-21 -207 L-6 -208Z',fill:'#f0c75e','class':'xm-tw'},T);
[[-40,-4,'#e0393f'],[28,-2,'#f0c75e']].forEach(function(b){var gg=el('g',{transform:'translate('+b[0]+' '+b[1]+')'},T);
el('rect',{x:-13,y:-20,width:26,height:20,rx:2,fill:b[2]},gg);el('rect',{x:-2.5,y:-20,width:5,height:20,fill:'#fff',opacity:.85},gg);el('rect',{x:-13,y:-12,width:26,height:4,fill:'#fff',opacity:.85},gg);});

/* 집: 지붕 눈 + 전구 + 리스 */
var house=sc.querySelector('g[transform="translate(1190 470)"]');
if(house){el('path',{d:'M-14 45 L60 -8 L134 45 L124 46 L60 2 L-4 46Z',fill:'#fff'},house);
for(var j=0;j<=12;j++){var t=j/12,px=t<.5?-12+t*2*72:60+(t-.5)*2*72,py=t<.5?48-t*2*50:-2+(t-.5)*2*50;
el('circle',{cx:px.toFixed(1),cy:(py+5).toFixed(1),r:3.2,fill:cols[j%4],'class':'xm-tw'},house);}
el('circle',{cx:60,cy:90,r:9,fill:'none',stroke:'#1d6650','stroke-width':5},house);el('circle',{cx:60,cy:98,r:3,fill:'#e0393f'},house);}

/* 가족 모두 산타 모자 */
function hat(g,cx,cy,rr){var h=el('g',{},g);
el('path',{d:'M'+(cx-rr*.95)+' '+(cy-rr*.62)+' Q'+(cx-rr*.1)+' '+(cy-rr*2.4)+' '+(cx+rr*1.55)+' '+(cy-rr*1.55)+' L'+(cx+rr*.95)+' '+(cy-rr*.62)+'Z',fill:'#d8333b'},h);
el('rect',{x:cx-rr*1.08,y:cy-rr*.86,width:rr*2.16,height:rr*.45,rx:rr*.22,fill:'#fff'},h);
el('circle',{cx:cx+rr*1.55,cy:cy-rr*1.55,r:rr*.3,fill:'#fff'},h);}
if(fam){var man=fam.querySelector(':scope > g');if(man)hat(man,0,-58,17);
var wife=fam.querySelector('g[transform="translate(106 6)"]');if(wife)hat(wife,0,-58,16);}
var kid=sc.querySelector('#kid');if(kid)hat(kid,0,-40,11);
})();

/* 4) 배경음악: 「고요한 밤 거룩한 밤」(1818, 공공 저작물)을 오르골 소리로 브라우저가 직접 연주 — 음원 파일 없음 */
(function(){
var AC=window.AudioContext||window.webkitAudioContext; if(!AC)return;
/* 멜로디 [음(MIDI), 길이(8분음표 단위)] — C장조, 6/8 */
var M=[[67,3],[69,1],[67,2],[64,6],[67,3],[69,1],[67,2],[64,6],
[74,4],[74,2],[71,6],[72,4],[72,2],[67,6],
[69,4],[69,2],[72,3],[71,1],[69,2],[67,3],[69,1],[67,2],[64,6],
[69,4],[69,2],[72,3],[71,1],[69,2],[67,3],[69,1],[67,2],[64,6],
[74,4],[74,2],[77,3],[74,1],[71,2],[72,6],[76,6],
[72,3],[67,1],[64,2],[67,3],[65,1],[62,2],[60,12]];
/* 반 마디(점4분음표)마다 화음 뿌리음 */
var H='CCCC CCCC GGGG CCCC FFFF CCCC FFFF CCCC GGGG CCCC CCGG CCCC'.replace(/ /g,'').split(''); /* 48개 = 멜로디 144/3 */
var ROOT={C:48,G:43,F:41};
var E=0.36, ctx=null, out=null, on=false, timer=null, nextT=0;
function hz(m){return 440*Math.pow(2,(m-69)/12);}
function tine(m,t,v,len){ /* 오르골 한 음: 기음 + 배음, 빠른 어택 + 긴 감쇠 */
  [[1,1],[2,.22],[3,.07],[4.2,.04]].forEach(function(p){
    var o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=hz(m)*p[0];
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*p[1],t+0.006);
    g.gain.exponentialRampToValueAtTime(0.0001,t+len/p[0]+0.05);
    o.connect(g);g.connect(out);o.start(t);o.stop(t+len+0.1);});
}
function verb(){ /* 은은한 울림 */
  var c=ctx.createConvolver(),n=ctx.sampleRate*2.2,b=ctx.createBuffer(2,n,ctx.sampleRate);
  for(var ch=0;ch<2;ch++){var d=b.getChannelData(ch);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);}
  c.buffer=b;return c;
}
function play(t0){ /* 한 곡을 t0부터 예약, 곡 길이(초) 반환 */
  var t=t0;M.forEach(function(n){tine(n[0]+12,t,0.5,2.2);t+=n[1]*E;});
  H.forEach(function(h,i){var r=ROOT[h]+12,s=t0+i*3*E;tine(r,s,0.28,2.6);tine(r+7,s+E,0.14,1.6);tine(r+12,s+2*E,0.12,1.4);});
  return t-t0+E*4;
}
function loop(){if(!on)return;var now=ctx.currentTime;if(nextT<now+1){nextT=Math.max(nextT,now+0.15);nextT+=play(nextT);}timer=setTimeout(loop,500);}
function start(){
  ctx=new AC();var m=ctx.createGain();m.gain.value=0.22;var v=verb(),w=ctx.createGain();w.gain.value=0.35;
  out=ctx.createGain();out.connect(m);out.connect(v);v.connect(w);w.connect(m);m.connect(ctx.destination);out._m=m;
  if(ctx.resume)ctx.resume();on=true;nextT=0;loop();
}
function stop(){on=false;clearTimeout(timer);if(!ctx)return;var c=ctx,g=out._m.gain;ctx=null;
  try{g.setValueAtTime(g.value,c.currentTime);g.linearRampToValueAtTime(0.0001,c.currentTime+0.5);}catch(e){}
  setTimeout(function(){try{c.close();}catch(e){}},600);}
var b=document.createElement('button');b.type='button';b.className='xm-music';
function label(){b.innerHTML=on?'<i>♪</i> 캐럴 끄기':'<i>♪</i> 캐럴 켜기';b.setAttribute('aria-pressed',on);}
label();
b.addEventListener('click',function(){if(on)stop();else start();label();try{localStorage.setItem('xmMusic',on?'1':'0');}catch(e){}});
/* PC는 오른쪽 아래, 휴대폰은 화면 아래 도구막대에 가리지 않게 상단 메뉴의 로고 옆에 둠 */
var mq=matchMedia('(max-width:640px)'),navIn=document.querySelector('nav .in');
function place(){if(mq.matches&&navIn){var lg=navIn.querySelector('.logo');b.classList.add('in-nav');if(lg)lg.after(b);else navIn.prepend(b);}else{b.classList.remove('in-nav');document.body.appendChild(b);}}
place();if(mq.addEventListener)mq.addEventListener('change',place);else if(mq.addListener)mq.addListener(place);
/* 전에 켜 두었던 분은 페이지에서 처음 누르거나 터치할 때 이어서 재생 */
var pref=null;try{pref=localStorage.getItem('xmMusic');}catch(e){}
if(pref==='1'){var resume=function(e){if(b.contains(e.target))return;document.removeEventListener('pointerdown',resume,true);if(!on){start();label();}};document.addEventListener('pointerdown',resume,true);}
})();
