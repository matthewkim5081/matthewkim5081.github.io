/* 배경음악 켜기/끄기 — 음원: Pixabay Music "Hopeful Warm Music" (andriih), Pixabay 라이선스
   버튼을 누를 때만 음원을 내려받고(preload none), 페이지를 옮겨도 듣던 곳에서 이어서 재생 */
(function(){
var SRC='music/hopeful-warm.mp3?v=1', VOL=0.35;
var a=new Audio();a.preload='none';a.loop=true;a.src=SRC;a.volume=0;
var on=false,fadeT=null;
function fade(to,ms,done){clearInterval(fadeT);var from=a.volume,t0=Date.now();
  fadeT=setInterval(function(){var k=Math.min(1,(Date.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k>=1){clearInterval(fadeT);if(done)done();}},40);}
function saved(){try{return parseFloat(sessionStorage.getItem('bgmT'))||0;}catch(e){return 0;}}
function start(){on=true;label();
  var t=saved();if(t&&!a.currentTime){try{a.currentTime=t;}catch(e){}}
  var p=a.play();if(p&&p.catch)p.catch(function(){on=false;label();});fade(VOL,1500);}
function stop(){on=false;label();fade(0,500,function(){if(!on)a.pause();});}
var b=document.createElement('button');b.type='button';b.className='bgm';
function label(){b.innerHTML=on?'<i>♪</i> 음악 끄기':'<i>♪</i> 음악 켜기';b.setAttribute('aria-pressed',on);}
label();
b.addEventListener('click',function(){if(on)stop();else start();try{localStorage.setItem('bgm',on?'1':'0');}catch(e){}});
/* 다른 페이지로 갈 때 듣던 위치 저장 */
addEventListener('pagehide',function(){try{sessionStorage.setItem('bgmT',on?String(a.currentTime):'0');}catch(e){}});
/* PC는 오른쪽 아래, 휴대폰은 아래 도구막대에 가리지 않게 상단 메뉴 로고 옆 */
var mq=matchMedia('(max-width:640px)'),navIn=document.querySelector('nav .in');
function place(){if(mq.matches&&navIn){var lg=navIn.querySelector('.logo');b.classList.add('in-nav');if(lg)lg.after(b);else navIn.prepend(b);}else{b.classList.remove('in-nav');document.body.appendChild(b);}}
place();if(mq.addEventListener)mq.addEventListener('change',place);else if(mq.addListener)mq.addListener(place);
/* 전에 켜 두었던 분은 페이지에서 처음 누르거나 터치할 때 이어서 재생 (브라우저가 그 전에는 소리를 막음) */
var pref=null;try{pref=localStorage.getItem('bgm');}catch(e){}
if(pref==='1'){var resume=function(e){if(b.contains(e.target))return;document.removeEventListener('pointerdown',resume,true);if(!on)start();};
  document.addEventListener('pointerdown',resume,true);}
})();
