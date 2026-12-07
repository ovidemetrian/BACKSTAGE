/* The Director's Desk background, copied verbatim from ovidemetrian/directors-desk showcase.js:
   the .sc backdrop, the .tg grid canvas, the .hz horizon line with its glows, the 25% dim, and grid(). */
(function(){
  const css=`
.sc{position:fixed;inset:0;z-index:0;display:flex;align-items:center;justify-content:center;overflow:hidden;background:linear-gradient(180deg,#000 0%,#02040c 58%,#000 100%);pointer-events:none}
.sc .tg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:block}
.sc .hz{position:absolute;left:0;right:0;top:80%;height:2px;background:#8fe9ff;box-shadow:0 0 16px 3px rgba(0,190,255,.6),0 0 60px 12px rgba(0,120,255,.22);pointer-events:none}
.sc::before{content:'';position:absolute;inset:0;z-index:1;pointer-events:none;background:rgba(0,0,0,.25)}`;
  const st=document.createElement('style');st.textContent=css;document.head.append(st);
  const sc=document.createElement('div');sc.className='sc';sc.innerHTML=`<canvas class="tg" aria-hidden="true"></canvas><div class="hz"></div>`;
  document.body.prepend(sc);
  const cv=sc.querySelector('.tg'),gx=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;let HZ=0,DPR=1;
  function fit(){HZ=Math.round(innerHeight/2);const hz=sc.querySelector('.hz');if(hz)hz.style.top=HZ+'px';
    DPR=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*DPR;cv.height=innerHeight*DPR;}
  addEventListener('resize',fit);fit();
  function grid(ms){if(!gx)return;const W=innerWidth,H=innerHeight,cx=W/2,hz=HZ,deep=H-hz;gx.setTransform(DPR,0,0,DPR,0,0);gx.clearRect(0,0,W,H);if(deep<8)return;
    /* true perspective of square tiles: the camera sits one unit above the floor; tiles are 91 px wide at the bottom edge;
       the ceiling is the same floor mirrored above the horizon, like a reflection */
    const f=deep,sq=91/deep,ph=still?0:(ms/2600)%1;gx.lineWidth=1.2;
    const line=(x1,y1,x2,y2,a)=>{gx.strokeStyle='rgba(0,200,255,'+a.toFixed(3)+')';gx.beginPath();gx.moveTo(x1,y1);gx.lineTo(x2,y2);gx.stroke();
      gx.strokeStyle='rgba(0,200,255,'+(a*.55).toFixed(3)+')';gx.beginPath();gx.moveTo(x1,2*hz-y1);gx.lineTo(x2,2*hz-y2);gx.stroke();};
    for(let k=-160;k<=160;k++){const X=k*sq;line(cx,hz,cx+f*X/.5,hz+f/.5,.34);}
    for(let n=0;n<400;n++){const Z=1+(n-ph)*sq;if(Z<=.05)continue;const y=hz+f/Z;if(y>H+2)continue;if(y-hz<.7)break;line(0,y,W,y,Math.min(.5,(y-hz)/deep*1.2));}
    /* the horizon swallows the far lines: fade both halves into it */
    const d=Math.min(deep,110),dn=gx.createLinearGradient(0,hz,0,hz+d),up=gx.createLinearGradient(0,hz,0,hz-d);
    [dn,up].forEach(g=>{g.addColorStop(0,'rgba(0,0,0,.9)');g.addColorStop(1,'rgba(0,0,0,0)');});
    gx.fillStyle=dn;gx.fillRect(0,hz,W,d);gx.fillStyle=up;gx.fillRect(0,hz-d,W,d);}
  function tick(now){grid(now);requestAnimationFrame(tick)}
  requestAnimationFrame(tick);
})();
