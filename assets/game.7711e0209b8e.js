window.createPark=function(){
(()=>{var S0=document.documentElement,To=()=>S0.classList.contains("sideways"),kn={get width(){return To()?innerHeight:innerWidth},get height(){return To()?innerWidth:innerHeight}};function In(i){return To()?{x:i.clientY,y:innerWidth-i.clientX}:{x:i.clientX,y:i.clientY}}function Bi(i){let e=i.getBoundingClientRect();return To()?{left:e.top,top:innerWidth-e.right,right:e.bottom,bottom:innerWidth-e.left,width:e.height,height:e.width}:e}var jf=new WeakMap,w0={width:"height",height:"width",portrait:"landscape",landscape:"portrait"},T0={top:"right",right:"bottom",bottom:"left",left:"top"};function E0(i){return i.replace(/@media[^{]+/g,e=>e.replace(/\b(width|height|portrait|landscape)\b/g,t=>w0[t]).replace(/(min|max)-aspect-ratio:\s*(\d+)\/(\d+)/g,(t,n,s,r)=>(n==="min"?"max":"min")+"-aspect-ratio:"+r+"/"+s)).replace(/(\d*\.?\d+)d?v(w|h)\b/g,(e,t,n)=>"calc(var(--axis-"+n+") * "+t+")").replace(/safe-area-inset-(top|bottom|left|right)/g,(e,t)=>"safe-area-inset-"+T0[t])}function Bh(i){if(!i)return;let e=To(),t=jf.get(i);if(!t){if(!e)return;t={base:i.textContent,rotated:E0(i.textContent),active:!1},jf.set(i,t)}t.active!==e&&(i.textContent=e?t.rotated:t.base,t.active=e)}var nl=matchMedia("(pointer:coarse)").matches||navigator.userAgentData?.mobile===!0||/Android|iPhone|iPod|iPad|Mobile/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function Qf({exit:i,win:e,note:t}){let r=Math.PI,o=2*r,a=12,l=60,c=["#62ddff","#ff4a66"],h=["#126fc0","#c12043"],u="#ffdb83",d=(C,V,re)=>Math.max(V,Math.min(C,re)),f=(C,V)=>Math.hypot(C.x-V.x,C.y-V.y),m=!1,x="ready",g,p,b=0,y=0,_,T,E,I,R,S,v,P,N,G,Y,W,X,ee,U,pe,xe,Ne,Qe,ct,wt,nt,Q,q={},he=!1,we=[],Ce=[0,0],Ke=[0,0],Tt=!1,D=-1,le=(...C)=>t?.(...C),J=C=>X.querySelector(C),ie=`
 #duel27{position:fixed;inset:0;z-index:1000;background:#050914;color:#f1f7ff;font:600 14px "Microsoft YaHei","PingFang SC",system-ui,sans-serif;--cyan:#62ddff;--red:#ff4a66;--gold:#ffdb83;--padL:max(14px,env(safe-area-inset-left));--padR:max(14px,env(safe-area-inset-right));--padB:max(10px,env(safe-area-inset-bottom));--padT:max(8px,env(safe-area-inset-top));overflow:hidden;isolation:isolate;user-select:none;-webkit-user-select:none;touch-action:none}
 #duel27 *{box-sizing:border-box;touch-action:none}
 #duel27 button{appearance:none;background:none;border:0;color:inherit;font:inherit;cursor:pointer;border-radius:0;transition:color .12s,background .12s}
 #duel27 button:hover{color:var(--gold)}
 #duel27 button:focus-visible{outline:2px solid #fff;outline-offset:2px}
 #duel27 canvas{display:block;position:absolute;inset:0;width:100%;height:100%;cursor:crosshair}
 #duel27 .d-head,#duel27 .d-foot,#duel27 .d-title,#duel27 .d-score,#duel27 .d-bar{display:flex;align-items:center}
 #duel27 .d-head{position:absolute;left:var(--padL);right:var(--padR);top:var(--padT);height:50px;justify-content:space-between;pointer-events:none}
 #duel27 .d-title{letter-spacing:2px;gap:12px;font-size:16px;font-weight:800}
 #duel27 .d-title i{color:var(--cyan);font:italic 900 21px Arial;letter-spacing:-.7px}
 #duel27 .d-out{display:flex;gap:7px;align-items:center;pointer-events:auto;min-height:42px;padding:0 10px}
 #duel27 .d-out i{font:300 25px Arial}
 #duel27 .d-score{position:absolute;left:50%;transform:translateX(-50%);height:45px;font:900 30px/1 Arial,sans-serif;font-variant-numeric:tabular-nums}
 #duel27 .d-score strong{min-width:94px;text-align:center;letter-spacing:1px;font-size:20px}
 #duel27 .d-score b{width:clamp(55px,10vw,130px);padding:5px 0;text-align:center;color:var(--cyan);background:linear-gradient(90deg,transparent,#174370);border-right:3px solid currentColor;clip-path:polygon(0 0,100% 0,100% 100%,12% 100%)}
 #duel27 .d-score b:last-child{color:var(--red);background:linear-gradient(270deg,transparent,#62182d);border-right:0;border-left:3px solid currentColor;clip-path:polygon(0 0,100% 0,88% 100%,0 100%)}
 #duel27 .d-foot{position:absolute;bottom:var(--padB);left:var(--padL);right:var(--padR);justify-content:center;gap:20px;padding:5px 0;pointer-events:none;font-size:13px;letter-spacing:1px;white-space:nowrap}
 #duel27 .d-hp{display:flex;gap:3px;width:110px;transform:skew(-18deg)}
 #duel27 .d-hp i{flex:1;height:10px;background:#1b384b}
 #duel27 .d-hp i.full{background:var(--cyan);box-shadow:0 0 7px #4ddcff55}
 #duel27 .d-help{color:#b7c9df;font-weight:500}#duel27 .d-dash{color:var(--gold)}
 #duel27 .d-pane{position:absolute;inset:0;display:grid;place-content:center;text-align:center;background:linear-gradient(90deg,#03071130,#040913e6 33%,#040913e6 67%,#03071130);padding:12px}
 #duel27 .d-pane[hidden],#duel27 [hidden]{display:none!important}
 #duel27 .d-pane h2{margin:3px 0 12px;font:italic 900 clamp(30px,6vmin,56px)/1.16 "Microsoft YaHei","PingFang SC",sans-serif;letter-spacing:.1em;color:white}
 #duel27 .d-tag{font:italic 900 17px Arial;letter-spacing:4px;color:var(--cyan);margin-bottom:8px}
 #duel27 .d-msg{font-size:clamp(12px,2.4vmin,16px);line-height:1.92;color:#e1eefb;font-weight:500;white-space:pre-line}
 #duel27 .d-bar{justify-content:center;gap:6px;margin-top:19px}
 #duel27 button.d-go{min-width:164px;min-height:46px;padding:0 22px;background:var(--cyan);color:#011c33;clip-path:polygon(9px 0,100% 0,100% calc(100% - 9px),calc(100% - 9px) 100%,0 100%,0 9px);font-weight:800;letter-spacing:2px}
 #duel27 button.d-go:hover{background:white;color:#041524}
 #duel27 .d-touch{position:absolute;left:var(--padL);right:var(--padR);bottom:calc(var(--padB) + 15px);pointer-events:none;--size:clamp(82px,13vw,145px)}
 #duel27 .d-touch .d-joy,#duel27 .d-touch button{position:absolute;bottom:0;width:var(--size);height:var(--size);border-radius:50%;border:1px solid #7cbeee88;background:#17334b91;display:grid;place-items:center;pointer-events:auto;color:var(--cyan);box-shadow:inset 0 0 24px #237cc436;left:5px}
 #duel27 .d-touch .d-joy:nth-child(2){right:5px;left:auto;color:var(--red);border-color:#e85b7688;background:#56163377;box-shadow:inset 0 0 20px #d1324f45}
 #duel27 .d-touch .d-joy i{display:grid;place-items:center;font:700 12px "Microsoft YaHei",sans-serif;width:54%;height:54%;border:1.5px solid currentColor;border-radius:50%;background:#0d192cec;will-change:transform}
 #duel27 .d-touch button{right:calc(var(--size)*.5 - 22px);left:auto;bottom:calc(var(--size) + 12px);width:52px;height:52px;border-color:#ffce79b5;background:#4e3c22;color:var(--gold);font-size:12px}
 #duel27 .d-touch button:disabled{color:#9fb4c9;border-color:#65789388;background:#27334b}
 #duel27.mobile .d-help,#duel27.mobile .d-dash{display:none}
 @media(max-width:600px),(max-height:540px){
 #duel27 .d-head{height:40px} #duel27 .d-title{font-size:13px;gap:6px} #duel27 .d-title i{font-size:17px}
 #duel27 .d-score{font-size:23px;height:36px}#duel27 .d-score strong{min-width:70px;font-size:17px}
 #duel27 .d-foot{gap:11px;padding:0;font-size:12px}#duel27 .d-hp{width:74px}
 #duel27 .d-touch{--size:clamp(76px,12.4vw,112px)}
 #duel27 .d-out{font-size:12px;padding:0 4px;gap:4px}
 }
 @media(max-width:580px){#duel27 .d-title span,#duel27 .d-help{display:none}}
 @media(orientation:portrait){#duel27 .d-touch{--size:clamp(77px,24vw,116px);bottom:calc(var(--padB) + 21px)}
 #duel27 .d-touch button{left:50%;bottom:calc(var(--size)*.42 - 24px);transform:translateX(-50%)}}
 @media(max-height:320px){#duel27 .d-touch button{bottom:calc(var(--size) + 4px);height:44px;width:44px}#duel27 .d-msg{line-height:1.5}#duel27 .d-bar{margin-top:11px}}
 `;function ne(){X=document.createElement("section"),X.id="duel27",X.setAttribute("aria-label","巅峰对决"),X.innerHTML="<style>"+ie+`</style>
  <canvas aria-label="五对五竞技场"></canvas>
  <div class="d-head"><div class="d-title"><i>5V5</i><span>巅峰对决</span></div>
  <div class="d-score"><b aria-label="我方">0</b><strong>1:00</strong><b aria-label="对方">0</b></div>
  <button class="d-out" title="返回乐园 (Q)"><i>×</i>离开</button></div>
  <div class="d-foot"><div class="d-hp" aria-label="护甲"></div><span class="d-kills"></span><span class="d-help">WASD 移动　左键射击</span><span class="d-dash"></span></div>
  <div class="d-touch"><div class="d-joy"><i>移动</i></div><div class="d-joy"><i>射击</i></div><button>冲刺</button></div>
  <div class="d-pane"><div class="d-tag">5V5</div><h2>巅峰对决</h2><div class="d-msg"></div><div class="d-bar"><button class="d-go">开始对战</button></div></div>`,document.body.append(X),Bh(J("style")),ee=J("canvas"),U=ee.getContext("2d",{alpha:!1}),X.append(J(".d-head")),J(".d-out").onclick=()=>i(),J(".d-go").onclick=j,J(".d-touch button").onpointerdown=C=>{C.preventDefault(),me()},J(".d-hp").innerHTML="<i></i>".repeat(8),we=[...X.querySelectorAll(".d-joy")],we.forEach((C,V)=>{function re(oe){let te=Bi(C),We=In(oe),At=(We.x-te.left-te.width/2)/(.36*te.width),zt=(We.y-te.top-te.height/2)/(.36*te.height),_n=Math.max(1,Math.hypot(At,zt));At/=_n,zt/=_n,C.firstChild.style.transform="translate("+At*te.width*.26+"px,"+zt*te.height*.26+"px)",V?(Ke=xe?[-zt,At]:[At,zt],he=!0):Ce=xe?[-zt,At]:[At,zt]}C.onpointerdown=oe=>{C.activeId==null&&(C.activeId=oe.pointerId,C.setPointerCapture(oe.pointerId),re(oe))},C.onpointermove=oe=>{oe.pointerId===C.activeId&&re(oe)},C.onlostpointercapture=oe=>{oe.pointerId===C.activeId&&be(V)}}),ee.onpointerdown=C=>{x!=="match"||ee.activeId!=null||(ee.activeId=C.pointerId,ee.setPointerCapture(C.pointerId),he=!0,Se(C))},ee.onpointermove=C=>{(C.pointerType==="mouse"||C.pointerId===ee.activeId)&&Se(C)},ee.onlostpointercapture=C=>{C.pointerId===ee.activeId&&(ee.activeId=null,he=!1,nt&&(P=null))},ee.oncontextmenu=C=>C.preventDefault()}function be(C){let V=we[C];V.activeId=null,V.firstChild.style.transform="",C?(Ke=[0,0],he=!1):Ce=[0,0]}function fe(){for(let C of[ee,...we])C.activeId!=null&&C.hasPointerCapture(C.activeId)&&C.releasePointerCapture(C.activeId),C.activeId=null;q={},P=null,he=!1,be(0),be(1)}function Se(C){let V=In(C),re=(V.x-Ne)/pe,oe=(V.y-Qe)/pe;P=xe?{x:960-oe,y:re}:{x:re,y:oe}}function st(){if(!m)return;fe(),Bh(J("style"));let C=X.clientWidth,V=X.clientHeight;ct=Math.min(devicePixelRatio||1,2,2200/Math.max(1,C)),ee.width=Math.round(C*ct),ee.height=Math.round(V*ct),xe=C<V*.93,nt=nl||C<640,X.classList.toggle("mobile",nt),J(".d-touch").hidden=!nt||x!=="match";let re=Bi(J(".d-head")),oe=Bi(J(".d-foot")),te=nt?d(C*(xe?.24:.124),76,145):0,We=nt&&!xe?te+8:0,At=re.bottom+5,zt=oe.top-(xe&&nt?te+24:4);pe=Math.max(.06,Math.min((re.width-2*We)/(xe?520:960),(zt-At)/(xe?960:520))),Ne=re.left+(re.width-pe*(xe?520:960))/2,Qe=At+(zt-At-pe*(xe?960:520))/2,x==="ready"&&A()}function et(C,V,re,oe,te=c[0]){J(".d-pane").hidden=!1,J(".d-touch").hidden=!0,J(".d-tag").textContent=oe,J(".d-tag").style.color=te,J("h2").textContent=C,J(".d-msg").textContent=V,J(".d-go").textContent=re}function A(){et("巅峰对决",`你与四名电脑队友迎战红队
一分钟内先得 12 分或结束时领先即胜
`+(nt?"左手移动自动射击，右手拖动瞄准":"WASD 移动　左键射击　空格冲刺"),"开始对战","ROG   /   5V5")}function M(C){if(!(!m||C.metaKey||C.altKey||C.ctrlKey||C.code==="Tab")&&(C.stopImmediatePropagation(),!(C.code==="Enter"&&C.target===J(".d-out"))&&(C.preventDefault(),!C.repeat))){if(C.code==="KeyQ"||C.code==="Escape")return i();if(x!=="match"){(C.code==="Space"||C.code==="Enter"||C.code==="KeyR")&&j();return}C.code==="Space"&&me(),q[C.code]=!0}}function k(C){delete q[C.code]}function $(C){C.x=C.team?891:69,C.y=84+88*C.slot,C.angle=C.team?r:0,C.hp=C===_?128:92,C.respawn=0,C.shield=1.15,C.cool=.32,C.blink=0,C.jump=0,C.reload=0,C.fx=0,C.fy=0}function ce(){v=[0,0],b=l,y=0,I=[],R=[],S=[],N=G=W=Y=0,D=-1,E=[{x:960/2,y:520/2,w:68,h:88}];for(let C of[-1,1]){E.push({x:480+C*290,y:260,w:42,h:120});for(let V of[-1,1])E.push({x:480+C*178,y:260+V*134,w:99,h:38});E.push({x:480,y:260+C*158,w:38,h:62,gate:C})}T=Array.from({length:10},(C,V)=>({team:V<5?0:1,slot:V%5,side:V%2?1:-1,seq:V*3.14,think:0})),_=T[2],T.forEach($),Be()}function j(){!m||x==="match"||(x!=="paused"&&ce(),fe(),x="match",J(".d-pane").hidden=!0,J(".d-touch").hidden=!nt,J(".d-go").blur(),p=performance.now(),le(590,.16))}function ke(){x!=="match"||!m||(fe(),x="paused",et("暂停","蓝队  "+v[0]+"   /   "+v[1]+"  红队","继续对战","5V5"))}function ye(){if(x!=="match")return;fe(),x="result";let C=v[0]>v[1];et(C?"蓝队胜利":"红队胜利",v[0]+"  :  "+v[1]+`
个人击破 `+G+"　命中率 "+Math.round(100*Y/Math.max(N,1))+"%","再来一局",C?"VICTORY":"DEFEAT",c[+!C]),C?e():le(158,.32,0,"triangle",.08)}function Be(){let C=Math.ceil(Math.max(0,b));J(".d-score strong").textContent=C?Math.floor(C/60)+":"+String(C%60).padStart(2,0):"加时",J(".d-score strong").style.color=C<=10?u:"",J(".d-score b").textContent=v[0],J(".d-score b:last-child").textContent=v[1],J(".d-kills").textContent=_.respawn?"重返 "+_.respawn.toFixed(1)+"s":"击破 "+G+"　/　先到 "+a,[...J(".d-hp").children].forEach((oe,te)=>oe.classList.toggle("full",_.hp>16*te));let V=J(".d-touch button");V.disabled=!!(_.reload||_.respawn);let re=_.reload>0?_.reload.toFixed(1)+"s":"冲刺";V.textContent=re,J(".d-dash").textContent="空格 "+re}function Ve(){let C=Ce[0]+ +!!(q.KeyD||q.ArrowRight)-+!!(q.KeyA||q.ArrowLeft),V=Ce[1]+ +!!(q.KeyS||q.ArrowDown)-+!!(q.KeyW||q.ArrowUp);return Math.hypot(C,V)>.1?Math.atan2(V,C):null}function me(){x!=="match"||_.reload||_.respawn||(_.jump=.14,_.reload=2.6,_.vector=Ve()??_.angle,_.shield=Math.max(.18,_.shield),le(315,.14,0,"triangle"))}function Re(C,V,re,oe,te){for(let We=0;We<oe;We++){let At=Math.random()*o,zt=te*(.3+Math.random()),_n=.1+Math.random()*.24;R.push({x:C,y:V,color:re,dx:zt*Math.cos(At),dy:zt*Math.sin(At),ttl:_n,time:_n})}}function $e(C){for(let V of E){let re=C.x-V.x,oe=C.y-V.y,te=V.w*.5+14-Math.abs(re),We=V.h*.5+14-Math.abs(oe);te>0&&We>0&&(te<We?C.x+=te*(re>=0?1:-1):C.y+=We*(oe>=0?1:-1))}C.x=d(C.x,19,941),C.y=d(C.y,19,501)}function Ge(C,V){let re=V.x-C.x||1e-4,oe=V.y-C.y||1e-4;for(let te of E){let We=(te.x-C.x)/re,At=(te.y-C.y)/oe,zt=(te.w*.5+4)/Math.abs(re),_n=(te.h*.5+4)/Math.abs(oe);if(Math.max(0,We-zt,At-_n)<=Math.min(1,We+zt,At+_n))return!0}return!1}function Ae(C,V=!1){let re,oe=1/0;for(let te of T)if(te.team!==C.team&&!te.respawn){let We=f(C,te);if(We>oe||V&&Ge(C,te))continue;We+=te.shield?500:0,We<oe&&(re=te,oe=We)}return re}function ot(C,V){let re=C===_,oe=re?650:460;re&&(N++,le(335,.074,0,"triangle",.038));let te=Math.cos(V),We=Math.sin(V);I.push({x:C.x+te*11,y:C.y+We*11,dx:te*oe,dy:We*oe,owner:C,ttl:re?1.08:1.07}),C.cool=re?.158:.4+Math.random()*.125}function F(C,V){let re=Ae(C,!0),oe=re||Ae(C);if(!oe)return;let te=f(oe,C),We=Math.atan2(oe.y-C.y,oe.x-C.x);if(re){let zt=te/460*.6,_n=Math.atan2(re.y+re.fy*zt-C.y,re.x+re.fx*zt-C.x);C.angle=_n,!C.cool&&te<465&&!re.shield&&ot(C,_n+(Math.random()-.5)*.19),te<240&&(We+=C.side*(te<112?1.92:1.2)*(.83+.2*Math.sin(y*3+C.seq)))}else{C.angle=We;let zt=[70,186,333,450],_n=zt[(C.slot+Math.floor(y/3.6+C.seq))%4],Nh=d(C.x+(oe.x-C.x)*.5,200,760);We=Math.atan2(_n-C.y,Nh-C.x),Math.abs(_n-C.y)<20&&(We=Math.cos(We)>0?0:r)}(C.think-=V)<0&&(C.side*=-1,C.think=.75+Math.random()*1.38);let At=re&&te<225?90:119;C.fx=Math.cos(We)*At,C.fy=Math.sin(We)*At}function _e(C){let V=Ve(),re=_.jump?_.vector:V,te=nt&&!P&&!Math.hypot(...Ke)?Ae(_,!0):null;Math.hypot(...Ke)>.12?_.angle=Math.atan2(Ke[1],Ke[0]):P?_.angle=Math.atan2(P.y-_.y,P.x-_.x):te?_.angle=Math.atan2(te.y+te.fy*f(_,te)*.0012-_.y,te.x+te.fx*f(_,te)*.0012-_.x):V!=null&&(_.angle=V),!_.cool&&(he||te&&V!=null&&f(_,te)<660)&&ot(_,_.angle);let We=re==null?0:_.jump?700:198;_.fx=Math.cos(re)*We,_.fy=Math.sin(re)*We,_.jump&&Re(_.x,_.y,u,2,24)}function Te(C){y+=C,b-=C,W=Math.max(0,W-C);for(let V of E)V.gate&&(V.x=480+Math.sin(y*1.14)*V.gate*75);for(let V of T){if(V.respawn){V.respawn=Math.max(0,V.respawn-C),V.respawn||$(V);continue}for(let re of["shield","cool","reload","jump","blink"])V[re]=Math.max(0,V[re]-C);V===_?_e(C):F(V,C),V.x+=V.fx*C,V.y+=V.fy*C;for(let re of T)if(re!==V&&!re.respawn){let oe=f(V,re);if(oe<34&&oe>.01){let te=.36*(34-oe)/oe;V.x+=(V.x-re.x)*te,V.y+=(V.y-re.y)*te}}$e(V)}for(let V of I){V.x+=V.dx*C,V.y+=V.dy*C,V.ttl-=C;let re=c[V.owner.team];if(V.x<4||V.x>956||V.y<4||V.y>516||E.some(oe=>Math.abs(oe.x-V.x)<oe.w/2+3&&Math.abs(oe.y-V.y)<oe.h/2+3)){V.ttl=0,Re(V.x,V.y,re,3,88);continue}for(let oe of T)if(!oe.respawn&&oe.team!==V.owner.team&&f(V,oe)<19){if(V.ttl=0,Re(V.x,V.y,re,6,92),!oe.shield){let te=V.owner===_;if(oe.hp-=te?34:21,oe.blink=.092,oe===_&&(W=.18),te&&(le(840,.065,0,"sine",.027),Y++),oe.hp<=0&&(te&&(G++,le(1080,.173,0,"triangle",.09)),Re(oe.x,oe.y,c[oe.team],26,142),oe.respawn=oe===_?1.65:2.15,v[V.owner.team]++,S.push({x:oe.x,y:oe.y-23,t:.7,color:te?u:re}),v[V.owner.team]>=a||b<=0)){Be(),ye();return}}break}}for(let V of R)V.time-=C,V.x+=V.dx*C,V.y+=V.dy*C;for(let V of S)V.t-=C,V.y-=36*C;if(I=I.filter(V=>V.ttl>0),R=R.filter(V=>V.time>0),S=S.filter(V=>V.t>0),b<=0&&v[0]!==v[1]){Be(),ye();return}y-D>.08&&(Be(),D=y)}function Ee(C,V,re,oe,te,We=1){U.beginPath(),U.moveTo(C,V),U.lineTo(re,oe),U.lineWidth=We,U.strokeStyle=te,U.stroke()}function ue(C,V,re,oe,te,We=1){U.beginPath(),U.arc(C,V,re,0,o),oe&&(U.fillStyle=oe,U.fill()),te&&(U.strokeStyle=te,U.lineWidth=We,U.stroke())}function se(C,V,re,oe=1){U.beginPath(),U.moveTo(...C[0]);for(let te=1;te<C.length;te++)U.lineTo(...C[te]);U.closePath(),V&&(U.fillStyle=V,U.fill()),re&&(U.strokeStyle=re,U.lineWidth=oe,U.stroke())}function Oe(C,V,re,oe,te,We,At,zt=1){se([[C+te,V],[C+re-te,V],[C+re,V+te],[C+re,V+oe-te],[C+re-te,V+oe],[C+te,V+oe],[C,V+oe-te],[C,V+te]],We,At,zt)}function rt(C,V,re,oe,te="bold 16px Arial"){U.save(),U.translate(V,re),xe&&U.rotate(r/2),U.font=te,U.textAlign="center",U.fillStyle=oe,U.fillText(C,0,0),U.restore()}function Ft(){Q=document.createElement("canvas"),Q.width=960*2,Q.height=520*2;let C=U;U=Q.getContext("2d"),U.scale(2,2);let V=U.createLinearGradient(0,0,960,0);for(let[re,oe]of[[0,"#0c3559"],[.21,"#0b2036"],[.5,"#111e36"],[.79,"#251a31"],[1,"#53152e"]])V.addColorStop(re,oe);Oe(0,0,960,520,13,V);for(let re=20;re<960;re+=40)Ee(re,4,re,516,"#819ac715");for(let re=20;re<520;re+=40)Ee(4,re,956,re,"#819ac715");U.setLineDash([6,9]),Ee(480,10,480,510,"#8ea2ba75",2),U.setLineDash([]);for(let re of[88,99])ue(480,260,re,null,"#b9c9ff40",re===88?3:1);for(let re=0;re<2;re++){U.save(),U.translate(960*re,0),U.scale(re?-1:1,1);let oe=c[re];U.shadowColor=oe,U.shadowBlur=24;for(let te of[5,515])Ee(20,te,444,te,oe,2);Ee(5,20,5,500,oe,3),U.shadowBlur=0;for(let te=0;te<6;te++)Ee(448+te*5,6,450+te*5,2,oe,2);for(let te of[25,493])for(let We=0;We<4;We++)Ee(28+We*10,te,34+We*10,te-7,oe+"99",4);for(let te of[100,420])for(let We=0;We<4;We++){let At=115+We*12;se([[At,te-8],[At+8,te],[At,te+8]],null,oe+"65",2)}ue(68,260,41,oe+"09",oe+"46",1.4);for(let te=0;te<5;te++)ue(68,84+88*te,25,null,oe+"27",2);Oe(28,40,80,440,12,"#0000000c",oe+"36",1);for(let te of[-1,1]){let We=260+te*129;Ee(209,We,209,We-te*45,oe+"4e",2),Ee(209,We,232,We,oe+"4e",2);for(let At of[0,1,2])Ee(352+At*10,260+te*203,358+At*10,260+te*196,oe+"66",4)}U.restore()}U=C}function bt(){U.setTransform(1,0,0,1,0,0),U.fillStyle="#050b16",U.fillRect(0,0,ee.width,ee.height),U.scale(ct,ct),U.translate(Ne,Qe),U.scale(pe,pe),xe&&(U.translate(0,960),U.rotate(-r/2)),U.drawImage(Q,0,0,960,520);for(let C of E){let V=C.x-C.w/2,re=C.y-C.h/2,oe=C.gate?u:"#a2c9df";if(C.gate)for(let te of[-1,1])Ee(395,C.y+te*9,565,C.y+te*9,"#9d8b5e66",2);Oe(V,re+7,C.w,C.h,7,"#030713bc"),Oe(V,re,C.w,C.h,7,"#253954",oe,1.8),Oe(V+5,re+5,C.w-10,C.h-10,5,"#142236","#5d7399",1);for(let te=-1;te<=1;te++)Ee(C.x-4+te*6,C.y+5,C.x+3+te*6,C.y-5,oe,2);for(let te of[8,C.w-18])Ee(V+te,re+1,V+te+10,re+1,oe,3)}x==="match"&&!_.respawn&&(U.setLineDash([4,7]),Ee(_.x,_.y,_.x+Math.cos(_.angle)*142,_.y+Math.sin(_.angle)*142,"#ffe49a88",1.8),U.setLineDash([]));for(let C of T){let V=c[C.team],re=C===_;if(C.respawn)continue;U.save(),U.translate(C.x,C.y),re&&ue(0,0,23+Math.sin(6*y),null,u,2),ue(0,0,15,"#020b17",V,1.8),C.shield&&ue(0,0,19,"#dff8ff19",V+"bb",2),U.rotate(C.angle),se([[-12,-11],[4,-8],[16,0],[4,8],[-12,11],[-6,0]],C.blink?"white":h[C.team],V,1.6),se([[-10,-5],[15,-3],[21,0],[15,3],[-10,5],[-5,0]],re?u:V),ue(-1,0,4,"#0e1a30","#fff",1),(C.fx||C.fy)&&se([[-10,-3],[-16-(C.jump?21:3),0],[-10,3]],re?u:V),U.restore();let oe=C.x+(xe?23:0),te=C.y-(xe?0:23);U.save(),U.translate(oe,te),xe&&U.rotate(r/2),U.fillStyle="#131622",U.fillRect(-15,-4,30,5),U.fillStyle=re?u:V,U.fillRect(-15,-4,30*C.hp/(re?128:92),4),re&&(U.fillStyle=u,U.beginPath(),U.moveTo(-6,-14),U.lineTo(6,-14),U.lineTo(0,-7),U.closePath(),U.fill()),U.restore()}for(let C of I){let V=C.owner===_?u:c[C.owner.team];Ee(C.x,C.y,C.x-C.dx*.035,C.y-C.dy*.035,V+"66",4.5),Ee(C.x,C.y,C.x-C.dx*.018,C.y-C.dy*.018,V,3),ue(C.x,C.y,3,"#fff",V,1)}for(let C of R)U.globalAlpha=C.time/C.ttl,U.fillStyle=C.color,U.fillRect(C.x,C.y,3,3);U.globalAlpha=1;for(let C of S)rt("+1",C.x,C.y,C.color,"italic 900 26px Arial");W&&!_.respawn&&Oe(1,1,958,518,12,null,"rgba(255,64,86,"+W*4+")",5),_.respawn&&rt("重返战场 "+Math.ceil(_.respawn),480,270,"#fff","bold 24px sans-serif")}function Nn(C){if(!m)return;if(document.hidden||document.getElementById("orientation")?.hidden===!1){ke(),p=C,g=requestAnimationFrame(Nn);return}let V=Math.min(.08,Math.max(0,(C-p)*.001));p=C;let re=Math.max(1,Math.ceil(V*90));for(let oe=0;oe<re&&x==="match";oe++)Te(V/re);(x==="match"||V===0)&&bt(),g=requestAnimationFrame(Nn)}function On(){st(),bt()}function tl(){m||(x="ready",m=!0,ne(),ce(),st(),Ft(),bt(),window.addEventListener("resize",On),window.addEventListener("keydown",M,!0),window.addEventListener("keyup",k,!0),window.addEventListener("blur",ke),p=performance.now(),g=requestAnimationFrame(Nn))}function Oi(){m&&(m=!1,cancelAnimationFrame(g),fe(),window.removeEventListener("resize",On),window.removeEventListener("keydown",M,!0),window.removeEventListener("keyup",k,!0),window.removeEventListener("blur",ke),X.remove(),we=[],X=ee=U=Q=null)}return{start:tl,stop:Oi,active:()=>m}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Fd=0,Tu=1,Nd=2;var Eu=1,lc=2,Ci=3,Xi=0,dn=1,Vt=2,gi=0,Os=1,Dn=2,Au=3,Cu=4,Od=5,ms=100,Bd=101,zd=102,kd=103,Vd=104,Hd=200,Gd=201,Wd=202,Xd=203,Pl=204,Ll=205,qd=206,Yd=207,Zd=208,Jd=209,Kd=210,$d=211,jd=212,Qd=213,ep=214,cc=0,hc=1,uc=2,Bs=3,fc=4,dc=5,pc=6,mc=7,ya=0,tp=1,np=2,es=0,ip=1,sp=2,rp=3,op=4,ap=5,lp=6,cp=7;var Ru=300,Ys=301,Zs=302,Js=303,gc=304,Ma=306,Ei=1e3,ps=1001,Dl=1002,Pn=1003,hp=1004;var ba=1005;var Wn=1006,xc=1007;var vs=1008;var Kn=1009,Iu=1010,Pu=1011,Wr=1012,_c=1013,ys=1014,xi=1015,bn=1016,vc=1017,yc=1018,Xr=1020,Lu=35902,Du=35899,Uu=1021,Fu=1022,oi=1023,Ir=1026,qr=1027,Mc=1028,bc=1029,Nu=1030,Sc=1031;var wc=1033,Sa=33776,wa=33777,Ta=33778,Ea=33779,Tc=35840,Ec=35841,Ac=35842,Cc=35843,Rc=36196,Ic=37492,Pc=37496,Lc=37808,Dc=37809,Uc=37810,Fc=37811,Nc=37812,Oc=37813,Bc=37814,zc=37815,kc=37816,Vc=37817,Hc=37818,Gc=37819,Wc=37820,Xc=37821,qc=36492,Yc=36494,Zc=36495,Jc=36283,Kc=36284,$c=36285,jc=36286;var zo=2300,Ul=2301,Rl=2302,fu=2400,du=2401,pu=2402;var up=3200,fp=3201;var Aa=0,dp=1,$n="",un="srgb",zs="srgb-linear",ko="linear",Lt="srgb";var Ns=7680;var mu=519,pp=512,mp=513,gp=514,Ou=515,xp=516,_p=517,vp=518,yp=519,gu=35044,Bu=35048;var zu="300 es",di=2e3,Vo=2001;var qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=1234567,Fo=Math.PI/180,Pr=180/Math.PI;function Ks(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function ku(i,e){return(i%e+e)%e}function A0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function C0(i,e,t){return i!==e?(t-i)/(e-i):0}function No(i,e,t){return(1-t)*i+t*e}function R0(i,e,t,n){return No(i,e,1-Math.exp(-t*n))}function I0(i,e=1){return e-Math.abs(ku(i,e*2)-e)}function P0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function L0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function D0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function U0(i,e){return i+Math.random()*(e-i)}function F0(i){return i*(.5-Math.random())}function N0(i){i!==void 0&&(ed=i);let e=ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function O0(i){return i*Fo}function B0(i){return i*Pr}function z0(i){return(i&i-1)===0&&i!==0}function k0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function V0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function H0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var hn={DEG2RAD:Fo,RAD2DEG:Pr,generateUUID:Ks,clamp:mt,euclideanModulo:ku,mapLinear:A0,inverseLerp:C0,lerp:No,damp:R0,pingpong:I0,smoothstep:P0,smootherstep:L0,randInt:D0,randFloat:U0,randFloatSpread:F0,seededRandom:N0,degToRad:O0,radToDeg:B0,isPowerOfTwo:z0,ceilPowerOfTwo:k0,floorPowerOfTwo:V0,setQuaternionFromProperEuler:H0,normalize:Tn,denormalize:Cr},ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*x,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),E=Math.atan2(T,p*b);g=Math.sin(g*E)/T,a=Math.sin(a*E)/T}let _=a*b;if(l=l*g+d*_,c=c*g+f*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zh=new L,td=new Yi,at=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],b=s[1],y=s[4],_=s[7],T=s[2],E=s[5],I=s[8];return r[0]=o*x+a*b+l*T,r[3]=o*g+a*y+l*E,r[6]=o*p+a*_+l*I,r[1]=c*x+h*b+u*T,r[4]=c*g+h*y+u*E,r[7]=c*p+h*_+u*I,r[2]=d*x+f*b+m*T,r[5]=d*g+f*y+m*E,r[8]=d*p+f*_+m*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(kh.makeScale(e,t)),this}rotate(e){return this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kh=new at;function Vu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mp(){let i=Lr("canvas");return i.style.display="block",i}var nd={};function Dr(i){i in nd||(nd[i]=!0,console.warn(i))}function bp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var id=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sd=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G0(){let i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Lt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:e,whitePoint:n,transfer:ko,toXYZ:id,fromXYZ:sd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:id,fromXYZ:sd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var Et=G0();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pr,Fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=Lr("canvas")),pr.width=e.width,pr.height=e.height;let s=pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},W0=0,Ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vh(s[o].image)):r.push(Vh(s[o]))}else r=Vh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var X0=0,Hh=new L,Mn=class i extends qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ps,s=ps,r=Wn,o=vs,a=oi,l=Kn,c=i.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Ks(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ei:e.x=e.x-Math.floor(e.x);break;case ps:e.x=e.x<0?0:1;break;case Dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ei:e.y=e.y-Math.floor(e.y);break;case ps:e.y=e.y<0?0:1;break;case Dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Ru;Mn.DEFAULT_ANISOTROPY=1;var Rt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(f+1)/2,T=(p+1)/2,E=(h+d)/4,I=(u+x)/4,R=(m+g)/4;return y>_&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=I/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=I/r,s=R/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Mn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ho=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),sl.subVectors(this.max,Eo),mr.subVectors(e.a,Eo),gr.subVectors(e.b,Eo),xr.subVectors(e.c,Eo),as.subVectors(gr,mr),ls.subVectors(xr,gr),Ls.subVectors(mr,xr);let t=[0,-as.z,as.y,0,-ls.z,ls.y,0,-Ls.z,Ls.y,as.z,0,-as.x,ls.z,0,-ls.x,Ls.z,0,-Ls.x,-as.y,as.x,0,-ls.y,ls.x,0,-Ls.y,Ls.x,0];return!Gh(t,mr,gr,xr,sl)||(t=[1,0,0,0,1,0,0,0,1],!Gh(t,mr,gr,xr,sl))?!1:(rl.crossVectors(as,ls),t=[rl.x,rl.y,rl.z],Gh(t,mr,gr,xr,sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new L,new L,new L,new L,new L,new L,new L,new L],hi=new L,il=new Ai,mr=new L,gr=new L,xr=new L,as=new L,ls=new L,Ls=new L,Eo=new L,sl=new L,rl=new L,Ds=new L;function Gh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ds.fromArray(i,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var q0=new Ai,Ao=new L,Wh=new L,Ln=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):q0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ao,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Wh)),this.expandByPoint(Ao.copy(e.center).sub(Wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ki=new L,Xh=new L,ol=new L,cs=new L,qh=new L,al=new L,Yh=new L,ks=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xh.copy(e).add(t).multiplyScalar(.5),ol.copy(t).sub(e).normalize(),cs.copy(this.origin).sub(Xh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ol),a=cs.dot(this.direction),l=-cs.dot(ol),c=cs.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xh).addScaledVector(ol,d),f}intersectSphere(e,t){ki.subVectors(e.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,s,r){qh.subVectors(t,e),al.subVectors(n,e),Yh.crossVectors(qh,al);let o=this.direction.dot(Yh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cs.subVectors(this.origin,e);let l=a*this.direction.dot(al.crossVectors(cs,al));if(l<0)return null;let c=a*this.direction.dot(qh.cross(cs));if(c<0||l+c>o)return null;let h=-a*cs.dot(Yh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,x,g)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/_r.setFromMatrixColumn(e,0).length(),r=1/_r.setFromMatrixColumn(e,1).length(),o=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y0,e,Z0)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),hs.crossVectors(n,Vn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),hs.crossVectors(n,Vn)),hs.normalize(),ll.crossVectors(Vn,hs),s[0]=hs.x,s[4]=ll.x,s[8]=Vn.x,s[1]=hs.y,s[5]=ll.y,s[9]=Vn.y,s[2]=hs.z,s[6]=ll.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],y=n[7],_=n[11],T=n[15],E=s[0],I=s[4],R=s[8],S=s[12],v=s[1],P=s[5],N=s[9],G=s[13],Y=s[2],W=s[6],X=s[10],ee=s[14],U=s[3],pe=s[7],xe=s[11],Ne=s[15];return r[0]=o*E+a*v+l*Y+c*U,r[4]=o*I+a*P+l*W+c*pe,r[8]=o*R+a*N+l*X+c*xe,r[12]=o*S+a*G+l*ee+c*Ne,r[1]=h*E+u*v+d*Y+f*U,r[5]=h*I+u*P+d*W+f*pe,r[9]=h*R+u*N+d*X+f*xe,r[13]=h*S+u*G+d*ee+f*Ne,r[2]=m*E+x*v+g*Y+p*U,r[6]=m*I+x*P+g*W+p*pe,r[10]=m*R+x*N+g*X+p*xe,r[14]=m*S+x*G+g*ee+p*Ne,r[3]=b*E+y*v+_*Y+T*U,r[7]=b*I+y*P+_*W+T*pe,r[11]=b*R+y*N+_*X+T*xe,r[15]=b*S+y*G+_*ee+T*Ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=u*g*c-x*d*c+x*l*f-a*g*f-u*l*p+a*d*p,y=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,_=h*x*c-m*u*c+m*a*f-o*x*f-h*a*p+o*u*p,T=m*u*l-h*x*l-m*a*d+o*x*d+h*a*g-o*u*g,E=t*b+n*y+s*_+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=b*I,e[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*p-n*d*p)*I,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*I,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*I,e[4]=y*I,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*I,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*I,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*I,e[8]=_*I,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*p-t*u*p)*I,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*p+t*a*p)*I,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*I,e[12]=T*I,e[13]=(h*x*s-m*u*s+m*n*d-t*x*d-h*n*g+t*u*g)*I,e[14]=(m*a*s-o*x*s-m*n*l+t*x*l+o*n*g-t*a*g)*I,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,b=l*c,y=l*h,_=l*u,T=n.x,E=n.y,I=n.z;return s[0]=(1-(x+p))*T,s[1]=(f+_)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(f-_)*E,s[5]=(1-(d+p))*E,s[6]=(g+b)*E,s[7]=0,s[8]=(m+y)*I,s[9]=(g-b)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),a=_r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ui.copy(this);let c=1/r,h=1/o,u=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,t.setFromRotationMatrix(ui),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=di,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===di)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Vo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=di,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===di)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Vo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new L,ui=new _t,Y0=new L(0,0,0),Z0=new L(1,1,1),hs=new L,ll=new L,Vn=new L,rd=new _t,od=new Yi,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return od.setFromEuler(this),this.setFromQuaternion(od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},J0=0,ad=new L,vr=new Yi,Vi=new _t,cl=new L,Co=new L,K0=new L,$0=new Yi,ld=new L(1,0,0),cd=new L(0,1,0),hd=new L(0,0,1),ud={type:"added"},j0={type:"removed"},yr={type:"childadded",child:null},Zh={type:"childremoved",child:null},$t=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Xn,n=new Yi,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new at}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(ld,e)}rotateY(e){return this.rotateOnAxis(cd,e)}rotateZ(e){return this.rotateOnAxis(hd,e)}translateOnAxis(e,t){return ad.copy(e).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ld,e)}translateY(e){return this.translateOnAxis(cd,e)}translateZ(e){return this.translateOnAxis(hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cl.copy(e):cl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Co,cl,this.up):Vi.lookAt(cl,Co,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Vi),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ud),yr.child=e,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j0),Zh.child=e,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ud),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,K0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,$0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};$t.DEFAULT_UP=new L(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new L,Hi=new L,Jh=new L,Gi=new L,Mr=new L,br=new L,fd=new L,Kh=new L,$h=new L,jh=new L,Qh=new Rt,eu=new Rt,tu=new Rt,ds=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fi.subVectors(s,t),Hi.subVectors(n,t),Jh.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(Hi),l=fi.dot(Jh),c=Hi.dot(Hi),h=Hi.dot(Jh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Qh.setScalar(0),eu.setScalar(0),tu.setScalar(0),Qh.fromBufferAttribute(e,t),eu.fromBufferAttribute(e,n),tu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Qh,r.x),o.addScaledVector(eu,r.y),o.addScaledVector(tu,r.z),o}static isFrontFacing(e,t,n,s){return fi.subVectors(n,t),Hi.subVectors(e,t),fi.cross(Hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),fi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,n),br.subVectors(r,n),Kh.subVectors(e,n);let l=Mr.dot(Kh),c=br.dot(Kh);if(l<=0&&c<=0)return t.copy(n);$h.subVectors(e,s);let h=Mr.dot($h),u=br.dot($h);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Mr,o);jh.subVectors(e,r);let f=Mr.dot(jh),m=br.dot(jh);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(br,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return fd.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(fd,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Mr,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},hl={h:0,s:0,l:0};function nu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=ku(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=nu(o,r,e+1/3),this.g=nu(o,r,e),this.b=nu(o,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=Sp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Et.workingToColorSpace(yn.copy(this),e),Math.round(mt(yn.r*255,0,255))*65536+Math.round(mt(yn.g*255,0,255))*256+Math.round(mt(yn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=un){Et.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(hl);let n=No(us.h,hl.h,t),s=No(us.s,hl.s,t),r=No(us.l,hl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Le;Le.NAMES=Sp;var Q0=0,qn=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=Os,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Ll,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ll&&(n.blendDst=this.blendDst),this.blendEquation!==ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pt=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=new L,ul=new ae,eg=0,en=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gu,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ul.fromBufferAttribute(this,t),ul.applyMatrix3(e),this.setXY(t,ul.x,ul.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Cr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),s=Tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),s=Tn(s,this.array),r=Tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gu&&(e.usage=this.usage),e}};var Go=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wo=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},tg=0,ii=new _t,iu=new $t,Sr=new L,Hn=new Ai,Ro=new Ai,cn=new L,xt=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vu(e)?Wo:Go)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return iu.lookAt(e),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Hn.min,Ro.min),Hn.expandByPoint(cn),cn.addVectors(Hn.max,Ro.max),Hn.expandByPoint(cn)):(Hn.expandByPoint(Ro.min),Hn.expandByPoint(Ro.max))}Hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(Sr.fromBufferAttribute(e,c),cn.add(Sr)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;let c=new L,h=new L,u=new L,d=new ae,f=new ae,m=new ae,x=new L,g=new L;function p(R,S,v){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),a[R].add(x),a[S].add(x),a[v].add(x),l[R].add(g),l[S].add(g),l[v].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,S=b.length;R<S;++R){let v=b[R],P=v.start,N=v.count;for(let G=P,Y=P+N;G<Y;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let y=new L,_=new L,T=new L,E=new L;function I(R){T.fromBufferAttribute(s,R),E.copy(T);let S=a[R];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(E,S);let P=_.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,S=b.length;R<S;++R){let v=b[R],P=v.start,N=v.count;for(let G=P,Y=P+N;G<Y;G+=3)I(e.getX(G+0)),I(e.getX(G+1)),I(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new en(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dd=new _t,Us=new ks,fl=new Ln,pd=new L,dl=new L,pl=new L,ml=new L,su=new L,gl=new L,md=new L,xl=new L,kt=class extends $t{constructor(e=new xt,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){gl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(su.fromBufferAttribute(u,e),o?gl.addScaledVector(su,h):gl.addScaledVector(su.sub(t),h))}t.add(gl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(fl.containsPoint(Us.origin)===!1&&(Us.intersectSphere(fl,pd)===null||Us.origin.distanceToSquared(pd)>(e.far-e.near)**2))&&(dd.copy(r).invert(),Us.copy(e.ray).applyMatrix4(dd),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,T=y;_<T;_+=3){let E=a.getX(_),I=a.getX(_+1),R=a.getX(_+2);s=_l(this,p,e,n,c,h,u,E,I,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=_l(this,o,e,n,c,h,u,b,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,T=y;_<T;_+=3){let E=_,I=_+1,R=_+2;s=_l(this,p,e,n,c,h,u,E,I,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=g,y=g+1,_=g+2;s=_l(this,o,e,n,c,h,u,b,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ng(i,e,t,n,s,r,o,a){let l;if(e.side===dn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Xi,a),l===null)return null;xl.copy(a),xl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xl);return c<t.near||c>t.far?null:{distance:c,point:xl.clone(),object:i}}function _l(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,dl),i.getVertexPosition(l,pl),i.getVertexPosition(c,ml);let h=ng(i,e,t,n,dl,pl,ml,md);if(h){let u=new L;ds.getBarycoord(md,dl,pl,ml,u),s&&(h.uv=ds.getInterpolatedAttribute(s,a,l,c,u,new ae)),r&&(h.uv1=ds.getInterpolatedAttribute(r,a,l,c,u,new ae)),o&&(h.normal=ds.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};ds.getNormal(dl,pl,ml,d.normal),h.face=d,h.barycoord=u}return h}var ri=class i extends xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function m(x,g,p,b,y,_,T,E,I,R,S){let v=_/I,P=T/R,N=_/2,G=T/2,Y=E/2,W=I+1,X=R+1,ee=0,U=0,pe=new L;for(let xe=0;xe<X;xe++){let Ne=xe*P-G;for(let Qe=0;Qe<W;Qe++){let ct=Qe*v-N;pe[x]=ct*b,pe[g]=Ne*y,pe[p]=Y,c.push(pe.x,pe.y,pe.z),pe[x]=0,pe[g]=0,pe[p]=E>0?1:-1,h.push(pe.x,pe.y,pe.z),u.push(Qe/I),u.push(1-xe/R),ee+=1}}for(let xe=0;xe<R;xe++)for(let Ne=0;Ne<I;Ne++){let Qe=d+Ne+W*xe,ct=d+Ne+W*(xe+1),wt=d+(Ne+1)+W*(xe+1),nt=d+(Ne+1)+W*xe;l.push(Qe,ct,nt),l.push(ct,wt,nt),U+=6}a.addGroup(f,U,S),f+=U,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=$s(i[t]);for(let s in n)e[s]=n[s]}return e}function ig(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var ts={clone:$s,merge:Sn},sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sg,this.fragmentShader=rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=ig(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xo=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new L,gd=new ae,xd=new ae,Qt=class extends Xo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,gd,xd),t.subVectors(xd,gd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wr=-90,Tr=1,Bl=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(wr,Tr,e,t);s.layers=this.layers,this.add(s);let r=new Qt(wr,Tr,e,t);r.layers=this.layers,this.add(r);let o=new Qt(wr,Tr,e,t);o.layers=this.layers,this.add(o);let a=new Qt(wr,Tr,e,t);a.layers=this.layers,this.add(a);let l=new Qt(wr,Tr,e,t);l.layers=this.layers,this.add(l);let c=new Qt(wr,Tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},qo=class extends Mn{constructor(e=[],t=Ys,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zl=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ri(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:gi});r.uniforms.tEquirect.value=t;let o=new kt(s,r),a=t.minFilter;return t.minFilter===vs&&(t.minFilter=Wn),new Bl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Gn=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},og={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(og)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zi=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Or=class extends Mn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Pn,h=Pn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zo=class extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new _t,_d=new _t,vl=[],vd=new Ai,ag=new _t,Io=new kt,Po=new Ln,Vs=class extends kt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ag)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),vd.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(vd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Po.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),_d.multiplyMatrices(n,Er),Io.matrixWorld=_d,Io.raycast(e,vl);for(let o=0,a=vl.length;o<a;o++){let l=vl[o];l.instanceId=r,l.object=this,t.push(l)}vl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Or(new Float32Array(s*this.count),s,this.count,Mc,xi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ru=new L,lg=new L,cg=new at,si=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ru.subVectors(n,t).cross(lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ru),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cg.getNormalMatrix(e),s=this.coplanarPoint(ru).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new Ln,hg=new ae(.5,.5),yl=new L,Br=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],y=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,p-m,T-b).normalize(),s[1].setComponents(c+o,f+h,p+m,T+b).normalize(),s[2].setComponents(c+a,f+u,p+x,T+y).normalize(),s[3].setComponents(c-a,f-u,p-x,T-y).normalize(),n)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,f-d,p-g,T-_).normalize();else if(s[4].setComponents(c-l,f-d,p-g,T-_).normalize(),t===di)s[5].setComponents(c+l,f+d,p+g,T+_).normalize();else if(t===Vo)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=hg.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yl.x=s.normal.x>0?e.max.x:e.min.x,yl.y=s.normal.y>0?e.max.y:e.min.y,yl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var kl=class extends qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vl=new L,Hl=new L,yd=new _t,Lo=new ks,Ml=new Ln,ou=new L,Md=new L,Gl=class extends $t{constructor(e=new xt,t=new kl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vl.fromBufferAttribute(t,s-1),Hl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vl.distanceTo(Hl);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,e.ray.intersectsSphere(Ml)===!1)return;yd.copy(s).invert(),Lo.copy(e.ray).applyMatrix4(yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=h.getX(x),b=h.getX(x+1),y=bl(this,e,Lo,l,p,b,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=bl(this,e,Lo,l,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=bl(this,e,Lo,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=bl(this,e,Lo,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Vl.fromBufferAttribute(a,s),Hl.fromBufferAttribute(a,r),t.distanceSqToSegment(Vl,Hl,ou,Md)>n)return;ou.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ou);if(!(c<e.near||c>e.far))return{distance:c,point:Md.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var bd=new L,Sd=new L,Jo=class extends Gl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)bd.fromBufferAttribute(t,s),Sd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bd.distanceTo(Sd);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zr=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wd=new _t,xu=new ks,Sl=new Ln,wl=new L,Hs=class extends $t{constructor(e=new xt,t=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,e.ray.intersectsSphere(Sl)===!1)return;wd.copy(s).invert(),xu.copy(e.ray).applyMatrix4(wd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);wl.fromBufferAttribute(u,g),Td(wl,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)wl.fromBufferAttribute(u,m),Td(wl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Td(i,e,t,n,s,r,o){let a=xu.distanceSqToPoint(i);if(a<t){let l=new L;xu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ko=class extends Mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$o=class extends Mn{constructor(e,t,n=ys,s,r,o,a=Pn,l=Pn,c,h=Ir,u=1){if(h!==Ir&&h!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jo=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qo=class i extends xt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=n*2+r,x=s+1,g=new L,p=new L;for(let b=0;b<=m;b++){let y=0,_=0,T=0,E=0;if(b<=n){let S=b/n,v=S*Math.PI/2;_=-h-e*Math.cos(v),T=e*Math.sin(v),E=-e*Math.cos(v),y=S*u}else if(b<=n+r){let S=(b-n)/r;_=-h+S*t,T=e,E=0,y=u+S*d}else{let S=(b-n-r)/n,v=S*Math.PI/2;_=h+e*Math.sin(v),T=e*Math.cos(v),E=e*Math.sin(v),y=u+d+S*u}let I=Math.max(0,Math.min(1,y/f)),R=0;b===0?R=.5/s:b===m&&(R=-.5/s);for(let S=0;S<=s;S++){let v=S/s,P=v*Math.PI*2,N=Math.sin(P),G=Math.cos(P);p.x=-T*G,p.y=_,p.z=T*N,a.push(p.x,p.y,p.z),g.set(-T*G,E,T*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(v+R,I)}if(b>0){let S=(b-1)*x;for(let v=0;v<s;v++){let P=S+v,N=S+v+1,G=b*x+v,Y=b*x+v+1;o.push(P,N,G),o.push(N,Y,G)}}}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ji=class i extends xt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;b(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function b(){let _=new L,T=new L,E=0,I=(t-e)/n;for(let R=0;R<=r;R++){let S=[],v=R/r,P=v*(t-e)+e;for(let N=0;N<=s;N++){let G=N/s,Y=G*l+a,W=Math.sin(Y),X=Math.cos(Y);T.x=P*W,T.y=-v*n+g,T.z=P*X,u.push(T.x,T.y,T.z),_.set(W,I,X).normalize(),d.push(_.x,_.y,_.z),f.push(G,1-v),S.push(m++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let v=x[S][R],P=x[S+1][R],N=x[S+1][R+1],G=x[S][R+1];(e>0||S!==0)&&(h.push(v,P,G),E+=3),(t>0||S!==r-1)&&(h.push(P,N,G),E+=3)}c.addGroup(p,E,0),p+=E}function y(_){let T=m,E=new ae,I=new L,R=0,S=_===!0?e:t,v=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),m++;let P=m;for(let N=0;N<=s;N++){let Y=N/s*l+a,W=Math.cos(Y),X=Math.sin(Y);I.x=S*X,I.y=g*v,I.z=S*W,u.push(I.x,I.y,I.z),d.push(0,v,0),E.x=W*.5+.5,E.y=X*.5*v+.5,f.push(E.x,E.y),m++}for(let N=0;N<s;N++){let G=T+N,Y=P+N;_===!0?h.push(Y,Y+1,G):h.push(Y+1,Y,G),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ea=class i extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new L,_=new L,T=new L;for(let E=0;E<t.length;E+=3)f(t[E+0],y),f(t[E+1],_),f(t[E+2],T),l(y,_,T,b)}function l(b,y,_,T){let E=T+1,I=[];for(let R=0;R<=E;R++){I[R]=[];let S=b.clone().lerp(_,R/E),v=y.clone().lerp(_,R/E),P=E-R;for(let N=0;N<=P;N++)N===0&&R===E?I[R][N]=S:I[R][N]=S.clone().lerp(v,N/P)}for(let R=0;R<E;R++)for(let S=0;S<2*(E-R)-1;S++){let v=Math.floor(S/2);S%2===0?(d(I[R][v+1]),d(I[R+1][v]),d(I[R][v])):(d(I[R][v+1]),d(I[R+1][v+1]),d(I[R+1][v]))}}function c(b){let y=new L;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(b),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let b=new L;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let _=g(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;o.push(_,1-T)}m(),u()}function u(){for(let b=0;b<o.length;b+=6){let y=o[b+0],_=o[b+2],T=o[b+4],E=Math.max(y,_,T),I=Math.min(y,_,T);E>.9&&I<.1&&(y<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),T<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,y){let _=b*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){let b=new L,y=new L,_=new L,T=new L,E=new ae,I=new ae,R=new ae;for(let S=0,v=0;S<r.length;S+=9,v+=6){b.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),E.set(o[v+0],o[v+1]),I.set(o[v+2],o[v+3]),R.set(o[v+4],o[v+5]),T.copy(b).add(y).add(_).divideScalar(3);let P=g(T);x(E,v+0,b,P),x(I,v+2,y,P),x(R,v+4,_,P)}}function x(b,y,_,T){T<0&&b.x===1&&(o[y]=b.x-1),_.x===0&&_.z===0&&(o[y]=T/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ae:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new _t;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(mt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(mt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},kr=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wl=class extends kr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Tl=new L,au=new Gu,lu=new Gu,cu=new Gu,pi=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Tl.subVectors(s[0],s[1]).add(s[0]),c=Tl);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Tl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),au.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),lu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),cu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(au.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),lu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),cu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(au.calc(l),lu.calc(l),cu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ed(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function ug(i,e){let t=1-i;return t*t*e}function fg(i,e){return 2*(1-i)*i*e}function dg(i,e){return i*i*e}function Oo(i,e,t,n){return ug(i,e)+fg(i,t)+dg(i,n)}function pg(i,e){let t=1-i;return t*t*t*e}function mg(i,e){let t=1-i;return 3*t*t*i*e}function gg(i,e){return 3*(1-i)*i*i*e}function xg(i,e){return i*i*i*e}function Bo(i,e,t,n,s){return pg(i,e)+mg(i,t)+gg(i,n)+xg(i,s)}var ta=class extends Yn{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Bo(e,s.x,r.x,o.x,a.x),Bo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xl=class extends Yn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Bo(e,s.x,r.x,o.x,a.x),Bo(e,s.y,r.y,o.y,a.y),Bo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},na=class extends Yn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends Yn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends Yn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(e,s.x,r.x,o.x),Oo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends Yn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(e,s.x,r.x,o.x),Oo(e,s.y,r.y,o.y),Oo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ed(a,l.x,c.x,h.x,u.x),Ed(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},Yl=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:pi,CubicBezierCurve:ta,CubicBezierCurve3:Xl,EllipseCurve:kr,LineCurve:na,LineCurve3:ql,QuadraticBezierCurve:ia,QuadraticBezierCurve3:sa,SplineCurve:ra}),Zl=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Yl[s.type]().fromJSON(s))}return this}},oa=class extends Zl{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new na(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ia(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ta(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ra(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new kr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sn=class extends oa{constructor(e){super(e),this.uuid=Ks(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new oa().fromJSON(s))}return this}};function _g(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Sg(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return aa(r,o,t,a,l,c,0),o}function wp(i,e,t,n,s){let r;if(s===Ug(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ad(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ad(o/n|0,i[o],i[o+1],r);return r&&Vr(r,r.next)&&(ca(r),r=r.next),r}function Gs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Vr(t,t.next)||Yt(t.prev,t,t.next)===0)){if(ca(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function aa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Cg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?yg(i,n,s,r):vg(i)){e.push(l.i,i.i,c.i),ca(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Mg(Gs(i),e),aa(i,e,t,n,s,r,2)):o===2&&bg(i,e,t,n,s,r):aa(Gs(i),e,t,n,s,r,1);break}}}function vg(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Uo(s,a,r,l,o,c,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Yt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),x=Math.max(a,l,c),g=Math.max(h,u,d),p=_u(f,m,e,t,n),b=_u(x,g,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Uo(a,h,l,u,c,d,y.x,y.y)&&Yt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Uo(a,h,l,u,c,d,_.x,_.y)&&Yt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Uo(a,h,l,u,c,d,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Uo(a,h,l,u,c,d,_.x,_.y)&&Yt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Mg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Vr(n,s)&&Ep(n,t,t.next,s)&&la(n,s)&&la(s,n)&&(e.push(n.i,t.i,s.i),ca(t),ca(t.next),t=i=s),t=t.next}while(t!==i);return Gs(t)}function bg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Pg(o,a)){let l=Ap(o,a);o=Gs(o,o.next),l=Gs(l,l.next),aa(o,e,t,n,s,r,0),aa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Sg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=wp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ig(c))}s.sort(wg);for(let r=0;r<s.length;r++)t=Tg(s[r],t);return t}function wg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Tg(i,e){let t=Eg(i,e);if(!t)return e;let n=Ap(t,i);return Gs(n,n.next),Gs(t,t.next)}function Eg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Vr(i,t))return t;do{if(Vr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Tp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);la(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Ag(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Ag(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function Cg(i,e,t,n){let s=i;do s.z===0&&(s.z=_u(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rg(s)}function Rg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function _u(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ig(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Uo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Tp(i,e,t,n,s,r,o,a)}function Pg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Lg(i,e)&&(la(i,e)&&la(e,i)&&Dg(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||Vr(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Vr(i,e){return i.x===e.x&&i.y===e.y}function Ep(i,e,t,n){let s=Al(Yt(i,e,t)),r=Al(Yt(i,e,n)),o=Al(Yt(t,n,i)),a=Al(Yt(t,n,e));return!!(s!==r&&o!==a||s===0&&El(i,t,e)||r===0&&El(i,n,e)||o===0&&El(t,i,n)||a===0&&El(t,e,n))}function El(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Al(i){return i>0?1:i<0?-1:0}function Lg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ep(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function la(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function Dg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ap(i,e){let t=vu(i.i,i.x,i.y),n=vu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ad(i,e,t,n){let s=vu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ug(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var yu=class{static triangulate(e,t,n=2){return _g(e,t,n)}},Ti=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cd(e),Rd(n,e);let o=e.length;t.forEach(Cd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Rd(n,t[l]);let a=yu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Cd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Zn=class i extends xt{constructor(e=new sn([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Fg,y,_=!1,T,E,I,R;p&&(y=p.getSpacedPoints(h),_=!0,d=!1,T=p.computeFrenetFrames(h,!1),E=new L,I=new L,R=new L),d||(g=0,f=0,m=0,x=0);let S=a.extractPoints(c),v=S.shape,P=S.holes;if(!Ti.isClockWise(v)){v=v.reverse();for(let le=0,J=P.length;le<J;le++){let ie=P[le];Ti.isClockWise(ie)&&(P[le]=ie.reverse())}}function G(le){let ie=10000000000000001e-36,ne=le[0];for(let be=1;be<=le.length;be++){let fe=be%le.length,Se=le[fe],st=Se.x-ne.x,et=Se.y-ne.y,A=st*st+et*et,M=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(ne.x),Math.abs(ne.y)),k=ie*M*M;if(A<=k){le.splice(fe,1),be--;continue}ne=Se}}G(v),P.forEach(G);let Y=P.length,W=v;for(let le=0;le<Y;le++){let J=P[le];v=v.concat(J)}function X(le,J,ie){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(J,ie)}let ee=v.length;function U(le,J,ie){let ne,be,fe,Se=le.x-J.x,st=le.y-J.y,et=ie.x-le.x,A=ie.y-le.y,M=Se*Se+st*st,k=Se*A-st*et;if(Math.abs(k)>Number.EPSILON){let $=Math.sqrt(M),ce=Math.sqrt(et*et+A*A),j=J.x-st/$,ke=J.y+Se/$,ye=ie.x-A/ce,Be=ie.y+et/ce,Ve=((ye-j)*A-(Be-ke)*et)/(Se*A-st*et);ne=j+Se*Ve-le.x,be=ke+st*Ve-le.y;let me=ne*ne+be*be;if(me<=2)return new ae(ne,be);fe=Math.sqrt(me/2)}else{let $=!1;Se>Number.EPSILON?et>Number.EPSILON&&($=!0):Se<-Number.EPSILON?et<-Number.EPSILON&&($=!0):Math.sign(st)===Math.sign(A)&&($=!0),$?(ne=-st,be=Se,fe=Math.sqrt(M)):(ne=Se,be=st,fe=Math.sqrt(M/2))}return new ae(ne/fe,be/fe)}let pe=[];for(let le=0,J=W.length,ie=J-1,ne=le+1;le<J;le++,ie++,ne++)ie===J&&(ie=0),ne===J&&(ne=0),pe[le]=U(W[le],W[ie],W[ne]);let xe=[],Ne,Qe=pe.concat();for(let le=0,J=Y;le<J;le++){let ie=P[le];Ne=[];for(let ne=0,be=ie.length,fe=be-1,Se=ne+1;ne<be;ne++,fe++,Se++)fe===be&&(fe=0),Se===be&&(Se=0),Ne[ne]=U(ie[ne],ie[fe],ie[Se]);xe.push(Ne),Qe=Qe.concat(Ne)}let ct;if(g===0)ct=Ti.triangulateShape(W,P);else{let le=[],J=[];for(let ie=0;ie<g;ie++){let ne=ie/g,be=f*Math.cos(ne*Math.PI/2),fe=m*Math.sin(ne*Math.PI/2)+x;for(let Se=0,st=W.length;Se<st;Se++){let et=X(W[Se],pe[Se],fe);we(et.x,et.y,-be),ne===0&&le.push(et)}for(let Se=0,st=Y;Se<st;Se++){let et=P[Se];Ne=xe[Se];let A=[];for(let M=0,k=et.length;M<k;M++){let $=X(et[M],Ne[M],fe);we($.x,$.y,-be),ne===0&&A.push($)}ne===0&&J.push(A)}}ct=Ti.triangulateShape(le,J)}let wt=ct.length,nt=m+x;for(let le=0;le<ee;le++){let J=d?X(v[le],Qe[le],nt):v[le];_?(I.copy(T.normals[0]).multiplyScalar(J.x),E.copy(T.binormals[0]).multiplyScalar(J.y),R.copy(y[0]).add(I).add(E),we(R.x,R.y,R.z)):we(J.x,J.y,0)}for(let le=1;le<=h;le++)for(let J=0;J<ee;J++){let ie=d?X(v[J],Qe[J],nt):v[J];_?(I.copy(T.normals[le]).multiplyScalar(ie.x),E.copy(T.binormals[le]).multiplyScalar(ie.y),R.copy(y[le]).add(I).add(E),we(R.x,R.y,R.z)):we(ie.x,ie.y,u/h*le)}for(let le=g-1;le>=0;le--){let J=le/g,ie=f*Math.cos(J*Math.PI/2),ne=m*Math.sin(J*Math.PI/2)+x;for(let be=0,fe=W.length;be<fe;be++){let Se=X(W[be],pe[be],ne);we(Se.x,Se.y,u+ie)}for(let be=0,fe=P.length;be<fe;be++){let Se=P[be];Ne=xe[be];for(let st=0,et=Se.length;st<et;st++){let A=X(Se[st],Ne[st],ne);_?we(A.x,A.y+y[h-1].y,y[h-1].x+ie):we(A.x,A.y,u+ie)}}}Q(),q();function Q(){let le=s.length/3;if(d){let J=0,ie=ee*J;for(let ne=0;ne<wt;ne++){let be=ct[ne];Ce(be[2]+ie,be[1]+ie,be[0]+ie)}J=h+g*2,ie=ee*J;for(let ne=0;ne<wt;ne++){let be=ct[ne];Ce(be[0]+ie,be[1]+ie,be[2]+ie)}}else{for(let J=0;J<wt;J++){let ie=ct[J];Ce(ie[2],ie[1],ie[0])}for(let J=0;J<wt;J++){let ie=ct[J];Ce(ie[0]+ee*h,ie[1]+ee*h,ie[2]+ee*h)}}n.addGroup(le,s.length/3-le,0)}function q(){let le=s.length/3,J=0;he(W,J),J+=W.length;for(let ie=0,ne=P.length;ie<ne;ie++){let be=P[ie];he(be,J),J+=be.length}n.addGroup(le,s.length/3-le,1)}function he(le,J){let ie=le.length;for(;--ie>=0;){let ne=ie,be=ie-1;be<0&&(be=le.length-1);for(let fe=0,Se=h+g*2;fe<Se;fe++){let st=ee*fe,et=ee*(fe+1),A=J+ne+st,M=J+be+st,k=J+be+et,$=J+ne+et;Ke(A,M,k,$)}}}function we(le,J,ie){l.push(le),l.push(J),l.push(ie)}function Ce(le,J,ie){Tt(le),Tt(J),Tt(ie);let ne=s.length/3,be=b.generateTopUV(n,s,ne-3,ne-2,ne-1);D(be[0]),D(be[1]),D(be[2])}function Ke(le,J,ie,ne){Tt(le),Tt(J),Tt(ne),Tt(J),Tt(ie),Tt(ne);let be=s.length/3,fe=b.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);D(fe[0]),D(fe[1]),D(fe[3]),D(fe[1]),D(fe[2]),D(fe[3])}function Tt(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function D(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ng(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yl[s.type]().fromJSON(s)),new i(n,e.options)}},Fg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ae(r,o),new ae(a,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ae(o,1-l),new ae(c,1-u),new ae(d,1-m),new ae(x,1-p)]:[new ae(a,1-l),new ae(h,1-u),new ae(f,1-m),new ae(g,1-p)]}};function Ng(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ha=class i extends ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ua=class i extends xt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=mt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new L,d=new ae,f=new L,m=new L,x=new L,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let b=0;b<=t;b++){let y=n+b*h*s,_=Math.sin(y),T=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*_,u.y=e[E].y,u.z=e[E].x*T,o.push(u.x,u.y,u.z),d.x=b/t,d.y=E/(e.length-1),a.push(d.x,d.y);let I=l[3*E+0]*_,R=l[3*E+1],S=l[3*E+0]*T;c.push(I,R,S)}}for(let b=0;b<t;b++)for(let y=0;y<e.length-1;y++){let _=y+b*e.length,T=_,E=_+e.length,I=_+e.length+1,R=_+1;r.push(T,E,R),r.push(I,R,E)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ws=class i extends ea{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},fn=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let b=p*d-o;for(let y=0;y<c;y++){let _=y*u-r;m.push(_,-b,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let y=b+c*p,_=b+c*(p+1),T=b+1+c*(p+1),E=b+1+c*p;f.push(y,_,E),f.push(_,T,E)}this.setIndex(f),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var fa=class i extends xt{constructor(e=new sn([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;Ti.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let b=m[g];Ti.isClockWise(b)===!0&&(m[g]=b.reverse())}let x=Ti.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let b=m[g];f=f.concat(b)}for(let g=0,p=f.length;g<p;g++){let b=f[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,p=x.length;g<p;g++){let b=x[g],y=b[0]+u,_=b[1]+u,T=b[2]+u;n.push(y,_,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Og(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Og(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var mi=class i extends xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let b=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let E=T/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(E+_,1-y),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let y=h[p][b+1],_=h[p][b],T=h[p+1][b],E=h[p+1][b+1];(p!==0||o>0)&&f.push(y,_,E),(p!==n-1||l<Math.PI)&&f.push(_,T,E)}this.setIndex(f),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xs=class i extends xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;o.push(x,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ki=class i extends xt{constructor(e=new sa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new ae,h=new L,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),b(),p()}function g(y){h=e.getPointAt(y/t,h);let _=o.normals[y],T=o.binormals[y];for(let E=0;E<=s;E++){let I=E/s*Math.PI*2,R=Math.sin(I),S=-Math.cos(I);l.x=S*_.x+R*T.x,l.y=S*_.y+R*T.y,l.z=S*_.z+R*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let T=(s+1)*(y-1)+(_-1),E=(s+1)*y+(_-1),I=(s+1)*y+_,R=(s+1)*(y-1)+_;m.push(T,E,R),m.push(E,I,R)}}function b(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)c.x=y/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Yl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var da=class extends qn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Le(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Ut=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var pa=class extends qn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Le(16777215),this.specular=new Le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var gs=class extends qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jl=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Bg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$l=class extends qs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case du:r=e,a=2*t-n;break;case pu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case du:o=e,l=2*n-t;break;case pu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+b*o[c+T]+y*o[l+T]+_*o[u+T];return r}},jl=class extends qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ql=class extends qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cl(t,this.TimeBufferType),this.values=Cl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cl(e.times,Array),values:Cl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $l(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zo:t=this.InterpolantFactoryMethodDiscrete;break;case Ul:t=this.InterpolantFactoryMethodLinear;break;case Rl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Bg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Ul;var xs=class extends Jn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=zo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};ec.prototype.ValueTypeName="color";var tc=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};tc.prototype.ValueTypeName="number";var nc=class extends qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Yi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ma=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Jn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=zo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};ic.prototype.ValueTypeName="vector";var Il={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},sc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cp=new sc,Hr=class{constructor(e){this.manager=e!==void 0?e:Cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=new WeakMap,rc=class extends Hr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Il.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ar.get(o);u===void 0&&(u=[],Ar.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Lr("img");function l(){h(),t&&t(this);let u=Ar.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ar.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Il.remove(`image:${e}`);let d=Ar.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Il.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ga=class extends Hr{constructor(e){super(e)}load(e,t,n,s){let r=new Mn,o=new rc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Gr=class extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$i=class extends Gr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hu=new _t,Id=new L,Pd=new L,oc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Id.setFromMatrixPosition(e.matrixWorld),t.position.copy(Id),Pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pd),t.updateMatrixWorld(),hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ld=new _t,Do=new L,uu=new L,Mu=class extends oc{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Do.setFromMatrixPosition(e.matrixWorld),n.position.copy(Do),uu.copy(n.position),uu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(uu),n.updateMatrixWorld(),s.makeTranslation(-Do.x,-Do.y,-Do.z),Ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld,n.coordinateSystem,n.reversedDepth)}},xa=class extends Gr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ji=class extends Xo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bu=class extends oc{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new bu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ac=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},_a=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Wu="\\[\\]\\.:\\/",zg=new RegExp("["+Wu+"]","g"),Xu="[^"+Wu+"]",kg="[^"+Wu.replace("\\.","")+"]",Vg=/((?:WC+[\/:])*)/.source.replace("WC",Xu),Hg=/(WCOD+)?/.source.replace("WCOD",kg),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),Wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),Xg=new RegExp("^"+Vg+Hg+Gg+Wg+"$"),qg=["material","materials","bones","map"],Su=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zg,"")}static parseTrackName(e){let t=Xg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Su;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var Dd=new _t,va=class{constructor(e,t,n=0,s=1/0){this.ray=new ks(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dd),this}intersectObject(e,t=!0,n=[]){return wu(e,this,n,t),n.sort(Ud),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)wu(e[s],this,n,t);return n.sort(Ud),n}};function Ud(i,e){return i.distance-e.distance}function wu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)wu(r[o],e,t,!0)}}function qu(i,e,t,n){let s=Yg(n);switch(t){case Uu:return i*e;case Mc:return i*e/s.components*s.byteLength;case bc:return i*e/s.components*s.byteLength;case Nu:return i*e*2/s.components*s.byteLength;case Sc:return i*e*2/s.components*s.byteLength;case Fu:return i*e*3/s.components*s.byteLength;case oi:return i*e*4/s.components*s.byteLength;case wc:return i*e*4/s.components*s.byteLength;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:case Cc:return Math.max(i,16)*Math.max(e,8)/4;case Tc:case Ac:return Math.max(i,8)*Math.max(e,8)/2;case Rc:case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qc:case Yc:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $c:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yg(i){switch(i){case Kn:case Iu:return{byteLength:1,components:1};case Wr:case Pu:case bn:return{byteLength:2,components:1};case vc:case yc:return{byteLength:2,components:4};case ys:case _c:case xi:return{byteLength:4,components:1};case Lu:case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Jg(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,i1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,r1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,c1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,h1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,v1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,y1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,M1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E1="gl_FragColor = linearToOutputTexel( gl_FragColor );",A1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,P1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,D1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,B1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,H1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,G1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Z1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,J1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,K1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ux=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,n_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,i_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,s_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,h_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,p_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,g_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,x_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,__=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,y_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,w_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,T_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,A_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,C_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pt={alphahash_fragment:Kg,alphahash_pars_fragment:$g,alphamap_fragment:jg,alphamap_pars_fragment:Qg,alphatest_fragment:e1,alphatest_pars_fragment:t1,aomap_fragment:n1,aomap_pars_fragment:i1,batching_pars_vertex:s1,batching_vertex:r1,begin_vertex:o1,beginnormal_vertex:a1,bsdfs:l1,iridescence_fragment:c1,bumpmap_pars_fragment:h1,clipping_planes_fragment:u1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:d1,clipping_planes_vertex:p1,color_fragment:m1,color_pars_fragment:g1,color_pars_vertex:x1,color_vertex:_1,common:v1,cube_uv_reflection_fragment:y1,defaultnormal_vertex:M1,displacementmap_pars_vertex:b1,displacementmap_vertex:S1,emissivemap_fragment:w1,emissivemap_pars_fragment:T1,colorspace_fragment:E1,colorspace_pars_fragment:A1,envmap_fragment:C1,envmap_common_pars_fragment:R1,envmap_pars_fragment:I1,envmap_pars_vertex:P1,envmap_physical_pars_fragment:H1,envmap_vertex:L1,fog_vertex:D1,fog_pars_vertex:U1,fog_fragment:F1,fog_pars_fragment:N1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:B1,lights_lambert_fragment:z1,lights_lambert_pars_fragment:k1,lights_pars_begin:V1,lights_toon_fragment:G1,lights_toon_pars_fragment:W1,lights_phong_fragment:X1,lights_phong_pars_fragment:q1,lights_physical_fragment:Y1,lights_physical_pars_fragment:Z1,lights_fragment_begin:J1,lights_fragment_maps:K1,lights_fragment_end:$1,logdepthbuf_fragment:j1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:tx,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ox,metalnessmap_pars_fragment:ax,morphinstance_vertex:lx,morphcolor_vertex:cx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:fx,normal_fragment_begin:dx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:xx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:vx,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:Mx,iridescence_pars_fragment:bx,opaque_fragment:Sx,packing:wx,premultiplied_alpha_fragment:Tx,project_vertex:Ex,dithering_fragment:Ax,dithering_pars_fragment:Cx,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Px,shadowmap_pars_vertex:Lx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Ux,skinbase_vertex:Fx,skinning_pars_vertex:Nx,skinning_vertex:Ox,skinnormal_vertex:Bx,specularmap_fragment:zx,specularmap_pars_fragment:kx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Hx,transmission_fragment:Gx,transmission_pars_fragment:Wx,uv_pars_fragment:Xx,uv_pars_vertex:qx,uv_vertex:Yx,worldpos_vertex:Zx,background_vert:Jx,background_frag:Kx,backgroundCube_vert:$x,backgroundCube_frag:jx,cube_vert:Qx,cube_frag:e_,depth_vert:t_,depth_frag:n_,distanceRGBA_vert:i_,distanceRGBA_frag:s_,equirect_vert:r_,equirect_frag:o_,linedashed_vert:a_,linedashed_frag:l_,meshbasic_vert:c_,meshbasic_frag:h_,meshlambert_vert:u_,meshlambert_frag:f_,meshmatcap_vert:d_,meshmatcap_frag:p_,meshnormal_vert:m_,meshnormal_frag:g_,meshphong_vert:x_,meshphong_frag:__,meshphysical_vert:v_,meshphysical_frag:y_,meshtoon_vert:M_,meshtoon_frag:b_,points_vert:S_,points_frag:w_,shadow_vert:T_,shadow_frag:E_,sprite_vert:A_,sprite_frag:C_},Ie={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Ri={basic:{uniforms:Sn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Sn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Le(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Sn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Sn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Sn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Le(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Sn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Sn([Ie.points,Ie.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Sn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Sn([Ie.common,Ie.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Sn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Sn([Ie.sprite,Ie.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Sn([Ie.common,Ie.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Sn([Ie.lights,Ie.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ri.physical={uniforms:Sn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Qc={r:0,b:0,g:0},js=new Xn,R_=new _t;function I_(i,e,t,n,s,r,o){let a=new Le(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,T=m(y);T===null?p(a,l):T&&T.isColor&&(p(T,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let T=m(_);T&&(T.isCubeTexture||T.mapping===Ma)?(h===void 0&&(h=new kt(new ri(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:$s(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),js.copy(_.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(R_.makeRotationFromEuler(js)),h.material.toneMapped=Et.getTransfer(T.colorSpace)!==Lt,(u!==T||d!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new kt(new fn(2,2),new Dt({name:"BackgroundMaterial",uniforms:$s(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Et.getTransfer(T.colorSpace)!==Lt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Qc,Hu(i)),n.buffers.color.setClear(Qc.r,Qc.g,Qc.b,_,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:b}}function P_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,P,N,G,Y){let W=!1,X=u(G,N,P);r!==X&&(r=X,c(r.object)),W=f(v,G,N,Y),W&&m(v,G,N,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(v,P,N,G),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,P,N){let G=N.wireframe===!0,Y=n[v.id];Y===void 0&&(Y={},n[v.id]=Y);let W=Y[P.id];W===void 0&&(W={},Y[P.id]=W);let X=W[G];return X===void 0&&(X=d(l()),W[G]=X),X}function d(v){let P=[],N=[],G=[];for(let Y=0;Y<t;Y++)P[Y]=0,N[Y]=0,G[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:G,object:v,attributes:{},index:null}}function f(v,P,N,G){let Y=r.attributes,W=P.attributes,X=0,ee=N.getAttributes();for(let U in ee)if(ee[U].location>=0){let xe=Y[U],Ne=W[U];if(Ne===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(Ne=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(Ne=v.instanceColor)),xe===void 0||xe.attribute!==Ne||Ne&&xe.data!==Ne.data)return!0;X++}return r.attributesNum!==X||r.index!==G}function m(v,P,N,G){let Y={},W=P.attributes,X=0,ee=N.getAttributes();for(let U in ee)if(ee[U].location>=0){let xe=W[U];xe===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(xe=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(xe=v.instanceColor));let Ne={};Ne.attribute=xe,xe&&xe.data&&(Ne.data=xe.data),Y[U]=Ne,X++}r.attributes=Y,r.attributesNum=X,r.index=G}function x(){let v=r.newAttributes;for(let P=0,N=v.length;P<N;P++)v[P]=0}function g(v){p(v,0)}function p(v,P){let N=r.newAttributes,G=r.enabledAttributes,Y=r.attributeDivisors;N[v]=1,G[v]===0&&(i.enableVertexAttribArray(v),G[v]=1),Y[v]!==P&&(i.vertexAttribDivisor(v,P),Y[v]=P)}function b(){let v=r.newAttributes,P=r.enabledAttributes;for(let N=0,G=P.length;N<G;N++)P[N]!==v[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function y(v,P,N,G,Y,W,X){X===!0?i.vertexAttribIPointer(v,P,N,Y,W):i.vertexAttribPointer(v,P,N,G,Y,W)}function _(v,P,N,G){x();let Y=G.attributes,W=N.getAttributes(),X=P.defaultAttributeValues;for(let ee in W){let U=W[ee];if(U.location>=0){let pe=Y[ee];if(pe===void 0&&(ee==="instanceMatrix"&&v.instanceMatrix&&(pe=v.instanceMatrix),ee==="instanceColor"&&v.instanceColor&&(pe=v.instanceColor)),pe!==void 0){let xe=pe.normalized,Ne=pe.itemSize,Qe=e.get(pe);if(Qe===void 0)continue;let ct=Qe.buffer,wt=Qe.type,nt=Qe.bytesPerElement,Q=wt===i.INT||wt===i.UNSIGNED_INT||pe.gpuType===_c;if(pe.isInterleavedBufferAttribute){let q=pe.data,he=q.stride,we=pe.offset;if(q.isInstancedInterleavedBuffer){for(let Ce=0;Ce<U.locationSize;Ce++)p(U.location+Ce,q.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ce=0;Ce<U.locationSize;Ce++)g(U.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Ce=0;Ce<U.locationSize;Ce++)y(U.location+Ce,Ne/U.locationSize,wt,xe,he*nt,(we+Ne/U.locationSize*Ce)*nt,Q)}else{if(pe.isInstancedBufferAttribute){for(let q=0;q<U.locationSize;q++)p(U.location+q,pe.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let q=0;q<U.locationSize;q++)g(U.location+q);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let q=0;q<U.locationSize;q++)y(U.location+q,Ne/U.locationSize,wt,xe,Ne*nt,Ne/U.locationSize*q*nt,Q)}}else if(X!==void 0){let xe=X[ee];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(U.location,xe);break;case 3:i.vertexAttrib3fv(U.location,xe);break;case 4:i.vertexAttrib4fv(U.location,xe);break;default:i.vertexAttrib1fv(U.location,xe)}}}}b()}function T(){R();for(let v in n){let P=n[v];for(let N in P){let G=P[N];for(let Y in G)h(G[Y].object),delete G[Y];delete P[N]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let P=n[v.id];for(let N in P){let G=P[N];for(let Y in G)h(G[Y].object),delete G[Y];delete P[N]}delete n[v.id]}function I(v){for(let P in n){let N=n[P];if(N[v.id]===void 0)continue;let G=N[v.id];for(let Y in G)h(G[Y].object),delete G[Y];delete N[v.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function L_(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function D_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==oi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let R=I===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Kn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==xi&&!R)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:E}}function U_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new si,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,y=b*4,_=p.clippingState||null;l.value=_,_=h(m,d,y,f);for(let T=0;T!==y;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function F_(i){let e=new WeakMap;function t(o,a){return a===Js?o.mapping=Ys:a===gc&&(o.mapping=Zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Js||a===gc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Zr=4,Rp=[.125,.215,.35,.446,.526,.582],tr=20,Yu=new ji,Ip=new Le,Zu=null,Ju=0,Ku=0,$u=!1,er=(1+Math.sqrt(5))/2,Yr=1/er,Pp=[new L(-er,Yr,0),new L(er,Yr,0),new L(-Yr,0,er),new L(Yr,0,er),new L(0,er,-Yr),new L(0,er,Yr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],N_=new L,nh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=N_}=r;Zu=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),$u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zu,Ju,Ku),this._renderer.xr.enabled=$u,e.scissorTest=!1,eh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ys||e.mapping===Zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zu=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),$u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:bn,format:oi,colorSpace:zs,depthBuffer:!1},s=Lp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O_(r)),this._blurMaterial=B_(r,e,t)}return s}_compileMaterial(e){let t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,Yu)}_sceneToCubeUV(e,t,n,s,r){let l=new Qt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ip),u.toneMapping=es,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Pt({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new kt(new ri,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(Ip),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;eh(s,_*T,y>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ys||e.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Up()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;eh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Yu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pp[(s-r-1)%Pp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new kt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*tr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):tr;g>tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${tr}`);let p=[],b=0;for(let I=0;I<tr;++I){let R=I/x,S=Math.exp(-R*R/2);p.push(S),I===0?b+=S:I<g&&(b+=2*S)}for(let I=0;I<p.length;I++)p[I]=p[I]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let _=this._sizeLods[s],T=3*_*(s>y-Zr?s-y+Zr:0),E=4*(this._cubeSize-_);eh(t,T,E,3*_,2*_),l.setRenderTarget(t),l.render(u,Yu)}};function O_(i){let e=[],t=[],n=[],s=i,r=i-Zr+1+Rp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Zr?l=Rp[o-i+Zr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*f),y=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let E=0;E<f;E++){let I=E%3*2/3-1,R=E>2?0:-1,S=[I,R,0,I+2/3,R,0,I+2/3,R+1,0,I,R,0,I+2/3,R+1,0,I,R+1,0];b.set(S,x*m*E),y.set(d,g*m*E);let v=[E,E,E,E,E,E];_.set(v,p*m*E)}let T=new xt;T.setAttribute("position",new en(b,x)),T.setAttribute("uv",new en(y,g)),T.setAttribute("faceIndex",new en(_,p)),e.push(T),s>Zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lp(i,e,t){let n=new nn(i,e,t);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function eh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function B_(i,e,t){let n=new Float32Array(tr),s=new L(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Dp(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Up(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function lf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function z_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Js||l===gc,h=l===Ys||l===Zs;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new nh(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new nh(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function k_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function V_(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let y=0,_=b.length;y<_;y+=3){let T=b[y+0],E=b[y+1],I=b[y+2];d.push(T,E,E,I,I,T)}}else if(m!==void 0){let b=m.array;x=m.version;for(let y=0,_=b.length/3-1;y<_;y+=3){let T=y+0,E=y+1,I=y+2;d.push(T,E,E,I,I,T)}}else return;let g=new(Vu(d)?Wo:Go)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function H_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*x[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function G_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function W_(i,e,t){let n=new WeakMap,s=new Rt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*T*4*u),I=new Ho(E,_,T,u);I.type=xi,I.needsUpdate=!0;let R=y*4;for(let v=0;v<u;v++){let P=g[v],N=p[v],G=b[v],Y=_*T*4*v;for(let W=0;W<P.count;W++){let X=W*R;f===!0&&(s.fromBufferAttribute(P,W),E[Y+X+0]=s.x,E[Y+X+1]=s.y,E[Y+X+2]=s.z,E[Y+X+3]=0),m===!0&&(s.fromBufferAttribute(N,W),E[Y+X+4]=s.x,E[Y+X+5]=s.y,E[Y+X+6]=s.z,E[Y+X+7]=0),x===!0&&(s.fromBufferAttribute(G,W),E[Y+X+8]=s.x,E[Y+X+9]=s.y,E[Y+X+10]=s.z,E[Y+X+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new ae(_,T)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function X_(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Qp=new Mn,Fp=new $o(1,1),em=new Ho,tm=new Ol,nm=new qo,Np=[],Op=[],Bp=new Float32Array(16),zp=new Float32Array(9),kp=new Float32Array(4);function Kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Np[s];if(r===void 0&&(r=new Float32Array(s),Np[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ih(i,e){let t=Op[e];t===void 0&&(t=new Int32Array(e),Op[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function q_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function Z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function K_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;kp.set(n),i.uniformMatrix2fv(this.addr,!1,kp),an(t,n)}}function $_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;zp.set(n),i.uniformMatrix3fv(this.addr,!1,zp),an(t,n)}}function j_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Bp.set(n),i.uniformMatrix4fv(this.addr,!1,Bp),an(t,n)}}function Q_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function iv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fp.compareFunction=Ou,r=Fp):r=Qp,t.setTexture2D(e||r,s)}function lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||tm,s)}function cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||nm,s)}function hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||em,s)}function uv(i){switch(i){case 5126:return q_;case 35664:return Y_;case 35665:return Z_;case 35666:return J_;case 35674:return K_;case 35675:return $_;case 35676:return j_;case 5124:case 35670:return Q_;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}function fv(i,e){i.uniform1fv(this.addr,e)}function dv(i,e){let t=Kr(e,this.size,2);i.uniform2fv(this.addr,t)}function pv(i,e){let t=Kr(e,this.size,3);i.uniform3fv(this.addr,t)}function mv(i,e){let t=Kr(e,this.size,4);i.uniform4fv(this.addr,t)}function gv(i,e){let t=Kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xv(i,e){let t=Kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _v(i,e){let t=Kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vv(i,e){i.uniform1iv(this.addr,e)}function yv(i,e){i.uniform2iv(this.addr,e)}function Mv(i,e){i.uniform3iv(this.addr,e)}function bv(i,e){i.uniform4iv(this.addr,e)}function Sv(i,e){i.uniform1uiv(this.addr,e)}function wv(i,e){i.uniform2uiv(this.addr,e)}function Tv(i,e){i.uniform3uiv(this.addr,e)}function Ev(i,e){i.uniform4uiv(this.addr,e)}function Av(i,e,t){let n=this.cache,s=e.length,r=ih(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Qp,r[o])}function Cv(i,e,t){let n=this.cache,s=e.length,r=ih(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||tm,r[o])}function Rv(i,e,t){let n=this.cache,s=e.length,r=ih(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||nm,r[o])}function Iv(i,e,t){let n=this.cache,s=e.length,r=ih(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||em,r[o])}function Pv(i){switch(i){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return _v;case 5124:case 35670:return vv;case 35667:case 35671:return yv;case 35668:case 35672:return Mv;case 35669:case 35673:return bv;case 5125:return Sv;case 36294:return wv;case 36295:return Tv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Iv}}var Qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=uv(t.type)}},ef=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pv(t.type)}},tf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ju=/(\w+)(\])?(\[|\.)?/g;function Vp(i,e){i.seq.push(e),i.map[e.id]=e}function Lv(i,e,t){let n=i.name,s=n.length;for(ju.lastIndex=0;;){let r=ju.exec(n),o=ju.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Vp(t,c===void 0?new Qu(a,i,e):new ef(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new tf(a),Vp(t,u)),t=u}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Lv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Hp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dv=37297,Uv=0;function Fv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Gp=new at;function Nv(i){Et._getMatrix(Gp,Et.workingColorSpace,i);let e=`mat3( ${Gp.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case ko:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Fv(i.getShaderSource(e),a)}else return r}function Ov(i,e){let t=Nv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Bv(i,e){let t;switch(e){case ip:t="Linear";break;case sp:t="Reinhard";break;case rp:t="Cineon";break;case op:t="ACESFilmic";break;case lp:t="AgX";break;case cp:t="Neutral";break;case ap:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var th=new L;function zv(){Et.getLuminanceCoefficients(th);let i=th.x.toFixed(4),e=th.y.toFixed(4),t=th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function Vv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ca(i){return i!==""}function Xp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nf(i){return i.replace(Gv,Xv)}var Wv=new Map;function Xv(i,e){let t=pt[e];if(t===void 0){let n=Wv.get(e);if(n!==void 0)t=pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nf(t)}var qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yp(i){return i.replace(qv,Yv)}function Yv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Zv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Eu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Jv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case Zs:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Kv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zs:e="ENVMAP_MODE_REFRACTION";break}return e}function $v(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ya:e="ENVMAP_BLENDING_MULTIPLY";break;case tp:e="ENVMAP_BLENDING_MIX";break;case np:e="ENVMAP_BLENDING_ADD";break}return e}function jv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Qv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Zv(t),c=Jv(t),h=Kv(t),u=$v(t),d=jv(t),f=kv(t),m=Vv(r),x=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ca).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ca).join(`
`),p.length>0&&(p+=`
`)):(g=[Zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),p=[Zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?pt.tonemapping_pars_fragment:"",t.toneMapping!==es?Bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Ov("linearToOutputTexel",t.outputColorSpace),zv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),o=nf(o),o=Xp(o,t),o=qp(o,t),a=nf(a),a=Xp(a,t),a=qp(a,t),o=Yp(o),a=Yp(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=b+g+o,_=b+p+a,T=Hp(s,s.VERTEX_SHADER,y),E=Hp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(T)||"",Y=s.getShaderInfoLog(E)||"",W=N.trim(),X=G.trim(),ee=Y.trim(),U=!0,pe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,E);else{let xe=Wp(s,T,"vertex"),Ne=Wp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+xe+`
`+Ne)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||ee==="")&&(pe=!1);pe&&(P.diagnostics={runnable:U,programLog:W,vertexShader:{log:X,prefix:g},fragmentShader:{log:ee,prefix:p}})}s.deleteShader(T),s.deleteShader(E),R=new Jr(s,x),S=Hv(s,x)}let R;this.getUniforms=function(){return R===void 0&&I(this),R};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Dv)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Uv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var ey=0,sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rf(e),t.set(e,n)),n}},rf=class{constructor(e){this.id=ey++,this.code=e,this.usedTimes=0}};function ty(i,e,t,n,s,r,o){let a=new Fr,l=new sf,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,v,P,N,G){let Y=N.fog,W=G.geometry,X=S.isMeshStandardMaterial?N.environment:null,ee=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),U=ee&&ee.mapping===Ma?ee.image.height:null,pe=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let xe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ne=xe!==void 0?xe.length:0,Qe=0;W.morphAttributes.position!==void 0&&(Qe=1),W.morphAttributes.normal!==void 0&&(Qe=2),W.morphAttributes.color!==void 0&&(Qe=3);let ct,wt,nt,Q;if(pe){let bt=Ri[pe];ct=bt.vertexShader,wt=bt.fragmentShader}else ct=S.vertexShader,wt=S.fragmentShader,l.update(S),nt=l.getVertexShaderID(S),Q=l.getFragmentShaderID(S);let q=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),we=G.isInstancedMesh===!0,Ce=G.isBatchedMesh===!0,Ke=!!S.map,Tt=!!S.matcap,D=!!ee,le=!!S.aoMap,J=!!S.lightMap,ie=!!S.bumpMap,ne=!!S.normalMap,be=!!S.displacementMap,fe=!!S.emissiveMap,Se=!!S.metalnessMap,st=!!S.roughnessMap,et=S.anisotropy>0,A=S.clearcoat>0,M=S.dispersion>0,k=S.iridescence>0,$=S.sheen>0,ce=S.transmission>0,j=et&&!!S.anisotropyMap,ke=A&&!!S.clearcoatMap,ye=A&&!!S.clearcoatNormalMap,Be=A&&!!S.clearcoatRoughnessMap,Ve=k&&!!S.iridescenceMap,me=k&&!!S.iridescenceThicknessMap,Re=$&&!!S.sheenColorMap,$e=$&&!!S.sheenRoughnessMap,Ge=!!S.specularMap,Ae=!!S.specularColorMap,ot=!!S.specularIntensityMap,F=ce&&!!S.transmissionMap,_e=ce&&!!S.thicknessMap,Te=!!S.gradientMap,Ee=!!S.alphaMap,ue=S.alphaTest>0,se=!!S.alphaHash,Oe=!!S.extensions,rt=es;S.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Ft={shaderID:pe,shaderType:S.type,shaderName:S.name,vertexShader:ct,fragmentShader:wt,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&G._colorsTexture!==null,instancing:we,instancingColor:we&&G.instanceColor!==null,instancingMorph:we&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:zs,alphaToCoverage:!!S.alphaToCoverage,map:Ke,matcap:Tt,envMap:D,envMapMode:D&&ee.mapping,envMapCubeUVHeight:U,aoMap:le,lightMap:J,bumpMap:ie,normalMap:ne,displacementMap:d&&be,emissiveMap:fe,normalMapObjectSpace:ne&&S.normalMapType===dp,normalMapTangentSpace:ne&&S.normalMapType===Aa,metalnessMap:Se,roughnessMap:st,anisotropy:et,anisotropyMap:j,clearcoat:A,clearcoatMap:ke,clearcoatNormalMap:ye,clearcoatRoughnessMap:Be,dispersion:M,iridescence:k,iridescenceMap:Ve,iridescenceThicknessMap:me,sheen:$,sheenColorMap:Re,sheenRoughnessMap:$e,specularMap:Ge,specularColorMap:Ae,specularIntensityMap:ot,transmission:ce,transmissionMap:F,thicknessMap:_e,gradientMap:Te,opaque:S.transparent===!1&&S.blending===Os&&S.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ue,alphaHash:se,combine:S.combine,mapUv:Ke&&x(S.map.channel),aoMapUv:le&&x(S.aoMap.channel),lightMapUv:J&&x(S.lightMap.channel),bumpMapUv:ie&&x(S.bumpMap.channel),normalMapUv:ne&&x(S.normalMap.channel),displacementMapUv:be&&x(S.displacementMap.channel),emissiveMapUv:fe&&x(S.emissiveMap.channel),metalnessMapUv:Se&&x(S.metalnessMap.channel),roughnessMapUv:st&&x(S.roughnessMap.channel),anisotropyMapUv:j&&x(S.anisotropyMap.channel),clearcoatMapUv:ke&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ye&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:$e&&x(S.sheenRoughnessMap.channel),specularMapUv:Ge&&x(S.specularMap.channel),specularColorMapUv:Ae&&x(S.specularColorMap.channel),specularIntensityMapUv:ot&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:_e&&x(S.thicknessMap.channel),alphaMapUv:Ee&&x(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ne||et),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!W.attributes.uv&&(Ke||Ee),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:G.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Qe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ke&&S.map.isVideoTexture===!0&&Et.getTransfer(S.map.colorSpace)===Lt,decodeVideoTextureEmissive:fe&&S.emissiveMap.isVideoTexture===!0&&Et.getTransfer(S.emissiveMap.colorSpace)===Lt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Vt,flipSided:S.side===dn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Oe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&S.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)v.push(P),v.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(b(v,S),y(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function b(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function y(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let v=m[S.type],P;if(v){let N=Ri[v];P=ts.clone(N.uniforms)}else P=S.uniforms;return P}function T(S,v){let P;for(let N=0,G=h.length;N<G;N++){let Y=h[N];if(Y.cacheKey===v){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new Qv(i,v,S,r),h.push(P)),P}function E(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function I(S){l.remove(S)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:E,releaseShaderCache:I,programs:h,dispose:R}}function ny(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function iy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Jp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||iy),n.length>1&&n.sort(d||Jp),s.length>1&&s.sort(d||Jp)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function sy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Kp,i.set(n,[o])):s>=r.length?(o=new Kp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ry(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Le};break;case"SpotLight":t={position:new L,direction:new L,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function oy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ay=0;function ly(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cy(i){let e=new ry,t=oy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new _t,o=new _t;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,b=0,y=0,_=0,T=0,E=0,I=0;c.sort(ly);for(let S=0,v=c.length;S<v;S++){let P=c[S],N=P.color,G=P.intensity,Y=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*G,u+=N.g*G,d+=N.b*G;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],G);I++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ee=P.shadow,U=t.get(P);U.shadowIntensity=ee.intensity,U.shadowBias=ee.bias,U.shadowNormalBias=ee.normalBias,U.shadowRadius=ee.radius,U.shadowMapSize=ee.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=P.shadow.matrix,b++}n.directional[f]=X,f++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(N).multiplyScalar(G),X.distance=Y,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[x]=X;let ee=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,ee.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[x]=ee.matrix,P.castShadow){let U=t.get(P);U.shadowIntensity=ee.intensity,U.shadowBias=ee.bias,U.shadowNormalBias=ee.normalBias,U.shadowRadius=ee.radius,U.shadowMapSize=ee.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=W,_++}x++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(N).multiplyScalar(G),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=X,g++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ee=P.shadow,U=t.get(P);U.shadowIntensity=ee.intensity,U.shadowBias=ee.bias,U.shadowNormalBias=ee.normalBias,U.shadowRadius=ee.radius,U.shadowMapSize=ee.mapSize,U.shadowCameraNear=ee.camera.near,U.shadowCameraFar=ee.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=P.shadow.matrix,y++}n.point[m]=X,m++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(G),X.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[p]=X,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,R.directionalLength=f,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=I,n.version=ay++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function $p(i){let e=new cy(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new $p(i),e.set(s,[a])):r>=o.length?(a=new $p(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function dy(i,e,t){let n=new Br,s=new ae,r=new ae,o=new Rt,a=new Jl({depthPacking:fp}),l=new Kl,c={},h=t.maxTextureSize,u={[Xi]:dn,[dn]:Xi,[Vt]:Vt},d=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:uy,fragmentShader:fy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new xt;m.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new kt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eu;let p=this.type;this.render=function(E,I,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(gi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=p!==Ci&&this.type===Ci,Y=p===Ci&&this.type!==Ci;for(let W=0,X=E.length;W<X;W++){let ee=E[W],U=ee.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let pe=U.getFrameExtents();if(s.multiply(pe),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pe.x),s.x=r.x*pe.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pe.y),s.y=r.y*pe.y,U.mapSize.y=r.y)),U.map===null||G===!0||Y===!0){let Ne=this.type!==Ci?{minFilter:Pn,magFilter:Pn}:{};U.map!==null&&U.map.dispose(),U.map=new nn(s.x,s.y,Ne),U.map.texture.name=ee.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let xe=U.getViewportCount();for(let Ne=0;Ne<xe;Ne++){let Qe=U.getViewport(Ne);o.set(r.x*Qe.x,r.y*Qe.y,r.x*Qe.z,r.y*Qe.w),N.viewport(o),U.updateMatrices(ee,Ne),n=U.getFrustum(),_(I,R,U.camera,ee,this.type)}U.isPointLightShadow!==!0&&this.type===Ci&&b(U,R),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,v,P)};function b(E,I){let R=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new nn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,R,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,R,f,x,null)}function y(E,I,R,S){let v=null,P=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)v=P;else if(v=R.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let N=v.uuid,G=I.uuid,Y=c[N];Y===void 0&&(Y={},c[N]=Y);let W=Y[G];W===void 0&&(W=v.clone(),Y[G]=W,I.addEventListener("dispose",T)),v=W}if(v.visible=I.visible,v.wireframe=I.wireframe,S===Ci?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:u[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let N=i.properties.get(v);N.light=R}return v}function _(E,I,R,S,v){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Ci)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let G=e.update(E),Y=E.material;if(Array.isArray(Y)){let W=G.groups;for(let X=0,ee=W.length;X<ee;X++){let U=W[X],pe=Y[U.materialIndex];if(pe&&pe.visible){let xe=y(E,pe,S,v);E.onBeforeShadow(i,E,I,R,G,xe,U),i.renderBufferDirect(R,null,G,xe,E,U),E.onAfterShadow(i,E,I,R,G,xe,U)}}}else if(Y.visible){let W=y(E,Y,S,v);E.onBeforeShadow(i,E,I,R,G,W,null),i.renderBufferDirect(R,null,G,W,E,null),E.onAfterShadow(i,E,I,R,G,W,null)}}let N=E.children;for(let G=0,Y=N.length;G<Y;G++)_(N[G],I,R,S,v)}function T(E){E.target.removeEventListener("dispose",T);for(let R in c){let S=c[R],v=E.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var py={[cc]:hc,[uc]:pc,[fc]:mc,[Bs]:dc,[hc]:cc,[pc]:uc,[mc]:fc,[dc]:Bs};function my(i,e){function t(){let F=!1,_e=new Rt,Te=null,Ee=new Rt(0,0,0,0);return{setMask:function(ue){Te!==ue&&!F&&(i.colorMask(ue,ue,ue,ue),Te=ue)},setLocked:function(ue){F=ue},setClear:function(ue,se,Oe,rt,Ft){Ft===!0&&(ue*=rt,se*=rt,Oe*=rt),_e.set(ue,se,Oe,rt),Ee.equals(_e)===!1&&(i.clearColor(ue,se,Oe,rt),Ee.copy(_e))},reset:function(){F=!1,Te=null,Ee.set(-1,0,0,0)}}}function n(){let F=!1,_e=!1,Te=null,Ee=null,ue=null;return{setReversed:function(se){if(_e!==se){let Oe=e.get("EXT_clip_control");se?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),_e=se;let rt=ue;ue=null,this.setClear(rt)}},getReversed:function(){return _e},setTest:function(se){se?q(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(se){Te!==se&&!F&&(i.depthMask(se),Te=se)},setFunc:function(se){if(_e&&(se=py[se]),Ee!==se){switch(se){case cc:i.depthFunc(i.NEVER);break;case hc:i.depthFunc(i.ALWAYS);break;case uc:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case fc:i.depthFunc(i.EQUAL);break;case dc:i.depthFunc(i.GEQUAL);break;case pc:i.depthFunc(i.GREATER);break;case mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=se}},setLocked:function(se){F=se},setClear:function(se){ue!==se&&(_e&&(se=1-se),i.clearDepth(se),ue=se)},reset:function(){F=!1,Te=null,Ee=null,ue=null,_e=!1}}}function s(){let F=!1,_e=null,Te=null,Ee=null,ue=null,se=null,Oe=null,rt=null,Ft=null;return{setTest:function(bt){F||(bt?q(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(bt){_e!==bt&&!F&&(i.stencilMask(bt),_e=bt)},setFunc:function(bt,Nn,On){(Te!==bt||Ee!==Nn||ue!==On)&&(i.stencilFunc(bt,Nn,On),Te=bt,Ee=Nn,ue=On)},setOp:function(bt,Nn,On){(se!==bt||Oe!==Nn||rt!==On)&&(i.stencilOp(bt,Nn,On),se=bt,Oe=Nn,rt=On)},setLocked:function(bt){F=bt},setClear:function(bt){Ft!==bt&&(i.clearStencil(bt),Ft=bt)},reset:function(){F=!1,_e=null,Te=null,Ee=null,ue=null,se=null,Oe=null,rt=null,Ft=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,y=null,_=null,T=null,E=null,I=new Le(0,0,0),R=0,S=!1,v=null,P=null,N=null,G=null,Y=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ee=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(U)[1]),X=ee>=1):U.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),X=ee>=2);let pe=null,xe={},Ne=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),ct=new Rt().fromArray(Ne),wt=new Rt().fromArray(Qe);function nt(F,_e,Te,Ee){let ue=new Uint8Array(4),se=i.createTexture();i.bindTexture(F,se),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<Te;Oe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(_e+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return se}let Q={};Q[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Bs),ie(!1),ne(Tu),q(i.CULL_FACE),le(gi);function q(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function he(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function we(F,_e){return u[F]!==_e?(i.bindFramebuffer(F,_e),u[F]=_e,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function Ce(F,_e){let Te=f,Ee=!1;if(F){Te=d.get(_e),Te===void 0&&(Te=[],d.set(_e,Te));let ue=F.textures;if(Te.length!==ue.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Oe=ue.length;se<Oe;se++)Te[se]=i.COLOR_ATTACHMENT0+se;Te.length=ue.length,Ee=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(Te)}function Ke(F){return m!==F?(i.useProgram(F),m=F,!0):!1}let Tt={[ms]:i.FUNC_ADD,[Bd]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};Tt[kd]=i.MIN,Tt[Vd]=i.MAX;let D={[Hd]:i.ZERO,[Gd]:i.ONE,[Wd]:i.SRC_COLOR,[Pl]:i.SRC_ALPHA,[Kd]:i.SRC_ALPHA_SATURATE,[Zd]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Xd]:i.ONE_MINUS_SRC_COLOR,[Ll]:i.ONE_MINUS_SRC_ALPHA,[Jd]:i.ONE_MINUS_DST_COLOR,[Yd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[ep]:i.ONE_MINUS_CONSTANT_ALPHA};function le(F,_e,Te,Ee,ue,se,Oe,rt,Ft,bt){if(F===gi){x===!0&&(he(i.BLEND),x=!1);return}if(x===!1&&(q(i.BLEND),x=!0),F!==Od){if(F!==g||bt!==S){if((p!==ms||_!==ms)&&(i.blendEquation(i.FUNC_ADD),p=ms,_=ms),bt)switch(F){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.ONE,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Au:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,y=null,T=null,E=null,I.set(0,0,0),R=0,g=F,S=bt}return}ue=ue||_e,se=se||Te,Oe=Oe||Ee,(_e!==p||ue!==_)&&(i.blendEquationSeparate(Tt[_e],Tt[ue]),p=_e,_=ue),(Te!==b||Ee!==y||se!==T||Oe!==E)&&(i.blendFuncSeparate(D[Te],D[Ee],D[se],D[Oe]),b=Te,y=Ee,T=se,E=Oe),(rt.equals(I)===!1||Ft!==R)&&(i.blendColor(rt.r,rt.g,rt.b,Ft),I.copy(rt),R=Ft),g=F,S=!1}function J(F,_e){F.side===Vt?he(i.CULL_FACE):q(i.CULL_FACE);let Te=F.side===dn;_e&&(Te=!Te),ie(Te),F.blending===Os&&F.transparent===!1?le(gi):le(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ee=F.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),fe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(F){v!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),v=F)}function ne(F){F!==Fd?(q(i.CULL_FACE),F!==P&&(F===Tu?i.cullFace(i.BACK):F===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),P=F}function be(F){F!==N&&(X&&i.lineWidth(F),N=F)}function fe(F,_e,Te){F?(q(i.POLYGON_OFFSET_FILL),(G!==_e||Y!==Te)&&(i.polygonOffset(_e,Te),G=_e,Y=Te)):he(i.POLYGON_OFFSET_FILL)}function Se(F){F?q(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function st(F){F===void 0&&(F=i.TEXTURE0+W-1),pe!==F&&(i.activeTexture(F),pe=F)}function et(F,_e,Te){Te===void 0&&(pe===null?Te=i.TEXTURE0+W-1:Te=pe);let Ee=xe[Te];Ee===void 0&&(Ee={type:void 0,texture:void 0},xe[Te]=Ee),(Ee.type!==F||Ee.texture!==_e)&&(pe!==Te&&(i.activeTexture(Te),pe=Te),i.bindTexture(F,_e||Q[F]),Ee.type=F,Ee.texture=_e)}function A(){let F=xe[pe];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Be(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ve(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function me(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(F){ct.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ct.copy(F))}function $e(F){wt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),wt.copy(F))}function Ge(F,_e){let Te=c.get(_e);Te===void 0&&(Te=new WeakMap,c.set(_e,Te));let Ee=Te.get(F);Ee===void 0&&(Ee=i.getUniformBlockIndex(_e,F.name),Te.set(F,Ee))}function Ae(F,_e){let Ee=c.get(_e).get(F);l.get(_e)!==Ee&&(i.uniformBlockBinding(_e,Ee,F.__bindingPointIndex),l.set(_e,Ee))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pe=null,xe={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,y=null,_=null,T=null,E=null,I=new Le(0,0,0),R=0,S=!1,v=null,P=null,N=null,G=null,Y=null,ct.set(0,0,i.canvas.width,i.canvas.height),wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:he,bindFramebuffer:we,drawBuffers:Ce,useProgram:Ke,setBlending:le,setMaterial:J,setFlipSided:ie,setCullFace:ne,setLineWidth:be,setPolygonOffset:fe,setScissorTest:Se,activeTexture:st,bindTexture:et,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:k,texImage2D:Ve,texImage3D:me,updateUBOMapping:Ge,uniformBlockBinding:Ae,texStorage2D:ye,texStorage3D:Be,texSubImage2D:$,texSubImage3D:ce,compressedTexSubImage2D:j,compressedTexSubImage3D:ke,scissor:Re,viewport:$e,reset:ot}}function gy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return f?new OffscreenCanvas(A,M):Lr("canvas")}function x(A,M,k){let $=1,ce=et(A);if((ce.width>k||ce.height>k)&&($=k/Math.max(ce.width,ce.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let j=Math.floor($*ce.width),ke=Math.floor($*ce.height);u===void 0&&(u=m(j,ke));let ye=M?m(j,ke):u;return ye.width=j,ye.height=ke,ye.getContext("2d").drawImage(A,0,0,j,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+j+"x"+ke+")."),ye}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,M,k,$,ce=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=M;if(M===i.RED&&(k===i.FLOAT&&(j=i.R32F),k===i.HALF_FLOAT&&(j=i.R16F),k===i.UNSIGNED_BYTE&&(j=i.R8)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.R8UI),k===i.UNSIGNED_SHORT&&(j=i.R16UI),k===i.UNSIGNED_INT&&(j=i.R32UI),k===i.BYTE&&(j=i.R8I),k===i.SHORT&&(j=i.R16I),k===i.INT&&(j=i.R32I)),M===i.RG&&(k===i.FLOAT&&(j=i.RG32F),k===i.HALF_FLOAT&&(j=i.RG16F),k===i.UNSIGNED_BYTE&&(j=i.RG8)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RG8UI),k===i.UNSIGNED_SHORT&&(j=i.RG16UI),k===i.UNSIGNED_INT&&(j=i.RG32UI),k===i.BYTE&&(j=i.RG8I),k===i.SHORT&&(j=i.RG16I),k===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGB8UI),k===i.UNSIGNED_SHORT&&(j=i.RGB16UI),k===i.UNSIGNED_INT&&(j=i.RGB32UI),k===i.BYTE&&(j=i.RGB8I),k===i.SHORT&&(j=i.RGB16I),k===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),k===i.UNSIGNED_INT&&(j=i.RGBA32UI),k===i.BYTE&&(j=i.RGBA8I),k===i.SHORT&&(j=i.RGBA16I),k===i.INT&&(j=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),M===i.RGBA){let ke=ce?ko:Et.getTransfer($);k===i.FLOAT&&(j=i.RGBA32F),k===i.HALF_FLOAT&&(j=i.RGBA16F),k===i.UNSIGNED_BYTE&&(j=ke===Lt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(A,M){let k;return A?M===null||M===ys||M===Xr?k=i.DEPTH24_STENCIL8:M===xi?k=i.DEPTH32F_STENCIL8:M===Wr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ys||M===Xr?k=i.DEPTH_COMPONENT24:M===xi?k=i.DEPTH_COMPONENT32F:M===Wr&&(k=i.DEPTH_COMPONENT16),k}function T(A,M){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Pn&&A.minFilter!==Wn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function E(A){let M=A.target;M.removeEventListener("dispose",E),R(M),M.isVideoTexture&&h.delete(M)}function I(A){let M=A.target;M.removeEventListener("dispose",I),v(M)}function R(A){let M=n.get(A);if(M.__webglInit===void 0)return;let k=A.source,$=d.get(k);if($){let ce=$[M.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&S(A),Object.keys($).length===0&&d.delete(k)}n.remove(A)}function S(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let k=A.source,$=d.get(k);delete $[M.__cacheKey],o.memory.textures--}function v(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let ce=0;ce<M.__webglFramebuffer[$].length;ce++)i.deleteFramebuffer(M.__webglFramebuffer[$][ce]);else i.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)i.deleteFramebuffer(M.__webglFramebuffer[$]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=A.textures;for(let $=0,ce=k.length;$<ce;$++){let j=n.get(k[$]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(k[$])}n.remove(A)}let P=0;function N(){P=0}function G(){let A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function Y(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function W(A,M){let k=n.get(A);if(A.isVideoTexture&&Se(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function X(A,M){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Q(k,A,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function ee(A,M){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Q(k,A,M);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function U(A,M){let k=n.get(A);if(A.version>0&&k.__version!==A.version){q(k,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let pe={[Ei]:i.REPEAT,[ps]:i.CLAMP_TO_EDGE,[Dl]:i.MIRRORED_REPEAT},xe={[Pn]:i.NEAREST,[hp]:i.NEAREST_MIPMAP_NEAREST,[ba]:i.NEAREST_MIPMAP_LINEAR,[Wn]:i.LINEAR,[xc]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},Ne={[pp]:i.NEVER,[yp]:i.ALWAYS,[mp]:i.LESS,[Ou]:i.LEQUAL,[gp]:i.EQUAL,[vp]:i.GEQUAL,[xp]:i.GREATER,[_p]:i.NOTEQUAL};function Qe(A,M){if(M.type===xi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Wn||M.magFilter===xc||M.magFilter===ba||M.magFilter===vs||M.minFilter===Wn||M.minFilter===xc||M.minFilter===ba||M.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,pe[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,pe[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,pe[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,xe[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,xe[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ne[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Pn||M.minFilter!==ba&&M.minFilter!==vs||M.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ct(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",E));let $=M.source,ce=d.get($);ce===void 0&&(ce={},d.set($,ce));let j=Y(M);if(j!==A.__cacheKey){ce[j]===void 0&&(ce[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ce[j].usedTimes++;let ke=ce[A.__cacheKey];ke!==void 0&&(ce[A.__cacheKey].usedTimes--,ke.usedTimes===0&&S(M)),A.__cacheKey=j,A.__webglTexture=ce[j].texture}return k}function wt(A,M,k){return Math.floor(Math.floor(A/k)/M)}function nt(A,M,k,$){let j=A.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,$,M.data);else{j.sort((me,Re)=>me.start-Re.start);let ke=0;for(let me=1;me<j.length;me++){let Re=j[ke],$e=j[me],Ge=Re.start+Re.count,Ae=wt($e.start,M.width,4),ot=wt(Re.start,M.width,4);$e.start<=Ge+1&&Ae===ot&&wt($e.start+$e.count-1,M.width,4)===Ae?Re.count=Math.max(Re.count,$e.start+$e.count-Re.start):(++ke,j[ke]=$e)}j.length=ke+1;let ye=i.getParameter(i.UNPACK_ROW_LENGTH),Be=i.getParameter(i.UNPACK_SKIP_PIXELS),Ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let me=0,Re=j.length;me<Re;me++){let $e=j[me],Ge=Math.floor($e.start/4),Ae=Math.ceil($e.count/4),ot=Ge%M.width,F=Math.floor(Ge/M.width),_e=Ae,Te=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,ot,F,_e,Te,k,$,M.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ye),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ve)}}function Q(A,M,k){let $=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=i.TEXTURE_3D);let ce=ct(A,M),j=M.source;t.bindTexture($,A.__webglTexture,i.TEXTURE0+k);let ke=n.get(j);if(j.version!==ke.__version||ce===!0){t.activeTexture(i.TEXTURE0+k);let ye=Et.getPrimaries(Et.workingColorSpace),Be=M.colorSpace===$n?null:Et.getPrimaries(M.colorSpace),Ve=M.colorSpace===$n||ye===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let me=x(M.image,!1,s.maxTextureSize);me=st(M,me);let Re=r.convert(M.format,M.colorSpace),$e=r.convert(M.type),Ge=y(M.internalFormat,Re,$e,M.colorSpace,M.isVideoTexture);Qe($,M);let Ae,ot=M.mipmaps,F=M.isVideoTexture!==!0,_e=ke.__version===void 0||ce===!0,Te=j.dataReady,Ee=T(M,me);if(M.isDepthTexture)Ge=_(M.format===qr,M.type),_e&&(F?t.texStorage2D(i.TEXTURE_2D,1,Ge,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Ge,me.width,me.height,0,Re,$e,null));else if(M.isDataTexture)if(ot.length>0){F&&_e&&t.texStorage2D(i.TEXTURE_2D,Ee,Ge,ot[0].width,ot[0].height);for(let ue=0,se=ot.length;ue<se;ue++)Ae=ot[ue],F?Te&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,Re,$e,Ae.data):t.texImage2D(i.TEXTURE_2D,ue,Ge,Ae.width,Ae.height,0,Re,$e,Ae.data);M.generateMipmaps=!1}else F?(_e&&t.texStorage2D(i.TEXTURE_2D,Ee,Ge,me.width,me.height),Te&&nt(M,me,Re,$e)):t.texImage2D(i.TEXTURE_2D,0,Ge,me.width,me.height,0,Re,$e,me.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Ge,ot[0].width,ot[0].height,me.depth);for(let ue=0,se=ot.length;ue<se;ue++)if(Ae=ot[ue],M.format!==oi)if(Re!==null)if(F){if(Te)if(M.layerUpdates.size>0){let Oe=qu(Ae.width,Ae.height,M.format,M.type);for(let rt of M.layerUpdates){let Ft=Ae.data.subarray(rt*Oe/Ae.data.BYTES_PER_ELEMENT,(rt+1)*Oe/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,rt,Ae.width,Ae.height,1,Re,Ft)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ae.width,Ae.height,me.depth,Re,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,Ge,Ae.width,Ae.height,me.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ae.width,Ae.height,me.depth,Re,$e,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,Ge,Ae.width,Ae.height,me.depth,0,Re,$e,Ae.data)}else{F&&_e&&t.texStorage2D(i.TEXTURE_2D,Ee,Ge,ot[0].width,ot[0].height);for(let ue=0,se=ot.length;ue<se;ue++)Ae=ot[ue],M.format!==oi?Re!==null?F?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,Re,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,Ge,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Te&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,Re,$e,Ae.data):t.texImage2D(i.TEXTURE_2D,ue,Ge,Ae.width,Ae.height,0,Re,$e,Ae.data)}else if(M.isDataArrayTexture)if(F){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Ge,me.width,me.height,me.depth),Te)if(M.layerUpdates.size>0){let ue=qu(me.width,me.height,M.format,M.type);for(let se of M.layerUpdates){let Oe=me.data.subarray(se*ue/me.data.BYTES_PER_ELEMENT,(se+1)*ue/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,me.width,me.height,1,Re,$e,Oe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Re,$e,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ge,me.width,me.height,me.depth,0,Re,$e,me.data);else if(M.isData3DTexture)F?(_e&&t.texStorage3D(i.TEXTURE_3D,Ee,Ge,me.width,me.height,me.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Re,$e,me.data)):t.texImage3D(i.TEXTURE_3D,0,Ge,me.width,me.height,me.depth,0,Re,$e,me.data);else if(M.isFramebufferTexture){if(_e)if(F)t.texStorage2D(i.TEXTURE_2D,Ee,Ge,me.width,me.height);else{let ue=me.width,se=me.height;for(let Oe=0;Oe<Ee;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,Ge,ue,se,0,Re,$e,null),ue>>=1,se>>=1}}else if(ot.length>0){if(F&&_e){let ue=et(ot[0]);t.texStorage2D(i.TEXTURE_2D,Ee,Ge,ue.width,ue.height)}for(let ue=0,se=ot.length;ue<se;ue++)Ae=ot[ue],F?Te&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Re,$e,Ae):t.texImage2D(i.TEXTURE_2D,ue,Ge,Re,$e,Ae);M.generateMipmaps=!1}else if(F){if(_e){let ue=et(me);t.texStorage2D(i.TEXTURE_2D,Ee,Ge,ue.width,ue.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,$e,me)}else t.texImage2D(i.TEXTURE_2D,0,Ge,Re,$e,me);g(M)&&p($),ke.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function q(A,M,k){if(M.image.length!==6)return;let $=ct(A,M),ce=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let j=n.get(ce);if(ce.version!==j.__version||$===!0){t.activeTexture(i.TEXTURE0+k);let ke=Et.getPrimaries(Et.workingColorSpace),ye=M.colorSpace===$n?null:Et.getPrimaries(M.colorSpace),Be=M.colorSpace===$n||ke===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Ve=M.isCompressedTexture||M.image[0].isCompressedTexture,me=M.image[0]&&M.image[0].isDataTexture,Re=[];for(let se=0;se<6;se++)!Ve&&!me?Re[se]=x(M.image[se],!0,s.maxCubemapSize):Re[se]=me?M.image[se].image:M.image[se],Re[se]=st(M,Re[se]);let $e=Re[0],Ge=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type),ot=y(M.internalFormat,Ge,Ae,M.colorSpace),F=M.isVideoTexture!==!0,_e=j.__version===void 0||$===!0,Te=ce.dataReady,Ee=T(M,$e);Qe(i.TEXTURE_CUBE_MAP,M);let ue;if(Ve){F&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,ot,$e.width,$e.height);for(let se=0;se<6;se++){ue=Re[se].mipmaps;for(let Oe=0;Oe<ue.length;Oe++){let rt=ue[Oe];M.format!==oi?Ge!==null?F?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,0,0,rt.width,rt.height,Ge,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,ot,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,0,0,rt.width,rt.height,Ge,Ae,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,ot,rt.width,rt.height,0,Ge,Ae,rt.data)}}}else{if(ue=M.mipmaps,F&&_e){ue.length>0&&Ee++;let se=et(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,ot,se.width,se.height)}for(let se=0;se<6;se++)if(me){F?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Re[se].width,Re[se].height,Ge,Ae,Re[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ot,Re[se].width,Re[se].height,0,Ge,Ae,Re[se].data);for(let Oe=0;Oe<ue.length;Oe++){let Ft=ue[Oe].image[se].image;F?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,0,0,Ft.width,Ft.height,Ge,Ae,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,ot,Ft.width,Ft.height,0,Ge,Ae,Ft.data)}}else{F?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ge,Ae,Re[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ot,Ge,Ae,Re[se]);for(let Oe=0;Oe<ue.length;Oe++){let rt=ue[Oe];F?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,0,0,Ge,Ae,rt.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,ot,Ge,Ae,rt.image[se])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),j.__version=ce.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function he(A,M,k,$,ce,j){let ke=r.convert(k.format,k.colorSpace),ye=r.convert(k.type),Be=y(k.internalFormat,ke,ye,k.colorSpace),Ve=n.get(M),me=n.get(k);if(me.__renderTarget=M,!Ve.__hasExternalTextures){let Re=Math.max(1,M.width>>j),$e=Math.max(1,M.height>>j);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,j,Be,Re,$e,M.depth,0,ke,ye,null):t.texImage2D(ce,j,Be,Re,$e,0,ke,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),fe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,ce,me.__webglTexture,0,be(M)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,ce,me.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(A,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let $=M.depthTexture,ce=$&&$.isDepthTexture?$.type:null,j=_(M.stencilBuffer,ce),ke=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=be(M);fe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,j,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,A)}else{let $=M.textures;for(let ce=0;ce<$.length;ce++){let j=$[ce],ke=r.convert(j.format,j.colorSpace),ye=r.convert(j.type),Be=y(j.internalFormat,ke,ye,j.colorSpace),Ve=be(M);k&&fe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Be,M.width,M.height):fe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,Be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);let ce=$.__webglTexture,j=be(M);if(M.depthTexture.format===Ir)fe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(M.depthTexture.format===qr)fe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ke(A){let M=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let $=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){let ce=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",ce)};$.addEventListener("dispose",ce),M.__depthDisposeCallback=ce}M.__boundDepthTexture=$}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let $=A.texture.mipmaps;$&&$.length>0?Ce(M.__webglFramebuffer[0],A):Ce(M.__webglFramebuffer,A)}else if(k){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=i.createRenderbuffer(),we(M.__webglDepthbuffer[$],A,!1);else{let ce=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,j)}}else{let $=A.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),we(M.__webglDepthbuffer,A,!1);else{let ce=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(A,M,k){let $=n.get(A);M!==void 0&&he($.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ke(A)}function D(A){let M=A.texture,k=n.get(A),$=n.get(M);A.addEventListener("dispose",I);let ce=A.textures,j=A.isWebGLCubeRenderTarget===!0,ke=ce.length>1;if(ke||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=M.version,o.memory.textures++),j){k.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[ye]=[];for(let Be=0;Be<M.mipmaps.length;Be++)k.__webglFramebuffer[ye][Be]=i.createFramebuffer()}else k.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let ye=0;ye<M.mipmaps.length;ye++)k.__webglFramebuffer[ye]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ke)for(let ye=0,Be=ce.length;ye<Be;ye++){let Ve=n.get(ce[ye]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&fe(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ye=0;ye<ce.length;ye++){let Be=ce[ye];k.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ye]);let Ve=r.convert(Be.format,Be.colorSpace),me=r.convert(Be.type),Re=y(Be.internalFormat,Ve,me,Be.colorSpace,A.isXRRenderTarget===!0),$e=be(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,Re,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,k.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),we(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,M);for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0)for(let Be=0;Be<M.mipmaps.length;Be++)he(k.__webglFramebuffer[ye][Be],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be);else he(k.__webglFramebuffer[ye],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);g(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let ye=0,Be=ce.length;ye<Be;ye++){let Ve=ce[ye],me=n.get(Ve),Re=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Re=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,me.__webglTexture),Qe(Re,Ve),he(k.__webglFramebuffer,A,Ve,i.COLOR_ATTACHMENT0+ye,Re,0),g(Ve)&&p(Re)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ye=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,$.__webglTexture),Qe(ye,M),M.mipmaps&&M.mipmaps.length>0)for(let Be=0;Be<M.mipmaps.length;Be++)he(k.__webglFramebuffer[Be],A,M,i.COLOR_ATTACHMENT0,ye,Be);else he(k.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,ye,0);g(M)&&p(ye),t.unbindTexture()}A.depthBuffer&&Ke(A)}function le(A){let M=A.textures;for(let k=0,$=M.length;k<$;k++){let ce=M[k];if(g(ce)){let j=b(A),ke=n.get(ce).__webglTexture;t.bindTexture(j,ke),p(j),t.unbindTexture()}}}let J=[],ie=[];function ne(A){if(A.samples>0){if(fe(A)===!1){let M=A.textures,k=A.width,$=A.height,ce=i.COLOR_BUFFER_BIT,j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(A),ye=M.length>1;if(ye)for(let Ve=0;Ve<M.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);let Be=A.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ve=0;Ve<M.length;Ve++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ve]);let me=n.get(M[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,k,$,0,0,k,$,ce,i.NEAREST),l===!0&&(J.length=0,ie.length=0,J.push(i.COLOR_ATTACHMENT0+Ve),A.depthBuffer&&A.resolveDepthBuffer===!1&&(J.push(j),ie.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Ve=0;Ve<M.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ve]);let me=n.get(M[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function be(A){return Math.min(s.maxSamples,A.samples)}function fe(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Se(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function st(A,M){let k=A.colorSpace,$=A.format,ce=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==zs&&k!==$n&&(Et.getTransfer(k)===Lt?($!==oi||ce!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function et(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=ee,this.setTextureCube=U,this.rebindTextures=Tt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=he,this.useMultisampledRTT=fe}function xy(i,e){function t(n,s=$n){let r,o=Et.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Du)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Iu)return i.BYTE;if(n===Pu)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===ys)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===Uu)return i.ALPHA;if(n===Fu)return i.RGB;if(n===oi)return i.RGBA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===qr)return i.DEPTH_STENCIL;if(n===Mc)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===Nu)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===Sa||n===wa||n===Ta||n===Ea)if(o===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===Ec||n===Ac||n===Cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Ic||n===Pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Ic)return o===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lc||n===Dc||n===Uc||n===Fc||n===Nc||n===Oc||n===Bc||n===zc||n===kc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Yc||n===Zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return o===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===Kc||n===$c||n===jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:_y,fragmentShader:vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},af=class extends qi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new of,p={},b=t.getContextAttributes(),y=null,_=null,T=[],E=[],I=new ae,R=null,S=new Qt;S.viewport=new Rt;let v=new Qt;v.viewport=new Rt;let P=[S,v],N=new ac,G=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let q=T[Q];return q===void 0&&(q=new Nr,T[Q]=q),q.getTargetRaySpace()},this.getControllerGrip=function(Q){let q=T[Q];return q===void 0&&(q=new Nr,T[Q]=q),q.getGripSpace()},this.getHand=function(Q){let q=T[Q];return q===void 0&&(q=new Nr,T[Q]=q),q.getHandSpace()};function W(Q){let q=E.indexOf(Q.inputSource);if(q===-1)return;let he=T[q];he!==void 0&&(he.update(Q.inputSource,Q.frame,c||o),he.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ee);for(let Q=0;Q<T.length;Q++){let q=E[Q];q!==null&&(E[Q]=null,T[Q].disconnect(q))}G=null,Y=null,g.reset();for(let Q in p)delete p[Q];e.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ee),b.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,we=null,Ce=null;b.depth&&(Ce=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=b.stencil?qr:Ir,we=b.stencil?Xr:ys);let Ke={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new nn(d.textureWidth,d.textureHeight,{format:oi,type:Kn,depthTexture:new $o(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let he={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new nn(f.framebufferWidth,f.framebufferHeight,{format:oi,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(Q){for(let q=0;q<Q.removed.length;q++){let he=Q.removed[q],we=E.indexOf(he);we>=0&&(E[we]=null,T[we].disconnect(he))}for(let q=0;q<Q.added.length;q++){let he=Q.added[q],we=E.indexOf(he);if(we===-1){for(let Ke=0;Ke<T.length;Ke++)if(Ke>=E.length){E.push(he),we=Ke;break}else if(E[Ke]===null){E[Ke]=he,we=Ke;break}if(we===-1)break}let Ce=T[we];Ce&&Ce.connect(he)}}let U=new L,pe=new L;function xe(Q,q,he){U.setFromMatrixPosition(q.matrixWorld),pe.setFromMatrixPosition(he.matrixWorld);let we=U.distanceTo(pe),Ce=q.projectionMatrix.elements,Ke=he.projectionMatrix.elements,Tt=Ce[14]/(Ce[10]-1),D=Ce[14]/(Ce[10]+1),le=(Ce[9]+1)/Ce[5],J=(Ce[9]-1)/Ce[5],ie=(Ce[8]-1)/Ce[0],ne=(Ke[8]+1)/Ke[0],be=Tt*ie,fe=Tt*ne,Se=we/(-ie+ne),st=Se*-ie;if(q.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(st),Q.translateZ(Se),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ce[10]===-1)Q.projectionMatrix.copy(q.projectionMatrix),Q.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let et=Tt+Se,A=D+Se,M=be-st,k=fe+(we-st),$=le*D/A*et,ce=J*D/A*et;Q.projectionMatrix.makePerspective(M,k,$,ce,et,A),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Ne(Q,q){q===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(q.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let q=Q.near,he=Q.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(he=g.depthFar)),N.near=v.near=S.near=q,N.far=v.far=S.far=he,(G!==N.near||Y!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,Y=N.far),N.layers.mask=Q.layers.mask|6,S.layers.mask=N.layers.mask&3,v.layers.mask=N.layers.mask&5;let we=Q.parent,Ce=N.cameras;Ne(N,we);for(let Ke=0;Ke<Ce.length;Ke++)Ne(Ce[Ke],we);Ce.length===2?xe(N,S,v):N.projectionMatrix.copy(S.projectionMatrix),Qe(Q,N,we)};function Qe(Q,q,he){he===null?Q.matrix.copy(q.matrixWorld):(Q.matrix.copy(he.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(q.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(q.projectionMatrix),Q.projectionMatrixInverse.copy(q.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Pr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Q){return p[Q]};let ct=null;function wt(Q,q){if(h=q.getViewerPose(c||o),m=q,h!==null){let he=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let we=!1;he.length!==N.cameras.length&&(N.cameras.length=0,we=!0);for(let D=0;D<he.length;D++){let le=he[D],J=null;if(f!==null)J=f.getViewport(le);else{let ne=u.getViewSubImage(d,le);J=ne.viewport,D===0&&(e.setRenderTargetTextures(_,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(_))}let ie=P[D];ie===void 0&&(ie=new Qt,ie.layers.enable(D),ie.viewport=new Rt,P[D]=ie),ie.matrix.fromArray(le.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(le.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(J.x,J.y,J.width,J.height),D===0&&(N.matrix.copy(ie.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),we===!0&&N.cameras.push(ie)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(he[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Ce&&Ce.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<he.length;D++){let le=he[D].camera;if(le){let J=p[le];J||(J=new jo,p[le]=J);let ie=u.getCameraImage(le);J.sourceTexture=ie}}}}for(let he=0;he<T.length;he++){let we=E[he],Ce=T[he];we!==null&&Ce!==void 0&&Ce.update(we,q,c||o)}ct&&ct(Q,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),m=null}let nt=new jp;nt.setAnimationLoop(wt),this.setAnimationLoop=function(Q){ct=Q},this.dispose=function(){}}},Qs=new Xn,yy=new _t;function My(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Hu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),y=b.envMap,_=b.envMapRotation;y&&(g.envMap.value=y,Qs.copy(_),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),g.envMapRotation.value.setFromMatrix4(yy.makeRotationFromEuler(Qs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function by(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let _=y.program;n.uniformBlockBinding(b,_)}function c(b,y){let _=s[b.id];_===void 0&&(m(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(b,T);let E=e.render.frame;r[b.id]!==E&&(d(b),r[b.id]=E)}function h(b){let y=u();b.__bindingPointIndex=y;let _=i.createBuffer(),T=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let y=s[b.id],_=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,I=_.length;E<I;E++){let R=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,v=R.length;S<v;S++){let P=R[S];if(f(P,E,S,T)===!0){let N=P.__offset,G=Array.isArray(P.value)?P.value:[P.value],Y=0;for(let W=0;W<G.length;W++){let X=G[W],ee=x(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,N+Y,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,Y),Y+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,y,_,T){let E=b.value,I=y+"_"+_;if(T[I]===void 0)return typeof E=="number"||typeof E=="boolean"?T[I]=E:T[I]=E.clone(),!0;{let R=T[I];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return T[I]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(b){let y=b.uniforms,_=0,T=16;for(let I=0,R=y.length;I<R;I++){let S=Array.isArray(y[I])?y[I]:[y[I]];for(let v=0,P=S.length;v<P;v++){let N=S[v],G=Array.isArray(N.value)?N.value:[N.value];for(let Y=0,W=G.length;Y<W;Y++){let X=G[Y],ee=x(X),U=_%T,pe=U%ee.boundary,xe=U+pe;_+=pe,xe!==0&&T-xe<ee.storage&&(_+=T-xe),N.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=ee.storage}}}let E=_%T;return E>0&&(_+=T-E),b.__size=_,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){let y=b.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ms=class{constructor(e={}){let{canvas:t=Mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=un;let E=0,I=0,R=null,S=-1,v=null,P=new Rt,N=new Rt,G=null,Y=new Le(0),W=0,X=t.width,ee=t.height,U=1,pe=null,xe=null,Ne=new Rt(0,0,X,ee),Qe=new Rt(0,0,X,ee),ct=!1,wt=new Br,nt=!1,Q=!1,q=new _t,he=new L,we=new Rt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function Tt(){return R===null?U:1}let D=n;function le(w,O){return t.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",ue,!1),D===null){let O="webgl2";if(D=le(O,w),D===null)throw le(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let J,ie,ne,be,fe,Se,st,et,A,M,k,$,ce,j,ke,ye,Be,Ve,me,Re,$e,Ge,Ae,ot;function F(){J=new k_(D),J.init(),Ge=new xy(D,J),ie=new D_(D,J,e,Ge),ne=new my(D,J),ie.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),be=new G_(D),fe=new ny,Se=new gy(D,J,ne,fe,ie,Ge,be),st=new F_(_),et=new z_(_),A=new Jg(D),Ae=new P_(D,A),M=new V_(D,A,be,Ae),k=new X_(D,M,A,be),me=new W_(D,ie,Se),ye=new U_(fe),$=new ty(_,st,et,J,ie,Ae,ye),ce=new My(_,fe),j=new sy,ke=new hy(J),Ve=new I_(_,st,et,ne,k,f,l),Be=new dy(_,k,ie),ot=new by(D,be,ie,ne),Re=new L_(D,J,be),$e=new H_(D,J,be),be.programs=$.programs,_.capabilities=ie,_.extensions=J,_.properties=fe,_.renderLists=j,_.shadowMap=Be,_.state=ne,_.info=be}F();let _e=new af(_,D);this.xr=_e,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=J.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=J.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(w){w!==void 0&&(U=w,this.setSize(X,ee,!1))},this.getSize=function(w){return w.set(X,ee)},this.setSize=function(w,O,Z=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,ee=O,t.width=Math.floor(w*U),t.height=Math.floor(O*U),Z===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(X*U,ee*U).floor()},this.setDrawingBufferSize=function(w,O,Z){X=w,ee=O,U=Z,t.width=Math.floor(w*Z),t.height=Math.floor(O*Z),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(Ne)},this.setViewport=function(w,O,Z,K){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,O,Z,K),ne.viewport(P.copy(Ne).multiplyScalar(U).round())},this.getScissor=function(w){return w.copy(Qe)},this.setScissor=function(w,O,Z,K){w.isVector4?Qe.set(w.x,w.y,w.z,w.w):Qe.set(w,O,Z,K),ne.scissor(N.copy(Qe).multiplyScalar(U).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(w){ne.setScissorTest(ct=w)},this.setOpaqueSort=function(w){pe=w},this.setTransparentSort=function(w){xe=w},this.getClearColor=function(w){return w.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Z=!0){let K=0;if(w){let B=!1;if(R!==null){let ve=R.texture.format;B=ve===wc||ve===Sc||ve===bc}if(B){let ve=R.texture.type,Pe=ve===Kn||ve===ys||ve===Wr||ve===Xr||ve===vc||ve===yc,He=Ve.getClearColor(),ze=Ve.getClearAlpha(),tt=He.r,it=He.g,Ze=He.b;Pe?(m[0]=tt,m[1]=it,m[2]=Ze,m[3]=ze,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=tt,x[1]=it,x[2]=Ze,x[3]=ze,D.clearBufferiv(D.COLOR,0,x))}else K|=D.COLOR_BUFFER_BIT}O&&(K|=D.DEPTH_BUFFER_BIT),Z&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ve.dispose(),j.dispose(),ke.dispose(),fe.dispose(),st.dispose(),et.dispose(),k.dispose(),Ae.dispose(),ot.dispose(),$.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",On),_e.removeEventListener("sessionend",tl),Oi.stop()};function Te(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=be.autoReset,O=Be.enabled,Z=Be.autoUpdate,K=Be.needsUpdate,B=Be.type;F(),be.autoReset=w,Be.enabled=O,Be.autoUpdate=Z,Be.needsUpdate=K,Be.type=B}function ue(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function se(w){let O=w.target;O.removeEventListener("dispose",se),Oe(O)}function Oe(w){rt(w),fe.remove(w)}function rt(w){let O=fe.get(w).programs;O!==void 0&&(O.forEach(function(Z){$.releaseProgram(Z)}),w.isShaderMaterial&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Z,K,B,ve){O===null&&(O=Ce);let Pe=B.isMesh&&B.matrixWorld.determinant()<0,He=_n(w,O,Z,K,B);ne.setMaterial(K,Pe);let ze=Z.index,tt=1;if(K.wireframe===!0){if(ze=M.getWireframeAttribute(Z),ze===void 0)return;tt=2}let it=Z.drawRange,Ze=Z.attributes.position,vt=it.start*tt,Nt=(it.start+it.count)*tt;ve!==null&&(vt=Math.max(vt,ve.start*tt),Nt=Math.min(Nt,(ve.start+ve.count)*tt)),ze!==null?(vt=Math.max(vt,0),Nt=Math.min(Nt,ze.count)):Ze!=null&&(vt=Math.max(vt,0),Nt=Math.min(Nt,Ze.count));let Kt=Nt-vt;if(Kt<0||Kt===1/0)return;Ae.setup(B,K,He,Z,ze);let Ht,Bt=Re;if(ze!==null&&(Ht=A.get(ze),Bt=$e,Bt.setIndex(Ht)),B.isMesh)K.wireframe===!0?(ne.setLineWidth(K.wireframeLinewidth*Tt()),Bt.setMode(D.LINES)):Bt.setMode(D.TRIANGLES);else if(B.isLine){let Je=K.linewidth;Je===void 0&&(Je=1),ne.setLineWidth(Je*Tt()),B.isLineSegments?Bt.setMode(D.LINES):B.isLineLoop?Bt.setMode(D.LINE_LOOP):Bt.setMode(D.LINE_STRIP)}else B.isPoints?Bt.setMode(D.POINTS):B.isSprite&&Bt.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Bt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Bt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Je=B._multiDrawStarts,Xt=B._multiDrawCounts,Ct=B._multiDrawCount,Bn=ze?A.get(ze).bytesPerElement:1,dr=fe.get(K).currentProgram.getUniforms();for(let zn=0;zn<Ct;zn++)dr.setValue(D,"_gl_DrawID",zn),Bt.render(Je[zn]/Bn,Xt[zn])}else if(B.isInstancedMesh)Bt.renderInstances(vt,Kt,B.count);else if(Z.isInstancedBufferGeometry){let Je=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Xt=Math.min(Z.instanceCount,Je);Bt.renderInstances(vt,Kt,Xt)}else Bt.render(vt,Kt)};function Ft(w,O,Z){w.transparent===!0&&w.side===Vt&&w.forceSinglePass===!1?(w.side=dn,w.needsUpdate=!0,We(w,O,Z),w.side=Xi,w.needsUpdate=!0,We(w,O,Z),w.side=Vt):We(w,O,Z)}this.compile=function(w,O,Z=null){Z===null&&(Z=w),p=ke.get(Z),p.init(O),y.push(p),Z.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==Z&&w.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let K=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ve=B.material;if(ve)if(Array.isArray(ve))for(let Pe=0;Pe<ve.length;Pe++){let He=ve[Pe];Ft(He,Z,B),K.add(He)}else Ft(ve,Z,B),K.add(ve)}),p=y.pop(),K},this.compileAsync=function(w,O,Z=null){let K=this.compile(w,O,Z);return new Promise(B=>{function ve(){if(K.forEach(function(Pe){fe.get(Pe).currentProgram.isReady()&&K.delete(Pe)}),K.size===0){B(w);return}setTimeout(ve,10)}J.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let bt=null;function Nn(w){bt&&bt(w)}function On(){Oi.stop()}function tl(){Oi.start()}let Oi=new jp;Oi.setAnimationLoop(Nn),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(w){bt=w,_e.setAnimationLoop(w),w===null?Oi.stop():Oi.start()},_e.addEventListener("sessionstart",On),_e.addEventListener("sessionend",tl),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(O),O=_e.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,O,R),p=ke.get(w,y.length),p.init(O),y.push(p),q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),wt.setFromProjectionMatrix(q,di,O.reversedDepth),Q=this.localClippingEnabled,nt=ye.init(this.clippingPlanes,Q),g=j.get(w,b.length),g.init(),b.push(g),_e.enabled===!0&&_e.isPresenting===!0){let ve=_.xr.getDepthSensingMesh();ve!==null&&C(ve,O,-1/0,_.sortObjects)}C(w,O,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(pe,xe),Ke=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Ke&&Ve.addToRenderList(g,w),this.info.render.frame++,nt===!0&&ye.beginShadows();let Z=p.state.shadowsArray;Be.render(Z,w,O),nt===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,B=g.transmissive;if(p.setupLights(),O.isArrayCamera){let ve=O.cameras;if(B.length>0)for(let Pe=0,He=ve.length;Pe<He;Pe++){let ze=ve[Pe];re(K,B,w,ze)}Ke&&Ve.render(w);for(let Pe=0,He=ve.length;Pe<He;Pe++){let ze=ve[Pe];V(g,w,ze,ze.viewport)}}else B.length>0&&re(K,B,w,O),Ke&&Ve.render(w),V(g,w,O);R!==null&&I===0&&(Se.updateMultisampleRenderTarget(R),Se.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(_,w,O),Ae.resetDefaultState(),S=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],nt===!0&&ye.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function C(w,O,Z,K){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||wt.intersectsSprite(w)){K&&we.setFromMatrixPosition(w.matrixWorld).applyMatrix4(q);let Pe=k.update(w),He=w.material;He.visible&&g.push(w,Pe,He,Z,we.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||wt.intersectsObject(w))){let Pe=k.update(w),He=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),we.copy(w.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),we.copy(Pe.boundingSphere.center)),we.applyMatrix4(w.matrixWorld).applyMatrix4(q)),Array.isArray(He)){let ze=Pe.groups;for(let tt=0,it=ze.length;tt<it;tt++){let Ze=ze[tt],vt=He[Ze.materialIndex];vt&&vt.visible&&g.push(w,Pe,vt,Z,we.z,Ze)}}else He.visible&&g.push(w,Pe,He,Z,we.z,null)}}let ve=w.children;for(let Pe=0,He=ve.length;Pe<He;Pe++)C(ve[Pe],O,Z,K)}function V(w,O,Z,K){let B=w.opaque,ve=w.transmissive,Pe=w.transparent;p.setupLightsView(Z),nt===!0&&ye.setGlobalState(_.clippingPlanes,Z),K&&ne.viewport(P.copy(K)),B.length>0&&oe(B,O,Z),ve.length>0&&oe(ve,O,Z),Pe.length>0&&oe(Pe,O,Z),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function re(w,O,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new nn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?bn:Kn,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));let ve=p.state.transmissionRenderTarget[K.id],Pe=K.viewport||P;ve.setSize(Pe.z*_.transmissionResolutionScale,Pe.w*_.transmissionResolutionScale);let He=_.getRenderTarget(),ze=_.getActiveCubeFace(),tt=_.getActiveMipmapLevel();_.setRenderTarget(ve),_.getClearColor(Y),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),Ke&&Ve.render(Z);let it=_.toneMapping;_.toneMapping=es;let Ze=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),nt===!0&&ye.setGlobalState(_.clippingPlanes,K),oe(w,Z,K),Se.updateMultisampleRenderTarget(ve),Se.updateRenderTargetMipmap(ve),J.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Nt=0,Kt=O.length;Nt<Kt;Nt++){let Ht=O[Nt],Bt=Ht.object,Je=Ht.geometry,Xt=Ht.material,Ct=Ht.group;if(Xt.side===Vt&&Bt.layers.test(K.layers)){let Bn=Xt.side;Xt.side=dn,Xt.needsUpdate=!0,te(Bt,Z,K,Je,Xt,Ct),Xt.side=Bn,Xt.needsUpdate=!0,vt=!0}}vt===!0&&(Se.updateMultisampleRenderTarget(ve),Se.updateRenderTargetMipmap(ve))}_.setRenderTarget(He,ze,tt),_.setClearColor(Y,W),Ze!==void 0&&(K.viewport=Ze),_.toneMapping=it}function oe(w,O,Z){let K=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ve=w.length;B<ve;B++){let Pe=w[B],He=Pe.object,ze=Pe.geometry,tt=Pe.group,it=Pe.material;it.allowOverride===!0&&K!==null&&(it=K),He.layers.test(Z.layers)&&te(He,O,Z,ze,it,tt)}}function te(w,O,Z,K,B,ve){w.onBeforeRender(_,O,Z,K,B,ve),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(_,O,Z,K,w,ve),B.transparent===!0&&B.side===Vt&&B.forceSinglePass===!1?(B.side=dn,B.needsUpdate=!0,_.renderBufferDirect(Z,O,K,B,w,ve),B.side=Xi,B.needsUpdate=!0,_.renderBufferDirect(Z,O,K,B,w,ve),B.side=Vt):_.renderBufferDirect(Z,O,K,B,w,ve),w.onAfterRender(_,O,Z,K,B,ve)}function We(w,O,Z){O.isScene!==!0&&(O=Ce);let K=fe.get(w),B=p.state.lights,ve=p.state.shadowsArray,Pe=B.state.version,He=$.getParameters(w,B.state,ve,O,Z),ze=$.getProgramCacheKey(He),tt=K.programs;K.environment=w.isMeshStandardMaterial?O.environment:null,K.fog=O.fog,K.envMap=(w.isMeshStandardMaterial?et:st).get(w.envMap||K.environment),K.envMapRotation=K.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,tt===void 0&&(w.addEventListener("dispose",se),tt=new Map,K.programs=tt);let it=tt.get(ze);if(it!==void 0){if(K.currentProgram===it&&K.lightsStateVersion===Pe)return zt(w,He),it}else He.uniforms=$.getUniforms(w),w.onBeforeCompile(He,_),it=$.acquireProgram(He,ze),tt.set(ze,it),K.uniforms=He.uniforms;let Ze=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ze.clippingPlanes=ye.uniform),zt(w,He),K.needsLights=v0(w),K.lightsStateVersion=Pe,K.needsLights&&(Ze.ambientLightColor.value=B.state.ambient,Ze.lightProbe.value=B.state.probe,Ze.directionalLights.value=B.state.directional,Ze.directionalLightShadows.value=B.state.directionalShadow,Ze.spotLights.value=B.state.spot,Ze.spotLightShadows.value=B.state.spotShadow,Ze.rectAreaLights.value=B.state.rectArea,Ze.ltc_1.value=B.state.rectAreaLTC1,Ze.ltc_2.value=B.state.rectAreaLTC2,Ze.pointLights.value=B.state.point,Ze.pointLightShadows.value=B.state.pointShadow,Ze.hemisphereLights.value=B.state.hemi,Ze.directionalShadowMap.value=B.state.directionalShadowMap,Ze.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ze.spotShadowMap.value=B.state.spotShadowMap,Ze.spotLightMatrix.value=B.state.spotLightMatrix,Ze.spotLightMap.value=B.state.spotLightMap,Ze.pointShadowMap.value=B.state.pointShadowMap,Ze.pointShadowMatrix.value=B.state.pointShadowMatrix),K.currentProgram=it,K.uniformsList=null,it}function At(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Jr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function zt(w,O){let Z=fe.get(w);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function _n(w,O,Z,K,B){O.isScene!==!0&&(O=Ce),Se.resetTextureUnits();let ve=O.fog,Pe=K.isMeshStandardMaterial?O.environment:null,He=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:zs,ze=(K.isMeshStandardMaterial?et:st).get(K.envMap||Pe),tt=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,it=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ze=!!Z.morphAttributes.position,vt=!!Z.morphAttributes.normal,Nt=!!Z.morphAttributes.color,Kt=es;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Kt=_.toneMapping);let Ht=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Bt=Ht!==void 0?Ht.length:0,Je=fe.get(K),Xt=p.state.lights;if(nt===!0&&(Q===!0||w!==v)){let wn=w===v&&K.id===S;ye.setState(K,w,wn)}let Ct=!1;K.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Xt.state.version||Je.outputColorSpace!==He||B.isBatchedMesh&&Je.batching===!1||!B.isBatchedMesh&&Je.batching===!0||B.isBatchedMesh&&Je.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Je.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Je.instancing===!1||!B.isInstancedMesh&&Je.instancing===!0||B.isSkinnedMesh&&Je.skinning===!1||!B.isSkinnedMesh&&Je.skinning===!0||B.isInstancedMesh&&Je.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Je.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Je.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Je.instancingMorph===!1&&B.morphTexture!==null||Je.envMap!==ze||K.fog===!0&&Je.fog!==ve||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ye.numPlanes||Je.numIntersection!==ye.numIntersection)||Je.vertexAlphas!==tt||Je.vertexTangents!==it||Je.morphTargets!==Ze||Je.morphNormals!==vt||Je.morphColors!==Nt||Je.toneMapping!==Kt||Je.morphTargetsCount!==Bt)&&(Ct=!0):(Ct=!0,Je.__version=K.version);let Bn=Je.currentProgram;Ct===!0&&(Bn=We(K,O,B));let dr=!1,zn=!1,wo=!1,qt=Bn.getUniforms(),ti=Je.uniforms;if(ne.useProgram(Bn.program)&&(dr=!0,zn=!0,wo=!0),K.id!==S&&(S=K.id,zn=!0),dr||v!==w){ne.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),qt.setValue(D,"projectionMatrix",w.projectionMatrix),qt.setValue(D,"viewMatrix",w.matrixWorldInverse);let Rn=qt.map.cameraPosition;Rn!==void 0&&Rn.setValue(D,he.setFromMatrixPosition(w.matrixWorld)),ie.logarithmicDepthBuffer&&qt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&qt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,zn=!0,wo=!0)}if(B.isSkinnedMesh){qt.setOptional(D,B,"bindMatrix"),qt.setOptional(D,B,"bindMatrixInverse");let wn=B.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),qt.setValue(D,"boneTexture",wn.boneTexture,Se))}B.isBatchedMesh&&(qt.setOptional(D,B,"batchingTexture"),qt.setValue(D,"batchingTexture",B._matricesTexture,Se),qt.setOptional(D,B,"batchingIdTexture"),qt.setValue(D,"batchingIdTexture",B._indirectTexture,Se),qt.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&qt.setValue(D,"batchingColorTexture",B._colorsTexture,Se));let ni=Z.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&me.update(B,Z,Bn),(zn||Je.receiveShadow!==B.receiveShadow)&&(Je.receiveShadow=B.receiveShadow,qt.setValue(D,"receiveShadow",B.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ti.envMap.value=ze,ti.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&O.environment!==null&&(ti.envMapIntensity.value=O.environmentIntensity),zn&&(qt.setValue(D,"toneMappingExposure",_.toneMappingExposure),Je.needsLights&&Nh(ti,wo),ve&&K.fog===!0&&ce.refreshFogUniforms(ti,ve),ce.refreshMaterialUniforms(ti,K,U,ee,p.state.transmissionRenderTarget[w.id]),Jr.upload(D,At(Je),ti,Se)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Jr.upload(D,At(Je),ti,Se),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&qt.setValue(D,"center",B.center),qt.setValue(D,"modelViewMatrix",B.modelViewMatrix),qt.setValue(D,"normalMatrix",B.normalMatrix),qt.setValue(D,"modelMatrix",B.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let wn=K.uniformsGroups;for(let Rn=0,Oh=wn.length;Rn<Oh;Rn++){let Ps=wn[Rn];ot.update(Ps,Bn),ot.bind(Ps,Bn)}}return Bn}function Nh(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function v0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,O,Z){let K=fe.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),fe.get(w.texture).__webglTexture=O,fe.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Z,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let Z=fe.get(w);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0};let y0=D.createFramebuffer();this.setRenderTarget=function(w,O=0,Z=0){R=w,E=O,I=Z;let K=!0,B=null,ve=!1,Pe=!1;if(w){let ze=fe.get(w);if(ze.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(ze.__webglFramebuffer===void 0)Se.setupRenderTarget(w);else if(ze.__hasExternalTextures)Se.rebindTextures(w,fe.get(w.texture).__webglTexture,fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ze=w.depthTexture;if(ze.__boundDepthTexture!==Ze){if(Ze!==null&&fe.has(Ze)&&(w.width!==Ze.image.width||w.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(w)}}let tt=w.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Pe=!0);let it=fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(it[O])?B=it[O][Z]:B=it[O],ve=!0):w.samples>0&&Se.useMultisampledRTT(w)===!1?B=fe.get(w).__webglMultisampledFramebuffer:Array.isArray(it)?B=it[Z]:B=it,P.copy(w.viewport),N.copy(w.scissor),G=w.scissorTest}else P.copy(Ne).multiplyScalar(U).floor(),N.copy(Qe).multiplyScalar(U).floor(),G=ct;if(Z!==0&&(B=y0),ne.bindFramebuffer(D.FRAMEBUFFER,B)&&K&&ne.drawBuffers(w,B),ne.viewport(P),ne.scissor(N),ne.setScissorTest(G),ve){let ze=fe.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,ze.__webglTexture,Z)}else if(Pe){let ze=O;for(let tt=0;tt<w.textures.length;tt++){let it=fe.get(w.textures[tt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+tt,it.__webglTexture,Z,ze)}}else if(w!==null&&Z!==0){let ze=fe.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ze.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(w,O,Z,K,B,ve,Pe,He=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(ze=ze[Pe]),ze){ne.bindFramebuffer(D.FRAMEBUFFER,ze);try{let tt=w.textures[He],it=tt.format,Ze=tt.type;if(!ie.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-K&&Z>=0&&Z<=w.height-B&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+He),D.readPixels(O,Z,K,B,Ge.convert(it),Ge.convert(Ze),ve))}finally{let tt=R!==null?fe.get(R).__webglFramebuffer:null;ne.bindFramebuffer(D.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(w,O,Z,K,B,ve,Pe,He=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(ze=ze[Pe]),ze)if(O>=0&&O<=w.width-K&&Z>=0&&Z<=w.height-B){ne.bindFramebuffer(D.FRAMEBUFFER,ze);let tt=w.textures[He],it=tt.format,Ze=tt.type;if(!ie.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,vt),D.bufferData(D.PIXEL_PACK_BUFFER,ve.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+He),D.readPixels(O,Z,K,B,Ge.convert(it),Ge.convert(Ze),0);let Nt=R!==null?fe.get(R).__webglFramebuffer:null;ne.bindFramebuffer(D.FRAMEBUFFER,Nt);let Kt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await bp(D,Kt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,vt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ve),D.deleteBuffer(vt),D.deleteSync(Kt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Z=0){let K=Math.pow(2,-Z),B=Math.floor(w.image.width*K),ve=Math.floor(w.image.height*K),Pe=O!==null?O.x:0,He=O!==null?O.y:0;Se.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Pe,He,B,ve),ne.unbindTexture()};let M0=D.createFramebuffer(),b0=D.createFramebuffer();this.copyTextureToTexture=function(w,O,Z=null,K=null,B=0,ve=null){ve===null&&(B!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=B,B=0):ve=0);let Pe,He,ze,tt,it,Ze,vt,Nt,Kt,Ht=w.isCompressedTexture?w.mipmaps[ve]:w.image;if(Z!==null)Pe=Z.max.x-Z.min.x,He=Z.max.y-Z.min.y,ze=Z.isBox3?Z.max.z-Z.min.z:1,tt=Z.min.x,it=Z.min.y,Ze=Z.isBox3?Z.min.z:0;else{let ni=Math.pow(2,-B);Pe=Math.floor(Ht.width*ni),He=Math.floor(Ht.height*ni),w.isDataArrayTexture?ze=Ht.depth:w.isData3DTexture?ze=Math.floor(Ht.depth*ni):ze=1,tt=0,it=0,Ze=0}K!==null?(vt=K.x,Nt=K.y,Kt=K.z):(vt=0,Nt=0,Kt=0);let Bt=Ge.convert(O.format),Je=Ge.convert(O.type),Xt;O.isData3DTexture?(Se.setTexture3D(O,0),Xt=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Se.setTexture2DArray(O,0),Xt=D.TEXTURE_2D_ARRAY):(Se.setTexture2D(O,0),Xt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let Ct=D.getParameter(D.UNPACK_ROW_LENGTH),Bn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),dr=D.getParameter(D.UNPACK_SKIP_PIXELS),zn=D.getParameter(D.UNPACK_SKIP_ROWS),wo=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ht.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ht.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,tt),D.pixelStorei(D.UNPACK_SKIP_ROWS,it),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ze);let qt=w.isDataArrayTexture||w.isData3DTexture,ti=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let ni=fe.get(w),wn=fe.get(O),Rn=fe.get(ni.__renderTarget),Oh=fe.get(wn.__renderTarget);ne.bindFramebuffer(D.READ_FRAMEBUFFER,Rn.__webglFramebuffer),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,Oh.__webglFramebuffer);for(let Ps=0;Ps<ze;Ps++)qt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fe.get(w).__webglTexture,B,Ze+Ps),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fe.get(O).__webglTexture,ve,Kt+Ps)),D.blitFramebuffer(tt,it,Pe,He,vt,Nt,Pe,He,D.DEPTH_BUFFER_BIT,D.NEAREST);ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||fe.has(w)){let ni=fe.get(w),wn=fe.get(O);ne.bindFramebuffer(D.READ_FRAMEBUFFER,M0),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,b0);for(let Rn=0;Rn<ze;Rn++)qt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ni.__webglTexture,B,Ze+Rn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ni.__webglTexture,B),ti?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wn.__webglTexture,ve,Kt+Rn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wn.__webglTexture,ve),B!==0?D.blitFramebuffer(tt,it,Pe,He,vt,Nt,Pe,He,D.COLOR_BUFFER_BIT,D.NEAREST):ti?D.copyTexSubImage3D(Xt,ve,vt,Nt,Kt+Rn,tt,it,Pe,He):D.copyTexSubImage2D(Xt,ve,vt,Nt,tt,it,Pe,He);ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ti?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Xt,ve,vt,Nt,Kt,Pe,He,ze,Bt,Je,Ht.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Xt,ve,vt,Nt,Kt,Pe,He,ze,Bt,Ht.data):D.texSubImage3D(Xt,ve,vt,Nt,Kt,Pe,He,ze,Bt,Je,Ht):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ve,vt,Nt,Pe,He,Bt,Je,Ht.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ve,vt,Nt,Ht.width,Ht.height,Bt,Ht.data):D.texSubImage2D(D.TEXTURE_2D,ve,vt,Nt,Pe,He,Bt,Je,Ht);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ct),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Bn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,dr),D.pixelStorei(D.UNPACK_SKIP_ROWS,zn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,wo),ve===0&&O.generateMipmaps&&D.generateMipmap(Xt),ne.unbindTexture()},this.initRenderTarget=function(w){fe.get(w).__webglFramebuffer===void 0&&Se.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Se.setTextureCube(w,0):w.isData3DTexture?Se.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Se.setTexture2DArray(w,0):Se.setTexture2D(w,0),ne.unbindTexture()},this.resetState=function(){E=0,I=0,R=null,ne.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var Ra=new L;function li(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ra.copy(e),Ra[n]=0,Ra.normalize();let c=.5*o/(o+a),h=1-Ra.angleTo(i)/l;return Math.sign(Ra[t])===1?h*c:a/(o+a)+c+c*(1-h)}var sh=class i extends ri{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,h=new L(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new L,g=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[b+0]=li(x,c,"z","y",r,n),f[b+1]=1-li(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[b+0]=1-li(x,c,"z","y",r,n),f[b+1]=1-li(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[b+0]=1-li(x,c,"x","z",r,e),f[b+1]=li(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[b+0]=1-li(x,c,"x","z",r,e),f[b+1]=1-li(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[b+0]=1-li(x,c,"x","y",r,e),f[b+1]=1-li(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[b+0]=li(x,c,"x","y",r,e),f[b+1]=1-li(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var H=i=>document.getElementById(i),ge=Math.PI,St=ge*2,de=(...i)=>new L(...i),Zt=new Zi,Ye=new Qt(64,1,.065,380),En=new Ms({canvas:H("world"),antialias:!1,powerPreference:"high-performance"}),De=nl||!En.extensions.has("EXT_color_buffer_float"),ff=1;function jr(){let i=Math.max(1,kn.width),e=Math.max(1,kn.height);Ye.aspect=i/e,Ye.fov=Ye.aspect<1?Math.min(95,81+(1-Ye.aspect)*23):62,Ye.updateProjectionMatrix();let t=Math.min(devicePixelRatio||1,De?1.48:1.6,Math.sqrt((De?72e4:235e4)/(i*e)))*ff;En.getPixelRatio()!==t&&En.setPixelRatio(t),En.setSize(i,e)}jr();addEventListener("resize",jr);function im(){return!De||ff<=.73?!1:(ff*=.84,jr(),!0)}var cf=1989;function ht(){return cf=cf*16807%2147483647,cf/2147483647}var Ii=i=>i[Math.floor(ht()*i.length)],ut=3489097,qe=1580325,ln=11932972,_i=12700626,Ia=16757550;var lt="!ff101f",jt="!54d9ff",jn="!ffdc64",Jt="!ffffff",nr="!ff48c7",hf=new Map,Sy=new ri,wy=new mi(1,De?14:24,De?9:16),Ty=new ha(1,0),Ey=new sh(1,1,1,De?1:3,.12),$r={};function Ay(i){if(i.isMaterial)return i;hf.has(i)||hf.set(i,typeof i=="string"?new Pt({color:new Le("#"+i.slice(1)).multiplyScalar(i===lt?3.9:i===jn?2.55:2.1)}):new Ut({color:i,roughness:i===ut?.35:.43,metalness:i===qe?.5:.63}));let e=hf.get(i);return typeof i=="string"&&(e.userData.signal=!0),e}function Ue(i=0,e=0,t=0,n=Zt){let s=new Gn;return n.add(s),s.position.set(i,e,t),s}var je=Ue();function ft(i,e,t,n,s,r=je){let o=new kt(i,Ay(e));return o.position.set(t,n,s),r.add(o),o.castShadow=o.receiveShadow=!o.material.isMeshBasicMaterial,o}function z(i,e,t,n,s,r,o,a,l=!1){let c=ft(l?Ey:Sy,o,i,e,t,a);return c.scale.set(n,s,r),c}function pn(i,e,t,n,s,r,o,a,l=!1){let c=ft(l?Ty:wy,o,i,e,t,a);return c.scale.set(n,s,r),c}function Me(i,e,t,n,s,r,o,a=24,l=1){De&&a>=12&&(a=Math.max(10,Math.ceil(a*.58)));let c=a+":"+l,h=ft($r[c]??($r[c]=new Ji(l,1,1,a)),r,i,e,t,o);return h.scale.set(n,s,n),h}function dt(i,e,t,n,s,r=7){let o=Me((i.x+e.x)/2,(i.y+e.y)/2,(i.z+e.z)/2,t,i.distanceTo(e),n,s,r);return o.quaternion.setFromUnitVectors(de(0,1,0),e.clone().sub(i).normalize()),o}function yt(i,e,t,n,s,r,o,a=!1,l=64){De&&(l=Math.max(12,Math.ceil(l*(n>5?.84:.61))));let c="ring:"+n+":"+s+":"+l,h=ft($r[c]??($r[c]=new Xs(n,s,De?4:7,l)),r,i,e,t,o);return a&&(h.rotation.x=ge/2),h}function Ot(i,e,t){let n=document.createElement("canvas"),s=De&&Math.max(i,e)>600?Math.min(.7,1152/Math.max(i,e)):1;n.width=Math.max(1,Math.round(i*s)),n.height=Math.max(1,Math.round(e*s));let r=n.getContext("2d");r.scale(n.width/i,n.height/e),t(r,i,e);let o=new Ko(n);return o.colorSpace=un,o.anisotropy=De?2:4,o}var Cy=new Path2D("M54 1331L650 1866Q322 1761 238 1688Q152 1600 54 1331Z M458 1423Q792 1607 886 1607C927 1607 948 1581 1025 1506C1226 1309 1605 958 1784 834C1910 753 2299 641 2635 643H2832C2243 846 1707 1214 1090 1660C978 1742 884 1837 917 1912Q940 1961 1126 2172Q873 2040 758 1875Q598 1641 458 1423Z M1014 1866C1781 1344 2266 969 2960 903C2957 951 2911 1031 2869 1051C2295 1290 1682 1590 1289 1858C1474 1933 1745 2000 1933 2000C2110 1999 2277 1763 2418 1491L1708 1708Q1973 1558 2832 1192C2619 1717 2346 2172 2060 2172C1775 2172 1280 2026 1014 1866Z"),Ry=new Path2D("M906 865H1506V1143H1341L1554 1388H1368L1088 1066H1352V942H1064V1388H906Z M1616 865H2209V1388H1743L1616 1243Z M1773 942V1209L1861 1310H2053V942Z M2316 865H2935L2868 942H2476V1310H2755V1103H2911V1388H2316Z");function mn(i,e,t,n,s="#f3172c"){i.save(),i.translate(e,t),i.scale(n/2906,n/2906),i.translate(-1507,-1408),i.fillStyle=s,i.fill(Cy),i.restore()}function ir(i,e,t,n,s="white"){i.save(),i.translate(e,t),i.scale(n/2029,n/2029),i.translate(-1920,-1126),i.fillStyle=s,i.fill(Ry,"evenodd"),i.restore()}H("eye").src=Ot(400,212,i=>mn(i,200,106,395)).image.toDataURL();var Iy=new fn;function rh(i,e,t,n,s,r,o=je,a=0){let l=ft(Iy,i.isMaterial?i:new Pt({map:i,transparent:!0,side:Vt,alphaTest:.04}),e,t,n,o);return l.scale.set(s,r,1),l.rotation.y=a,l}var uf=new Map;function gt(i,e,t,n,s,r,o,a=0,l="#ffffff",c=""){let h=[i,l,c,s/r].join();if(!uf.has(h)){let u=Ot(Math.min(2048,Math.round(180*s/r)),180,(d,f,m)=>{c&&(d.fillStyle=c,d.fillRect(0,0,f,m)),i==="@"?mn(d,f/2,m/2,Math.min(f,m*1.88),l):i==="ROG"?ir(d,f/2,m/2,Math.min(f*.96,m*3.7),l):(d.font='italic 1000 136px "Arial Black","Microsoft Yahei",sans-serif',d.textAlign="center",d.textBaseline="middle",d.fillStyle=l,d.fillText(i,f/2,96,f*.93))});uf.set(h,new Pt({map:u,transparent:!0,alphaTest:.3,side:Vt}))}return rh(uf.get(h),e,t,n,s,r,o,a)}function An(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||Array.isArray(n.material))return;let s=n.geometry.id+"/"+(n.material.userData.signal?"signal":n.material.id);t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let n of t.values()){if(n.length<2)continue;let s=n[0],r=s.material.userData.signal,o=r?new Pt({color:new Le(2,2,2)}):s.material,a=new Vs(s.geometry,o,n.length),l=new _t,c=new Le;n.forEach((h,u)=>{r&&a.setColorAt(u,c.copy(h.material.color).multiplyScalar(.5)),a.setMatrixAt(u,l.multiplyMatrices(e,h.matrixWorld)),h.removeFromParent()}),a.castShadow=s.castShadow,a.receiveShadow=s.receiveShadow,i.add(a)}if(i===je){let n=[];i.traverse(s=>{s.isGroup&&s!==je&&n.push(s)});for(let s of n.reverse())s.children.length||s.removeFromParent()}}function Py(){let i=new Zi,e=Ue(0,0,0,i);i.background=new Le(13555678);let t=new gs({color:11647940}),n=new gs({color:15068143}),s=new gs({color:2435634}),r=new gs({color:5462371}),o=new Pt({color:15930165}),a=new Pt({color:16777215});i.add(new $i(16186111,12109797,1.98));let l=new Qi(16775930,1.94);l.position.set(-3,8,5),i.add(l);let c=(f,m,x,g,p,b,y,_=0)=>{let T=z(f,m,x,g,p,b,y,e);return T.rotation.z=_,T},h=(f,m,x,g,p,b)=>{let y=Ot(1536,Math.round(1536*p/g),b);ft(new fn(g,p),new Pt({map:y,transparent:!0}),f,m,x,e)};c(0,1,-16.1,46,22,.4,r);for(let f=-6;f<=6;f++){let m=f*3.48;c(m,2,-15.91,3.456,16,.32,t);for(let x=0;x<7;x++)c(m-1.39+x*.18,5.26,-15.725,.093,.35,.04,r,-.39);c(m,-3.53,-15.55,3.455,2.18,.58,s),c(m,-2.44,-15.21,3.46,.078,.07,o),c(m,-4.27,-15.13,3.43,.042,.13,a)}for(let f of[-1,1]){for(let m of[8,14])c(f*m,1.02,-15.05,1.24,14,1.54,s,-f*.39),c(f*m,1.02,-14.23,.87,14,.16,n,-f*.39),c(f*(m+.34),1.02,-14.12,.095,14,.1,o,-f*.39);c(16*f,1,0,.6,16,32,s);for(let m=0;m<8;m++)c(15.57*f,1,m*4-14,.5,16,3.91,t),c(15.24*f,1,m*4-14,.2,16,.29,a),c(15.15*f,-2.35,m*4-14,.11,.13,4,o)}c(0,1,-15.64,13.3,7.87,.25,n),h(0,1,-15.48,13.27,7.86,(f,m,x)=>{let g=f.createLinearGradient(0,0,0,x);g.addColorStop(0,"#b6c1c9"),g.addColorStop(.45,"#e2e7ea"),g.addColorStop(1,"#9ca8b5"),f.fillStyle=g,f.fillRect(0,0,m,x),f.fillStyle="#56616d44";for(let p=0;p<m;p+=m/6)f.fillRect(p,0,2,x);for(let p=0;p<x;p+=x/4)f.fillRect(0,p,m,2);mn(f,768,370,500,"#283039"),f.fillStyle="#283039",f.font="italic 900 52px Arial",f.textAlign="center",f.letterSpacing="9px",f.fillText("REPUBLIC OF GAMERS",768,608)});for(let f of[-1,1])h(f*11.15,1.8,-15.52,3.3,3,(m,x,g)=>{m.fillStyle="#414b55",m.textAlign="center",m.font="italic 900 880px Arial",m.fillText("07",x/2,g*.68),m.fillStyle="#f81335",m.fillRect(288,g*.78,x-576,38)});for(let f=0;f<9;f++){let m=f*3.8-14;c(0,7.5,m,33,.34,3.77,s),c(0,7.22,m,24,.4,1.24,r),c(0,6.96,m,19,.12,.48,a);for(let x of[-1,1])c(x*11,6.84,m,2.8,.12,.12,o)}let u=Ot(2048,2048,(f,m,x)=>{f.fillStyle="#818e9b",f.fillRect(0,0,m,x);for(let g=0;g<m;g+=128)for(let p=0;p<x;p+=128)f.fillStyle="#b6c1ca",f.fillRect(g+1,p+1,127,127),f.fillStyle="#e2e7ec",f.fillRect(g+1,p+1,126,1),f.fillStyle="#586572",f.fillRect(g+6,p+6,2,2);for(let g of[-1,1]){f.fillStyle="#f21d38",f.fillRect(1024+g*460,0,9,2048),f.fillStyle="#343f4b",f.fillRect(1024+g*488,0,25,2048);for(let p=0;p<2048;p+=32)f.fillRect(1024+g*372,p,30,6)}ir(f,1024,565,313,"#3d4957")}),d=ft(new fn(32,32),new Pt({map:u}),0,-4.52,0,e);return d.rotation.x=-ge/2,An(e),i}function sm(i,e){let t=H("scope"),n=Py(),s=new Qt(57,16/9,.04,70),r=new Ms({canvas:t,antialias:!De,powerPreference:"high-performance",alpha:!1}),o=new va,a=new ae,l=H("reticle"),c=Ot(128,128,q=>{let he=q.createRadialGradient(64,64,0,64,64,64);he.addColorStop(0,"#031027ba"),he.addColorStop(1,"#06122600"),q.fillStyle=he,q.fillRect(0,0,128,128)}),h=new Pt({map:c,transparent:!0,depthWrite:!1}),u=new pa({color:53247,emissive:13396,specular:14352383,shininess:28}),d=new mi(1,48,32),f=new fn(2.6,2.6),m=Array.from({length:5},()=>{let q=ft(d,u,0,0,0,n);return q.userData.shadow=ft(f,h,0,-4.507,0,n),q.userData.shadow.rotation.x=-ge/2,q}),x=new xt,g=new Float32Array(84);x.setAttribute("position",new en(g,3));let p=new Hs(x,new zr({color:48616,size:.075}));p.frustumCulled=!1,n.add(p);let b=[[-.57,.17],[-.27,-.43],[0,0],[.29,.43],[.59,-.21]],y,_,T,E,I="off",R,S,v,P,N=de(),G,Y,W=Math.tan(57*ge/360);function X(q,he,we){let Ce=7.5+Math.random()*4.8;if(he===void 0)for(let Ke=0;Ke<60&&(he=(Math.random()-.5)*1.42,we=(Math.random()-.5)*1.06,!m.every(Tt=>Math.hypot((he-Tt.userData.x)*16/9,we-Tt.userData.y)>.37));Ke++);q.userData.x=he,q.userData.y=we,q.position.set(he*Ce*W*16/9,we*Ce*W,-Ce),q.scale.setScalar(Ce*W*((De?.127:.099)+Math.random()*.026)),q.userData.shadow.position.set(q.position.x,-4.507,-Ce)}function ee(q=0,he=0){a.set(q,he),l.style.left=50+50*q+"%",l.style.top=50-50*he+"%"}function U(){H("countHits").textContent=String(y).padStart(2,"0"),H("accuracy").textContent=(_?Math.round(100*y/_):0)+"%",H("combo").textContent="×"+T,H("meter").style.transform="scaleX("+Math.min(1,y/15)+")"}function pe(q){H("rangeMsg").hidden=!q,H("rangeMsg").textContent=q}function xe(){I="ready",y=_=T=E=R=S=P=0,l.dataset.hit="",v=30,Y=!0,m.forEach((q,he)=>X(q,...b[he])),ee(),U(),H("clock").textContent="0:30",H("rangeResult").hidden=!0,l.hidden=!1,pe("点蓝球开始 · 30 秒命中 15 球")}function Ne(){I="end",document.exitPointerLock?.(),l.hidden=!0,H("rangeResult").hidden=!1,H("verdict").textContent=y>=15?"挑战完成":"时间到",H("record").textContent="命中 "+y+"　精准度 "+H("accuracy").textContent+"　最高连击 "+E,y>=15?i():e(146,.25)}function Qe(){I==="live"&&(I="pause",pe("点击继续"),ee())}document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===t?ee():G&&Qe(),G=document.pointerLockElement===t}),window.addEventListener("blur",Qe);function ct(q){let he=Bi(t),we=In(q);ee((we.x-he.left)/he.width*2-1,1-(we.y-he.top)/he.height*2)}let wt=hn.clamp;t.onmousemove=q=>{if(I!=="end"){if(document.pointerLockElement!==t){ct(q);return}I==="live"&&(R=wt(R-q.movementX*.00177,-.675,.675),S=wt(S-q.movementY*.00177,-.35,.35),Y=!0)}};function nt(){s.rotation.set(S,R,0,"YXZ"),s.updateMatrixWorld()}t.onpointerdown=q=>{if(q.button!==0||I==="off"||I==="end")return;let he=document.pointerLockElement===t;if(he||ct(q),I!=="live"){let Ce=I==="pause";if(I="live",pe(""),q.pointerType==="mouse"&&!he)try{t.requestPointerLock?.()?.catch(()=>{})}catch{}if(Ce)return}nt(),n.updateMatrixWorld(),o.setFromCamera(a,s);let we=o.intersectObjects(m,!1)[0]?.object;_++,we?(y++,T++,E=Math.max(E,T),N.copy(we.position),P=.21,X(we),Y=!0,e(680+Math.min(T,15)*31,.096),e(1180,.055,.02)):(T=0,e(125,.074)),l.dataset.hit=we?"yes":"no",l.animate([{transform:"translate(-50%,-50%) scale(1.55)"},{transform:"translate(-50%,-50%) scale(1)"}],{duration:124}),U()},H("retryAim").onclick=xe;function Q(q){if(I==="live"){v=Math.max(0,v-q);let he="0:"+String(Math.ceil(v)).padStart(2,"0");H("clock").textContent!==he&&(H("clock").textContent=he),v<=0&&Ne()}if(!(!Y&&P<=0)){if(Y=!1,p.visible=P>0,P>0){let he=(.21-P)*6;for(let we=0;we<28;we++){let Ce=we*2.399,Ke=we/14-1,Tt=Math.sqrt(1-Ke*Ke)*(.52+he);g[we*3]=N.x+Math.cos(Ce)*Tt,g[we*3+1]=N.y+Math.sin(Ce)*Tt,g[we*3+2]=N.z+Ke*he}x.attributes.position.needsUpdate=!0,p.material.size=.45*P,P=Math.max(0,P-q),Y=!0}nt(),r.render(n,s)}}return{reset:xe,frame:Q,resize(q){let he=Math.min(De?1024:2208,Math.round(q*devicePixelRatio));r.setSize(he,Math.round(he*9/16),!1),Y=!0},close(){I="off",document.exitPointerLock?.(),G=!1},get state(){return{hits:y,shots:_,phase:I,remaining:v,balls:m,camera:s}}}}function Qr(i){return e=>{let t=0;for(;t<i.length-2&&i[t+1][0]<e;)t++;let[n,s,r,o]=[i[Math.max(0,t-1)],i[t],i[t+1],i[Math.min(t+2,i.length-1)]],a=r[0]-s[0],l=hn.clamp((e-s[0])/a,0,1);return s[1]+(r[1]-s[1])*l*l*(3-2*l)+a*l*(1-l)*((1-l)*(r[1]-n[1])/(r[0]-n[0])-l*(o[1]-s[1])/(o[0]-s[0]))}}var Ly=Qr([[42,147],[44,116],[51,87],[63,63],[80,48],[99,43],[137,44],[203,49],[255,48],[320,43],[383,39],[430,40],[468,47],[503,64],[530,91],[550,123],[558,145],[561,166]]),Dy=Qr([[42,173],[45,192],[51,215],[63,253],[80,278],[98,288],[129,290],[203,288],[250,292],[316,304],[377,312],[410,312],[449,306],[489,290],[521,264],[544,229],[558,194],[561,166]]),Uy=Qr([[177,758],[183,737],[204,715],[267,675],[353,630],[458,583],[572,544],[663,524],[751,517],[835,523],[915,542],[1007,582],[1098,640],[1163,698],[1220,765],[1263,826]]),Fy=Qr([[177,760],[199,765],[245,769],[261,757],[299,711],[369,668],[460,626],[554,597],[659,576],[770,571],[919,589],[1050,640],[1150,711],[1224,780],[1263,828]]),Ny=Qr([[177,760],[186,781],[213,828],[249,881],[272,895],[347,902],[759,902],[940,900],[1084,886],[1190,860],[1242,841],[1263,826]]),Oy=Qr([[177,760],[244,872],[282,904],[370,914],[790,915],[1e3,917],[1130,909],[1198,896],[1263,826]]),om=i=>42+(i-177)*519/1086;function lh(i){let e=om(i),t=Ly(e),n=Dy(e),s=(t+n-332)*1.046,r=(n-t)*1.046,o=Uy(i),a=Math.max(o,Ny(i)),l=Math.min(a,Math.max(o,Fy(i)));return{x:s,w:r,high:o,low:a,edge:l}}function rm(i,e){let{x:t,w:n,high:s,edge:r}=lh(i);return de(t+n*Math.sin(e),917-(s+(r-s)*(1-Math.cos(e))**1.3),i-720)}function Pa(i,e){let{x:t,w:n,low:s,edge:r}=lh(i),o=hn.clamp((e-r)/(s-r||1),0,1),a=.094+.065*Math.exp(-(((i-593)/228)**2));return t-n*(1-a*o**1.75)}function oh(i,e,t,n,s,r){De&&(e=Math.max(8,Math.round(e*.48)),t=Math.max(8,Math.round(t*.48)));let o=[],a=[],l=[];for(let h=0;h<=t;h++)for(let u=0;u<=e;u++){let d=u/e,f=.5-.5*Math.cos(ge*h/t),m=n(d,f);o.push(m.x,m.y,m.z),a.push(...r?r(m):[d,1-f]);let x=h*(e+1)+u;u<e&&h<t&&l.push(x,x+e+1,x+1,x+1,x+e+1,x+e+2)}let c=new xt;return c.setAttribute("position",new Xe(o,3)),c.setAttribute("uv",new Xe(a,2)),c.setIndex(l),c.computeVertexNormals(),ft(c,s,0,0,0,i)}var ah;function By(){if(ah)return ah;let i=t=>Ot(1312,2304,n=>{n.scale(4,4),n.fillStyle=t?"#ccc":"#c72f30",n.fillRect(0,0,328,576),n.lineCap="round",n.lineJoin="round";let s=new Path2D("M149 41 L149 236 Q112 245 70 264 Q65 265 64 260 Q49 153 47 81 M185 41 L185 230 Q222 242 259 263 Q264 265 265 259 Q287 134 285 90 M149 89 L185 89 M149 177 L185 180");for(let[r,o]of[[3.7,t?"#f3f3f3":"#de4c43"],[2.28,t?"#262626":"#501014"],[1.1,t?"#050505":"#28080a"]])n.strokeStyle=o,n.lineWidth=r,n.stroke(s);n.fillStyle=t?"#111":"#1a1013",n.fillRect(149,89,36,90),t||mn(n,161,471,114,"#1a1014")}),e=i(!0);return e.colorSpace=$n,ah=new Ut({map:i(!1),roughness:.49,metalness:.055,bumpMap:e,bumpScale:.0022,side:Vt}),ah}function df(i){let e=new Ut({color:12461094,roughness:.48,metalness:.055,side:Vt}),t=new Ut({color:1315606,roughness:.56,metalness:.15,side:Vt}),n=new Ut({color:11014167,roughness:.31,metalness:.44});oh(i,104,166,(o,a)=>rm(177+1086*a,ge*(o-.5)),By(),o=>[(o.x/2.092+166)/328,1-om(o.z+720)/576]);for(let o of[-1,1]){oh(i,34,162,(l,c)=>{let h=177+c*1086,{x:u,w:d,edge:f,low:m}=lh(h),x=f+l*(m-f);return de(u+o*(u-Pa(h,x)),917-x,h-720)},e),oh(i,15,160,(l,c)=>{let h=177+c*1086,{x:u,low:d}=lh(h),f=d+Math.max(0,Oy(h)-d)*Math.sin(l*1.571);return de(u+o*(u-Pa(h,d))*(1-.07*l-.93*l**7),917-f,h-720)},t);let a=new pi(Array.from({length:20},(l,c)=>rm(178+c*108/19,o*ge/2)));ft(new Ki(a,28,3.8,7,!1),3868940,0,0,0,i)}for(let o of["M510 673 Q564 652 657 645 L658 706 Q607 708 554 721 Q538 724 527 710 L507 683 Q504 676 510 673Z","M697 645 Q769 646 834 664 Q844 669 839 680 Q827 716 789 714 Q749 708 697 706Z"]){let a=o.match(/-?\d+/g).map(Number),l=0,c=new sn;for(let d of o.match(/[MLQZ]/g))d==="Q"?c.quadraticCurveTo(...a.slice(l,l+=4)):d==="Z"?c.closePath():c[d==="M"?"moveTo":"lineTo"](...a.slice(l,l+=2));let h=new Zn(c,{depth:12,bevelThickness:4,bevelSize:3,bevelSegments:4,curveSegments:18}),u=h.attributes.position;for(let d=0;d<u.count;d++){let f=u.getX(d),m=u.getY(d);u.setXYZ(d,Pa(f,m)-u.getZ(d),917-m,f-720)}for(let d=0;d<u.count;d+=3){let f=de().fromBufferAttribute(u,d);u.setXYZ(d,u.getX(d+2),u.getY(d+2),u.getZ(d+2)),u.setXYZ(d+2,f.x,f.y,f.z)}h.computeVertexNormals(),ft(h,t,0,0,0,i)}pn(Pa(476,712)-1,205,-244,2,4,8,10991571,i);let s=Ot(480,148,o=>ir(o,240,74,466,"#110e12")),r=new Pt({map:s,transparent:!0,side:Vt,alphaTest:.25});oh(i,28,10,(o,a)=>{let l=378+104*o,c=858+a*31;return de(Pa(l,c)-.8,917-c,l-720)},r),Me(0,241,-322,90,61,n,i,72).rotation.z=ge/2,Me(0,241,-322,94,49,t,i,96).rotation.z=ge/2;for(let o=0;o<98;o++){let a=St*o/98;z(0,241+94*Math.cos(a),-322+94*Math.sin(a),48,2.8,3.27,2565162,i).rotation.x=a}}function pf(){let i=Ue(29.4,0,19.2,je);i.rotation.y=-.86,Me(0,.21,0,2.49,.42,ut,i,64),yt(0,.43,0,2.23,.035,lt,i,!0),Me(0,.5,0,1.83,.16,qe,i,64);let e=Ue(0,2.92,-.61,i);e.rotation.x=1.33,e.scale.setScalar(.00475),df(e)}var ch=[null,"./assets/atlas-1.5e8c1f0ce259.webp","./assets/atlas-2.70ea569d1f5a.webp","./assets/atlas-3.440fc75e8cf4.webp","./assets/atlas-4.f89c85f22810.webp","./assets/atlas-5.e497cfe31c20.webp","./assets/atlas-6.758582305ae7.webp","./assets/atlas-7.3189122c46de.webp","./assets/atlas-8.129c141dbcdd.webp","./assets/atlas-9.c4e9689fb21f.webp","./assets/atlas-10.d55cfb4edf7c.webp","./assets/atlas-11.1cc6fd1a3144.webp","./assets/atlas-12.97b8d717fb0b.webp","./assets/atlas-13.5679c5b0ea5d.webp","./assets/atlas-14.a906c107f069.webp","./assets/atlas-15.33cd2de272a7.webp","./assets/atlas-16.56f739b7985f.webp","./assets/atlas-17.c5a66245a94a.webp","./assets/atlas-18.ee28ab95d9ac.webp","./assets/atlas-19.5929bc976e1b.webp","./assets/atlas-20.666059bad207.webp","./assets/atlas-21.e5f1ebfd2146.webp","./assets/atlas-22.20d81bbaa19d.webp"];var ky=new ga,mf={};function Vy(i){if(!mf[i]){let e=ky.load(ch[i]);e.colorSpace=un,e.anisotropy=4,mf[i]=new Pt({map:e,alphaTest:.2})}return mf[i]}function am(i,e,t,n,s,r,o,a,l){let c=new fn(o,a),h=c.attributes.uv;for(let u=0;u<4;u++)h.setXY(u,t[u*2]/e,1-t[u*2+1]/e);return ft(c,Vy(i),n,s,r,l)}function eo(i,e,t,n,s,r,...o){return am(i,e,[t,n,s,n,t,r,s,r],...o)}function lm(i){z(0,.64,3,21.2,1.26,10.75,qe,i),z(0,1.74,3,22.2,1.27,11.1,2500403,i,!0);for(let t=0;t<96;t++){let n=new Le().setHSL(.6+t*.0034,.97,.61).getHexString();z((t-47.5)*.228,1.32,8.54,.23,.115,.07,"!"+n,i)}z(0,2.36,3,22,.12,10.95,2697522,i);for(let t=0;t<16;t++)for(let n=0;n<5;n++){let s=(t-7.5)*1.18,r=n*1.18-.74;z(s,2.44,r,1.15,.12,1.14,[jt,lt,nr,jn][Math.floor(t/4)],i),z(s,2.55,r,1.09,.16,1.08,qe,i,!0);let a=["1234567890-=","QWERTYUIOP[]","ASDFGHJKL","ZXCVBNM"][n]?.[t-1];a&&(gt(a,s,2.638,r,.48,.48,i,0,["#78caff","#ff596c","#f9bb51","#bd7fff"][Math.floor(t/4)]).rotation.x=-ge/2)}eo(1,3200,1090,2281,2100,2480,0,2.44,6.5,7.6,2.8,i).rotation.x=-ge/2;let e=Ue(0,2.6,-2,i);e.rotation.x=-.078;for(let t of[-1,1])Me(9.72*t,2.58,-2,.45,.8,ut,i).rotation.z=ge/2;z(0,7.39,0,22.12,14.78,.48,1513246,e),eo(1,3200,611,620,2589,1950,0,7.39,.25,22,14.73,e),am(4,3200,[713,757,2354,646,1095,2180,2788,1860],0,7.39,-.25,22,14.72,e).rotation.y=ge,z(0,16.13,0,12.45,3.38,.56,qe,e,!0),gt("ROG",0,16.16,.31,11.55,3.09,e);for(let t of[-1,1]){z(8.53*t,15.97,0,4.5,.2,.31,lt,e);for(let n=0;n<3;n++)z(t*(7.24+n*1.22),16.56,0,.74,.65,.35,ln,e).rotation.z=-.48}gt("S T R I X    //    S C A R    1 8",0,.7,8.39,8.3,.68,i)}function cm(i){let e=Ue(0,2.68,0,i);e.rotation.x=-.39,z(0,0,0,6.15,3.67,.28,3421766,e,!0),eo(12,1440,80,339,1360,1100,0,0,.15,6,3.57,e);for(let[t,n,s]of[[1,12,0],[2,12,31],[3,10,47],[4,10,78]])for(let r=0;r<n;r++){let o=168+s+r*64,a=446+(t-1)*64;if(o>899)continue;let l=(o+29-720)*6/1280,c=(719-a-29)*6/1280;z(l,c,.184,.27,.27,.078,qe,e),eo(12,1440,o,a,o+57,a+57,l,c,.225,.265,.265,e)}Me(3.08,1.51,0,.145,.24,5592424,e).rotation.z=ge/2}var Pi=new Ut({color:3618619,roughness:.43,metalness:.36}),yi=new Ut({color:1908001,roughness:.53,metalness:.14}),Da=new Ut({color:4605516,roughness:.27,metalness:.6});function vi(i,e,t,n,s,r=0,o=0,a=0){return ft(new Zn(i,{depth:e,bevelSegments:De?2:4,bevelSize:t,bevelThickness:t,curveSegments:De?18:100}),n,r,o,a,s)}var sr=i=>new sn(i.map(([e,t])=>new ae(e,t)));function uh(i){let e=sr([[-3.408,-1.97],[-3.435,-1.944],[-3.435,1.944],[-3.408,1.97],[3.408,1.97],[3.435,1.944],[3.435,-1.944],[3.408,-1.97]]);vi(e,.075,.019,yi,i,0,3.76,.082),eo(19,732,31,139,703,517,0,3.79,.182,6.72,3.78,i),z(0,1.83,.185,6.88,.112,.02,Pi,i),vi(sr([[-.319,1.78],[.319,1.78],[.205,1.637],[-.205,1.637]]),.096,.014,yi,i,0,0,.109),gt("@",0,1.707,.228,.239,.119,i,0,"#c41c24");let t=sr([[-2.86,-1.62],[-2.86,1.32],[-1.96,1.49],[-1.77,1.39],[1.77,1.39],[1.96,1.49],[2.86,1.32],[2.86,-1.62],[2.27,-1.92],[-2.27,-1.92]]);vi(t,.26,.065,Pi,i,0,3.76,-.242);let n=sr([[-2.8,-1.2],[-2.8,1.3],[-1.94,1.456],[-1.7,1.29],[1.7,1.29],[1.94,1.456],[2.8,1.3],[2.8,-1.2],[2.08,-1.32],[1.88,-1.2],[-1.88,-1.2],[-2.08,-1.32]]);vi(n,.041,.023,yi,i,0,3.76,-.37),dt(de(1.94,5.19,-.406),de(-2.04,2.46,-.406),.023,Da,i,10),gt("@",-1.666,4.06,-.408,1.94,1.03,i,ge,"#c4c4c6"),gt("REPUBLIC OF GAMERS",2.15,2.8,-.41,.89,.077,i,ge,"#505057");for(let o of[-1,1]){for(let a=0;a<11;a++)z(o*(1.94+a*.044),2.422-a*.034,-.307,.027,.207,.018,592138,i).rotation.z=.68*o;for(let a=0;a<26;a++)z(o*(.091+a*.061),5.132,-.149,.041,.06,.176,460554,i)}Me(0,3.79,-.516,.54,.256,qe,i,48).rotation.x=ge/2;let s=sr([[-.39,.13],[-.344,4.47],[-.278,4.55],[.278,4.55],[.344,4.47],[.39,.13]]);s.holes.push(sr([[-.169,.741],[.169,.741],[.169,1.322],[-.169,1.322]])),vi(s,.306,.03,Pi,i,0,0,-.921),z(0,2.944,-.963,.443,3.099,.03,yi,i),gt("@",0,4.191,-.984,.258,.136,i,ge);for(let o=0;o<3;o++)gt("ROG"[o],0,3.813-o*.202,-.982,.153,.129,i,ge);let r=sr([[-1.1,1.04],[1.1,1.04],[1.334,.72],[1.134,-.913],[-1.134,-.913],[-1.334,.72]]);vi(r,.07,.027,Pi,i,0,.049,-.31).rotation.x=-ge/2;for(let o of[-1.04,1.04])z(o,.018,-.31,.16,.035,1.79,1052692,i)}var hh=Ot(512,512,i=>{i.fillStyle="#888",i.fillRect(0,0,512,512);for(let e=0;e<512;e+=3)i.strokeStyle="#464646",i.beginPath(),i.moveTo(0,e),i.lineTo(512,e),i.stroke()});hh.colorSpace=$n;hh.wrapS=hh.wrapT=Ei;var hm=new Ut({color:2236711,metalness:.045,roughness:.68,bumpMap:hh,bumpScale:.0045}),um=new Ut({color:1184278,roughness:.8});function La(){let i=new sn;return i.moveTo(0,1.15),i.bezierCurveTo(.325,1.15,.884,.077,.972,-.443),i.bezierCurveTo(1.053,-.906,.551,-.931,0,-.939),i.bezierCurveTo(-.551,-.931,-1.053,-.906,-.972,-.443),i.bezierCurveTo(-.884,.077,-.325,1.15,0,1.15),i}var Hy=Ot(768,768,i=>{i.fillStyle="#202027",i.fillRect(0,0,768,768),i.lineWidth=2.65,i.strokeStyle="#0d0e13";for(let n=-768;n<768;n+=6)i.beginPath(),i.moveTo(n,768),i.lineTo(n+768,0),i.stroke();let e=i.createLinearGradient(0,0,142,743);e.addColorStop(0,"#ffc06b"),e.addColorStop(.42,"#ff638c"),e.addColorStop(.72,"#f336ef"),e.addColorStop(1,"#9c51ff");let t=new Path2D;for(let n of La().getPoints(120))t.lineTo(384+n.x*302,384-n.y*302);t.closePath(),i.shadowBlur=39,i.shadowColor="#ff62be",i.lineWidth=16,i.strokeStyle=e,i.stroke(t),i.lineWidth=6.5,i.strokeStyle="#fff6e4",i.stroke(t),i.shadowBlur=21,i.shadowColor="#fd20be",mn(i,377,510,237,"#ff98f4"),mn(i,377,510,229,"#fff6ff")}),Gy=new Pt({map:Hy,color:new Le(1.08,1.08,1.08)});function Wy(i){let e=Ue(0,0,0,i);e.scale.set(1.32,1.235,1),vi(La(),.49,.178,yi,e,0,0,-.207);let t=Ue(0,0,0,i);t.scale.set(1.217,1.18,1),vi(La(),.153,.137,Pi,t,0,0,.332),vi(La(),.07,.071,yi,i,0,0,.529);let n=new fa(La(),48),s=n.attributes.uv;for(let l=0;l<s.count;l++)s.setXY(l,s.getX(l)/2.4+.5,s.getY(l)/2.4+.5);ft(n,Gy,0,0,.677,i).scale.setScalar(1.063),ft(new Xs(1.015,.358,44,112),hm,0,.02,-.621,i).scale.set(.875,1.105,1.13),pn(0,.036,-.535,.833,1.065,.126,um,i);for(let l=-17;l<=17;l++){let c=l*.039;z(c,.03,-.671,.011,Math.sqrt(1-(c/.72)**2)*1.85,.018,yi,i)}for(let l=0;l<3;l++)yt(0,0,-.671-l*.048,1.36-l*.009,.013,Pi,i,!1,90).scale.set(.88,1.1,1);let a=new sn;a.moveTo(-1.417,.05),a.bezierCurveTo(-1.34,2.06,1.34,2.06,1.417,.05),a.lineTo(1.286,.052),a.bezierCurveTo(1.21,1.88,-1.21,1.88,-1.286,.052),vi(a,.327,.025,Pi,i,0,0,-.301);for(let l of[-1,1])Me(l*1.325,.046,-.146,.163,.19,Da,i).rotation.z=ge/2;for(let l=0;l<4;l++)z((l-1.5)*.21,-1.301,-.07,.134,.074,.12,qe,i,!0)}function gf(i,e,t,n,s,r,o){let a=new sn;a.absarc(0,0,e,t,n,!1),a.absarc(0,0,e-s,n,t,!0),a.closePath(),vi(a,r,.037,o,i,0,0,-r*.5)}function xf(i){let e=Ue(0,3.82,0,i);e.scale.y=1.12,gf(e,2.22,-.087,ge+.087,.101,.976,Pi),gf(e,2.068,-.046,ge+.046,.205,.872,hm);for(let s of[-1,1]){let r=s===1?.655:ge-.655;gf(e,2.23,r-.048,r+.048,.382,.984,Da);let o=Ue(1.989*s,0,0,i);Me(2.006*s,3.417,0,.141,.77,Da,i,32),Me(2.006*s,3.419,0,.153,.04,yi,i,32),z(2.013*s,3.797,0,.405,.508,1.012,yi,i,!0);let a=Ue(0,1.656,0,o);a.rotation.z=-s*.212,a.rotateY(s*(ge/2-.063)),a.scale.setScalar(.995),Wy(a)}let t=new pi([de(2.08,1.03,1.01),de(2.058,.683,1.518),de(1.962,.21,2.47),de(1.853,-.243,3.422),de(1.717,-.659,4.32)]);ft(new Ki(t,60,.052,16,!1),yi,0,0,0,i),dt(t.getPoint(0),t.getPoint(.21),.103,Pi,i,24);let n=Ue(...t.getPoint(1).toArray(),i);n.quaternion.setFromUnitVectors(de(0,1,0),t.getTangent(1)),Me(0,-.012,0,.109,.172,yi,n,32),Me(0,.017,0,.142,.05,lt,n,32),ft(new Qo(.298,.416,10,32),um,0,.543,0,n)}function fm(i){let e=Ue(-18,1.96,11.81,je);e.scale.setScalar(1.14),e.rotation.y=1.03,xf(e),Me(-18,.16,12.5,4.04,.32,qe,je,72),yt(-18,.324,12.5,3.92,.038,jt,je,!0),Me(-18,1.15,11.81,.126,1.68,Da,je),z(-18,1.992,11.81,5.1,.146,1.26,Pi,je,!0).rotation.y=1.03;for(let t=0;t<17;t++){let n=z(-20.28+t*.287,0,10.48,.21,1,.21,[jt,nr,lt][t%3],Ue());i.push((s,r)=>{n.scale.y=.31+(.5+.5*Math.sin(t*.7+s*5))*(r===9?4:1.33),n.position.y=n.scale.y/2})}}function dm(i){let e=new Ms({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"}),t=new Zi,n=new ji(-4,4,4,-4,.1,32),s=new Map,r,o;function a(d){if(!s.has(d)){let f=Ue(0,0,0,t);d===2&&(f.position.y=-.95,f.scale.setScalar(.005),df(f)),d===4&&(f.position.set(0,-2.61,-1.09),xf(f)),d===5&&(f.position.y=-2.88,uh(f)),An(f),s.set(d,f)}r&&(r.visible=!1),r=s.get(d),r.visible=!0,o=d}t.add(new $i(16775926,16769247,1.04));for(let[d,f,m,x]of[[-6,7,-4,2.52],[4,3,2,1.08],[-1,1,7,.34]]){let g=new Qi(16777215,x);g.position.set(d,f,m),t.add(g)}let l=-.93,c=.76,h;function u(){if(!i.clientWidth)return;let d=i.clientWidth,f=i.clientHeight,m=o===4?Math.max(4.38,5.48*f/d):o===5?Math.max(3.23+2.18*Math.abs(Math.sin(c)*Math.sin(l)),3.78*f/d):Math.max(1.12+2.13*Math.abs(Math.sin(c)),(1.79+Math.abs(Math.sin(l))*1.45)*f/d,2.78*Math.abs(Math.cos(l))*Math.cos(c)),x=Math.min(2,window.devicePixelRatio||1);e.getPixelRatio()!==x&&e.setPixelRatio(x),(i.width!==Math.floor(d*x)||i.height!==Math.floor(f*x))&&e.setSize(d,f,!1),Object.assign(n,{top:m,bottom:-m,left:-m*d/f,right:m*d/f}),n.updateProjectionMatrix(),n.position.set(Math.sin(l)*Math.cos(c),Math.sin(c),Math.cos(l)*Math.cos(c)).multiplyScalar(12),n.up.set(0,1,0),n.lookAt(0,0,0),e.render(t,n)}return i.onpointerdown=d=>{let f=In(d);h=[f.x,f.y,l,c],i.setPointerCapture(d.pointerId)},i.onpointermove=d=>{if(h){let f=In(d);l=h[2]-(f.x-h[0])*.009,c=hn.clamp(h[3]+(f.y-h[1])*.009,-1.56,1.57079),u()}},i.onlostpointercapture=()=>h=null,new ResizeObserver(u).observe(i),(d,f)=>{a(d),[l,c]={2:[[-.665,.708],[0,1.57079],[-ge/2,0]],4:[[-1.091,.048],[1.34,.055],[0,.075]],5:[[0,.108],[ge,.108],[-.89,.196]]}[d][f],u()}}var to=class i extends kt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Qt;let n=this,s=t.color!==void 0?new Le(t.color):new Le(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new si,u=new L,d=new L,f=new L,m=new _t,x=new L(0,0,-1),g=new Rt,p=new L,b=new L,y=new Rt,_=new _t,T=this.camera,E=new nn(r,o,{samples:c,type:bn}),I=new Dt({name:l.name!==void 0?l.name:"unspecified",uniforms:ts.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});I.uniforms.tDiffuse.value=E.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=_,this.material=I,this.onBeforeRender=function(R,S,v){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(v.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(v.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(f),b.subVectors(d,x),b.reflect(u).negate(),b.add(d),T.position.copy(p),T.up.set(0,1,0),T.up.applyMatrix4(m),T.up.reflect(u),T.lookAt(b),T.far=v.far,T.updateMatrixWorld(),T.projectionMatrix.copy(v.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(T.projectionMatrix),_.multiply(T.matrixWorldInverse),_.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(T.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=T.projectionMatrix;y.x=(Math.sign(g.x)+N.elements[8])/N.elements[0],y.y=(Math.sign(g.y)+N.elements[9])/N.elements[5],y.z=-1,y.w=(1+N.elements[10])/N.elements[14],g.multiplyScalar(2/g.dot(y)),N.elements[2]=g.x,N.elements[6]=g.y,N.elements[10]=g.z+1-a,N.elements[14]=g.w,n.visible=!1;let G=R.getRenderTarget(),Y=R.xr.enabled,W=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(E),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(S,T),R.xr.enabled=Y,R.shadowMap.autoUpdate=W,R.setRenderTarget(G);let X=v.viewport;X!==void 0&&R.state.viewport(X),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}};to.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var no={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Mi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Xy=new ji(-1,1,1,-1,0,1),_f=class extends xt{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}},qy=new _f,io=class{constructor(e){this._mesh=new kt(qy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var so=class extends Mi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ts.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new io(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ua=class extends Mi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},fh=class extends Mi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var dh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ae);this._width=n.width,this._height=n.height,t=new nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new so(no),this.copyPass.material.blending=gi,this.clock=new _a}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ua!==void 0&&(o instanceof Ua?n=!0:o instanceof fh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ph=class extends Mi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Le}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var pm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ro=class i extends Mi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new Le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new nn(r,o,{type:bn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new nn(r,o,{type:bn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new nn(r,o,{type:bn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=pm;this.highPassUniforms=ts.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ts.clone(no.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:no.vertexShader,fragmentShader:no.fragmentShader,blending:Dn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Le,this._oldClearAlpha=1,this._basic=new Pt,this._fsQuad=new io(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Dt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new Dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ro.BlurDirectionX=new ae(1,0);ro.BlurDirectionY=new ae(0,1);var Di={value:1},lo={value:0},bs={value:0},ws={value:0},mh=new $i,Li=new Qi;Li.position.set(-42,65,-47);Li.castShadow=!De;Object.assign(Li.shadow.camera,{left:-65,right:65,top:60,bottom:-60,near:1,far:195});Li.shadow.mapSize.set(3072,3072);Li.shadow.normalBias=.041;Li.shadow.bias=-19e-5;En.shadowMap.enabled=!De;En.shadowMap.type=lc;En.shadowMap.autoUpdate=!1;En.shadowMap.needsUpdate=!0;Zt.add(mh,Li);Zt.fog=new Yo(1979209,.013);function ns(i,e,t,n,s,r){if(De&&(i!==0&&t!==19||i===0&&t===20))return;let o=new xa(n,s,r);return Zt.add(o),o.position.set(i,e,t),o}ns(0,8,12,16715809,155,16);ns(-17,5,19,9731839,135,16);ns(24,5,19,16762796,76,19);ns(-31,5,3,16763264,79,10);ns(-28,10,-1,6474495,400,29);ns(0,7,-18,4899839,220,21);ns(6,5,31,16757365,32,14);ns(-6,5,31,16757365,32,14);ns(0,4,20,16429418,58,13);var Tf=Ot(1024,512,i=>{let e=i.createLinearGradient(0,0,0,512);["#394963","#96b7da","#38486b","#0b0d19","#232937"].forEach((t,n)=>e.addColorStop(n/4,t)),i.fillStyle=e,i.fillRect(0,0,1024,512);for(let t=0;t<130;t++){let n=ht()*1024,s=15+ht()*118;i.fillStyle=t%2?"#090b13":"#222831",i.fillRect(n,280-s,12+ht()*40,s),i.fillStyle=["#f8876f","#fd1925","#63bdf4","#f8fbff"][t%4],i.fillRect(n,280-s,1+ht()*4,s*.84)}for(let t=0;t<9;t++)i.fillStyle=t%3?"#edfaff":"#ff2947",i.fillRect(ht()*1024,110+ht()*90,68,13)});Tf.mapping=Js;Zt.environment=De?null:Tf;var gh=512,bf=new Uint8Array(gh*gh*4);for(let i=0;i<bf.length;i++)bf[i]=Math.floor(ht()*256);var Ss=new Or(bf,gh,gh);Ss.wrapS=Ss.wrapT=Ei;Ss.minFilter=Ss.magFilter=Wn;Ss.needsUpdate=!0;var ym=`
uniform float dusk,clock,day,water;
uniform sampler2D noiseMap;
float n(vec2 p){
 vec2 f=fract(p);return texture2D(noiseMap,(floor(p)+f*f*(3.-2.*f)+.5)/512.).r;
}
float fb(vec2 p){
 float v=0.,a=.53;
 for(int i=0;i<${De?3:5};i++){v+=a*n(p);p=mat2(1.62,1.24,-1.24,1.62)*p+3.27;a*=.49;}
 return v;
}`,Yy=new kt(new mi(304,48,24),new Dt({side:dn,depthWrite:!1,uniforms:{noiseMap:{value:Ss},clock:ws,dusk:Di,day:lo,water:bs},vertexShader:`varying vec3 dir;
 void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:ym+`
 varying vec3 dir;
 void main(){
 vec3 d=normalize(dir);
 float h=max(d.y,.001);
 vec2 q=d.xz/(h+.055)*2.2+vec2(clock*.009,2.);
 float vapor=fb(q+1.34*fb(q*.81))*.75+.25*fb(q*4.);
 float diff=length(d-normalize(vec3(-.19,.72,-1.)));
 float haze=exp(-3.5*h);
 vec3 night=mix(vec3(.002,.005,.016),vec3(.064,.123,.235),haze);
 vec3 afternoon=mix(vec3(.04,.185,.46),vec3(1.55,.84,.41),haze);
 vec3 sky=mix(afternoon,night,dusk);
 vec3 light=mix(vec3(1.8,.85,.39),vec3(.49,.78,1.),dusk);
 float density=smoothstep(.31,.78,vapor);
 sky*=1.-density*.76;
 sky+=light*(.025+.12*(1.-dusk))*density;
 sky+=light*(.006/(diff*diff+.008)+.3*exp(-diff*6.)+4.*(1.-smoothstep(.027,.028,diff)))*(1.-density*.97);
 if(day>.5){
 // Cumulus banks with a warm rim on their sunward side and a cool, denser base.
 vec2 uv=d.xz/(h+.135)*2.6+vec2(.012*clock,.0);
 float area=fb(uv*.65);
 vec2 layer=uv+area*.84;
 float edge=fb(layer*1.97)*.23+area*.77;
 float cover=smoothstep(.505-water*.175,.641,edge);
 vec3 air=mix(vec3(.018,.185,.545),vec3(.864,1.32,1.61),pow(1.-h,3.3));
 float rim=clamp(4.9*(edge-fb((uv+vec2(.105,.061))*.65)),.0,1.);
 vec3 fluff=mix(vec3(.545,.757,1.02),vec3(3.3,3.03,2.7),clamp(h*.68+rim+vapor*.36,0.,1.));
 sky=mix(air,fluff,cover);
 sky=mix(sky,vec3(.25,.365,.48)+edge*.33,water*.78);
 }
 sky=mix(mix(vec3(.49,.64,.77),vec3(.009,.022,.045),dusk),sky,smoothstep(.002,.12,d.y));
 gl_FragColor=vec4(sky,1.);
 }`}));Zt.add(Yy);function Zy(){let i=Ot(512,256,t=>mn(t,256,128,504,"white")),e=new Dt({uniforms:{noiseMap:{value:Ss},gate:{value:i},occlusion:{value:null},clock:ws,dusk:Di,day:lo,water:bs},vertexShader:`varying vec3 world;
  void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,fragmentShader:`varying vec3 world;
  uniform sampler2D noiseMap,gate,occlusion;
  uniform float dusk,clock,day,water;
  void main(){
   vec2 p=world.xz, tile=p/vec2(1.82,.91);
   tile.x+=mod(floor(tile.y),2.)*.5;
   vec2 d=abs(fract(tile)-.5);
   float seam=min((.5-d.x)*1.82,.5-d.y);
   float aa=max(fwidth(p.x),fwidth(p.y));
   float edge=(1.-smoothstep(.001,.009+aa*.26,seam))/(1.+aa*8.);
   vec3 grain=texture2D(noiseMap,p*.14).rgb;
   float n=texture2D(noiseMap,(floor(tile)+.5)/512.).r;
   float ao=texture2D(occlusion,p/118.+.5).r;
   float street=smoothstep(4.75,4.9,abs(p.x))*smoothstep(8.,9.,p.y);
   vec3 daylight=mix(vec3(.60,.60,.55),vec3(.29,.35,.37),street);
   vec3 ground=mix(daylight*mix(vec3(.76,.43,.28),vec3(1.),day),vec3(.026,.034,.048),dusk);
   ground*=.56+.39*n+.33*grain.r;
   float pool=smoothstep(.25,.75,texture2D(noiseMap,p*.0026).x);
   ground*=1.-water*(.27+.23*pool);
   float avenue=smoothstep(6.,11.,p.y)*(1.-smoothstep(42.,50.,p.y));
   float side=abs(p.x);
   float bulbs=exp(-abs(side-6.)*1.52)*(1.-smoothstep(.12,1.,abs(sin((p.y-12.)*.7854))));
   vec3 lit=vec3(.28,.12,.038)*bulbs+vec3(.29,.009,.011)*exp(-abs(side-5.55)*2.5);
   vec3 ray=world-cameraPosition;
   float t=(7.94-p.y)/min(ray.z,-.0001);
   vec2 uv=(vec2(p.x,0.)+ray.xy*vec2(1.,-1.)*t-vec2(0.,10.31))/vec2(11.,5.8)+.5;
   uv+=(grain.rg-.5)*vec2(.045,.13);
   float reflection=texture2D(gate,clamp(uv,0.,1.)).a*step(.01,t)*step(ray.z,-.01);
   lit+=vec3(.19,.008,.012)*reflection+vec3(.064,.006,.002)*exp(-abs(p.x)*.28-abs(p.y-10.)*.16);
   float ripple=sin((length(fract(p*1.47)-.5)-.51*fract(clock*.9+n))*67.);
   ground+=avenue*lit*(.5+grain.g*.72+pool*.43)*(dusk*.65+water*(.5+.09*ripple));
   ground+=vec3(.022,.031,.05)*water;
   gl_FragColor=vec4(ground*(1.-edge*.6)*mix(.32,1.,ao),1.);
  }`});return new kt(new fn(118,118),e)}var mm=to.ReflectorShader,co=De?Zy():new to(new fn(118,118),{textureWidth:960,textureHeight:576,clipBias:3e-4,multisample:0,shader:{uniforms:{...mm.uniforms,noiseMap:{value:null},occlusion:{value:null},dusk:Di,clock:ws,day:lo,water:bs},vertexShader:mm.vertexShader.replace("void main()","varying vec3 world; void main()").replace("vUv = textureMatrix","world=(modelMatrix*vec4(position,1.)).xyz;vUv = textureMatrix"),fragmentShader:ym+`
 varying vec4 vUv;varying vec3 world;
 uniform sampler2D tDiffuse,occlusion;
 void main(){
 vec2 p=world.xz;
 vec2 tile=p/vec2(1.82,.91);
 tile.x+=mod(floor(tile.y),2.)*.5;
 vec2 f=abs(fract(tile)-.5);
 float seam=min((.5-f.x)*1.82,.5-f.y);
 float aa=max(fwidth(p.x),fwidth(p.y));
 float edge=1.-smoothstep(.001,.009+aa*.28,seam);
 float bevel=smoothstep(.002,.014,seam)-smoothstep(.014,.024,seam);
 vec3 tex=texture2D(noiseMap,p*.21).rgb;
 float stone=fb(p*vec2(2.,6.))*.45+fb(p*37.)*.55;
 float ao=texture2D(occlusion,p/118.+.5).r;
 float variation=n(floor(tile));
 float lane=smoothstep(4.82,4.85,abs(p.x))*smoothstep(8.,9.,p.y);
 float trim=step(abs(abs(p.x)-4.39),.47)*smoothstep(8.,9.,p.y);
 vec3 quartz=mix(vec3(.65,.625,.56),vec3(.31,.345,.38),lane);
 quartz=mix(quartz,vec3(.155,.19,.23),trim);
 vec3 dry=mix(mix(vec3(.055,.064,.086),vec3(.024,.035,.048),dusk),quartz,day);
 if(day<.5 && dusk<.5)dry=quartz*vec3(.74,.42,.23);
 dry*=.35+.38*variation+stone*.74+.166*tex.r;
 dry*=1.-edge*.6/(1.+aa*11.);
 dry+=bevel*vec3(.073,.078,.086)*tex.y;
 dry*=mix(.32,1.,ao);
 if(water<.004 && dusk<.5){gl_FragColor=vec4(dry,1.);return;}
 float pool=smoothstep(.41,.65,fb(p*vec2(.81,1.42))+.09*stone);
 vec2 grain=tex.xy-.5;
 vec2 flow=vec2(n(p*vec2(18.,86.)),n(p*vec2(8.,31.)))-.5;
 float rough=mix(.036,.006,pool)*(.66+stone);
 vec2 off=(flow*.57+grain*.36+vec2(.03,variation-.5)*.16)*rough;
 off.y+=bevel*.008*(variation-.5);
 // Expanding raindrop rings break up the reflected light only on standing water.
 vec2 cell=floor(p*1.55);
 vec3 random=texture2D(noiseMap,(cell+.5)/512.).rgb;
 vec2 center=fract(p*1.55)-.5-(random.xy-.5)*.47;
 float radius=length(center);
 float age=fract(clock*1.24+random.z*8.);
 float ripple=sin((radius-.24*age)*115.)*exp(-1080.*pow(abs(radius-.24*age),2.))*(1.-age);
 off+=water*pool*ripple*center*.052*(1.-smoothstep(.04,.15,aa));
 vec2 uv=vUv.xy/vUv.w+off;
 vec3 r=texture2D(tDiffuse,uv).rgb*.28;
 for(int i=0;i<6;i++){
 float a=float(i)*2.4;
 r+=.12*texture2D(tDiffuse,uv+rough*vec2(cos(a)*.18,sin(a)*.46)*(.4+float(i)*.14)).rgb;
 }
 vec3 sight=normalize(cameraPosition-world);
 float fresnel=pow(1.-max(sight.y,0.),3.);
 vec3 base=mix(vec3(.155,.161,.167),vec3(.023,.031,.042),dusk)*(.39+variation*.28+stone*.52+tex.r*.18);
 vec3 col=base*(1.-pool*.52)+r*(.06+fresnel*.39+pool*.17)*(.49+stone);
 float rails=exp(-abs(abs(p.x)-5.55)*1.9)*smoothstep(8.,15.,p.y);
 col+=vec3(.41,.003,.005)*rails*(.27+stone);
 col+=vec3(.11,.02,.008)*exp(-length(vec2(p.x*.38,p.y-11.))*.36);
 col*=mix(.29,1.,ao);
 col*=1.-edge*.69/(1.+aa*11.);
 col+=bevel*vec3(.045,.052,.068)*tex.y;
 gl_FragColor=vec4(mix(dry+r*.067*dusk,col,water),1.);
 }`}});co.rotation.x=-ge/2;Object.assign(co.material.uniforms,{clock:ws,dusk:Di,day:lo,water:bs,noiseMap:{value:Ss}});Zt.add(co);var Jy=co.onBeforeRender;De||(co.onBeforeRender=function(...i){(bs.value>.003||Di.value)&&Jy.apply(this,i)});var Fa=new kt(new fn(118,118),new da({opacity:.55,color:1320258,depthWrite:!1}));Fa.rotation.x=-ge/2;Fa.position.y=.002;Fa.receiveShadow=!0;De||Zt.add(Fa);function Mm(i){let e=Ot(1536,1536,(t,n)=>{t.fillStyle="white",t.fillRect(0,0,n,n),t.translate(n/2,n/2),t.scale(n/118,-n/118);for(let[s,r,o,a]of i)t.fillStyle="#111",t.shadowColor="black",t.shadowBlur=18,t.fillRect(s-o+.28,r-a+.28,2*o-.56,2*a-.56)});co.material.uniforms.occlusion.value=e}var Ky=De?1152:2600,Sf=new Float32Array(Ky*6);for(let i=0;i<Sf.length;i+=6){let e=ht()*34-17,t=ht()*22,n=ht()*34-17;Sf.set([e,t,n,e+.026,t-.21,n+.012],i)}var bm=new xt;bm.setAttribute("position",new en(Sf,3));var Ef=new Jo(bm,new Dt({uniforms:{clock:ws},transparent:!0,depthWrite:!1,blending:Dn,vertexShader:`uniform float clock;varying float fade;
 void main(){
 vec3 p=position;
 float endPt=mod(float(gl_VertexID),2.);
 p.y=mod(p.y+.21*endPt-clock*9.,22.)-.21*endPt;
 p.x+=sin(clock*.65+p.z)*.6;
 fade=smoothstep(0.,3.,p.y)*(1.-smoothstep(7.,17.,length(p.xz)))*(.16+.84*endPt);
 gl_Position=projectionMatrix*viewMatrix*vec4(p+vec3(cameraPosition.x,0.,cameraPosition.z),1.);
 }`,fragmentShader:"varying float fade;void main(){gl_FragColor=vec4(.52,.73,1.,fade*.137);}"}));Ef.frustumCulled=!1;Zt.add(Ef);var $y=new nn(1,1,{type:De?Kn:bn,samples:De?0:2}),oo=new dh(En,$y);oo.addPass(new ph(Zt,Ye));var ao=De?null:new ro(new ae(800,450),.5,.68,.72);ao&&oo.addPass(ao);var jy={value:new ae},Qy=`varying vec2 st;uniform sampler2D tDiffuse;uniform float dusk,clock;uniform vec2 texel;
 vec3 hot(vec2 p){
  vec3 c=texture2D(tDiffuse,p).rgb;
  return c*smoothstep(.56,.97,max(max(c.r,c.g),c.b));
 }
 void main(){
  vec2 p=st-.5;
  vec3 col=texture2D(tDiffuse,st).rgb;
  vec2 w=texel*1.55;
  vec3 glow=hot(st+w)+hot(st-w)+hot(st+vec2(-w.x,w.y))+hot(st+vec2(w.x,-w.y));
  col+=glow*mix(.009,.046,dusk);
  col*=mix(.73,1.04,dusk)*(1.03-.81*dot(p,p));
  col=max(vec3(0.),col-.005);
  col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
  gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(.4545)),1.);
 }`,xh=new so({uniforms:{tDiffuse:{value:null},dusk:Di,clock:ws,texel:jy},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:De?Qy:`varying vec2 st;uniform sampler2D tDiffuse;uniform float dusk,clock;
 void main(){
 vec2 p=st-.5;vec2 shift=p*dot(p,p)*.0017;
 vec3 col=vec3(texture2D(tDiffuse,st+shift).r,texture2D(tDiffuse,st).g,texture2D(tDiffuse,st-shift).b);
 col*=mix(.73,1.04,dusk)*(1.03-.86*dot(p,p));
 col=max(vec3(0.),col-.006);
 col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
 col=pow(clamp(col,0.,1.),vec3(.4545));
 col+=.013*(fract(sin(dot(gl_FragCoord.xy+floor(clock*18.),vec2(12.9898,78.233)))*43758.5453)-.5);
 gl_FragColor=vec4(col,1.);
 }`});xh.uniforms.dusk=Di;xh.uniforms.clock=ws;oo.addPass(xh);function Af(){oo.setPixelRatio(En.getPixelRatio()),oo.setSize(kn.width,kn.height),ao&&ao.setSize(kn.width*.65,kn.height*.65),xh.uniforms.texel.value.set(1/En.domElement.width,1/En.domElement.height)}Af();addEventListener("resize",Af);var Sm=Ot(1024,512,i=>{let e=i.createLinearGradient(0,0,0,512);["#3f93dd","#7dbdf8","#f4faff","#b6b6ad","#5f6973"].forEach((t,n)=>e.addColorStop(n/4,t)),i.fillStyle=e,i.fillRect(0,0,1024,512);for(let t=0;t<56;t++){let n=ht()*105;i.fillStyle=t%2?"#7a94b1":"#afc7db",i.fillRect(t*18.3,260-n,18,n)}});Sm.mapping=Js;var wf=!1,vf=[],gm=[];function wm(i){wf=i}function Tm(i){let e=i===0,t=i===2;if(lo.value=+e,Di.value=+t,Li.position.set(...e?[-63,47,16]:t?[-42,65,-47]:[56,26,38]),Li.color.set(e?16774108:t?9550586:16752990),Li.intensity=e?4.65:t?.94:3.9,mh.color.set(e?13494783:t?10010111:11915007),mh.groundColor.set(t?7556197:14735307),mh.intensity=De?e?2.24:t?1.88:1.89:e?1.58:t?.82:1.21,Zt.environment=De?null:t?Tf:Sm,Zt.environmentIntensity=e?.68:t?.58:.61,Zt.fog.color.set(e?10008783:t?1321019:14923171),Zt.fog.density=e?.0047:t?.0074:.0063,ao&&(ao.strength=e?.066:t?.205:.13),!vf.length){let n=new Set;Zt.traverse(s=>{s.isPointLight&&gm.push([s,s.intensity]);for(let r of Array.isArray(s.material)?s.material:[s.material])!r||n.has(r)||(n.add(r),(r.blending===Dn&&r.color||r.userData.dayglass||r.isMeshBasicMaterial&&r.color.toArray().some(o=>o>1.1)||r.emissiveIntensity>1)&&vf.push([r,r.color.clone(),r.emissiveIntensity]))})}for(let[n,s]of gm)n.intensity=s*(e?.043:t?1:.48);for(let[n,s,r]of vf)n.userData.dayglass?(n.map=t?n.userData.nightglass:n.userData.dayglass,n.color.copy(s),t||n.color.set(e?16777215:16762529)):n.blending===Dn?n.opacity=e?.012:t?1:.39:r?n.emissiveIntensity=r*(e?.29:t?1:.6):n.color.copy(s).multiplyScalar(e?.34:t?1:.65);En.shadowMap.needsUpdate=!0}var xm=0,_m=-1,vm=0,yf=0,Mf=0;function Cf(i){ws.value=i,Ef.visible=wf&&Ye.position.y<16;let e=Math.min(.075,i-xm);if(xm=i,bs.value=hn.clamp(bs.value+(wf?.61:-.53)*e,0,1),Fa.material.opacity=(lo.value?.73:Di.value?.21:.58)*(1-bs.value*.74),!De&&!Di.value&&i-_m>.063&&(_m=i,En.shadowMap.needsUpdate=!0),De){let t=performance.now(),n=t-vm;vm=t,n>0&&n<300&&(yf++,n>40&&Mf++),yf>=66&&(Mf>46&&im()&&Af(),yf=Mf=0)}oo.render()}var ci=new Ut({color:14542315,roughness:.36,metalness:.36}),eM=new Ut({color:14163297,metalness:.49,roughness:.25,emissive:16059463,emissiveIntensity:.31}),ho=2570571;function Em(i,e,t){for(let n=0;n<10;n++)Me(0,e+(n+.5)*t/10,0,(11-n)*.082,t/10,n%2?ci:12137785,i,12,.87);for(let n of[.03,.28,.61,.93])yt(0,e+n*t,0,1.41-1.19*n,.104,Jt,i,!0,24);pn(0,e+t,0,.24,.28,.24,lt,i)}function tM(i){Me(0,2.2,0,18.24,4.4,ho,i,48,.84),yt(0,4.4,0,15.46,.16,jn,i,!0);for(let e=0;e<3;e++){let t=St*e/3,n=(s,r)=>de(s*Math.cos(t),r,s*Math.sin(t));dt(n(17,0),n(3,28),1.85,ci,i,20),dt(n(3,0),n(3,57),1.46,ci,i,20),dt(n(4.48,0),n(4.48,55),.095,Jt,i);for(let s of[13,16,19])yt(n(3,0).x,s,n(3,0).z,1.51,.1,jt,i,!0,20)}Me(0,62,0,1.34,18,ci,i,20);for(let e of[35,38,41,44,47])Me(0,e,0,3.84,1.78,ci,i,32),yt(0,e,0,3.94,.24,ho,i,!0),yt(0,e+.77,0,3.86,.09,jn,i,!0);for(let[e,t]of[[26,8.58],[55.2,6.94],[70,3.37]]){pn(0,e,0,t,t,t,eM,i);for(let n=-7;n<=7;n+=De?2:1){let s=n/9,r=t*Math.sqrt(1-s*s);yt(0,e+s*t,0,r,.057,n%3===0?"!ff387b":ho,i,!0,40)}for(let n=0;n<16;n+=De?2:1)yt(0,e,0,t,.044,ci,i,!1,40).rotation.y=n*ge/16;Me(0,e+.28*t,0,t*1.013,t*.236,ho,i,48);for(let n of[.159,.405])yt(0,e+t*n,0,t*1.016,.127,Jt,i,!0);for(let n=0;n<42;n+=De?2:1)Me(Math.cos(n*St/42)*t*1.014,e+.28*t,Math.sin(n*St/42)*t*1.014,.064,t*.24,ci,i,5)}Em(i,72.8,17)}function Am(i,e,t,n,s){let r=[],o=[],a=[],l=De?16:32;for(let h=0;h<=l;h++)for(let u=0;u<=n;u++){let d=s(u/n*St,h/l),f=h*(n+1)+u;r.push(d.x,d.y,d.z),o.push(u/n,h/l),u<n&&h<l&&a.push(f,f+n+1,f+1,f+1,f+n+1,f+n+2),u<n&&h<l&&u%(n===4?1:6)===0&&dt(d,s(u/n*St,(h+1)/l),.113,h>l*.875?Jt:ci,i,5)}let c=new xt;c.setAttribute("position",new Xe(r,3)),c.setAttribute("uv",new Xe(o,2)),c.setIndex(a),c.computeVertexNormals(),ft(c,e,0,0,0,i),Me(0,t,0,s(0,1).length()*.055,.15,ho,i,24)}function nM(i,e){function t(n,s){let r=(10.8-4.2*s)*(1+.109*Math.cos(n*3));return de(r*Math.cos(n+2.16*s),s*87,r*Math.sin(n+2.16*s))}Am(i,e,87,36,t);for(let n=0;n<10;n+=De?2:1)for(let s=0;s<36;s++){let r=1-n/10;dt(t(s*St/36,r),t((s+1)*St/36,r),.105,n<2?jt:ci,i,6)}}function iM(i,e){let t=new ri(1,1,1),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)+.5;n.setXYZ(s,n.getX(s)*(19.3-5.65*r),r*63.45,n.getZ(s)*(14-7*r))}t.computeVertexNormals(),ft(t,e,0,0,0,i);for(let s of[-1,1])dt(de(9.65*s,0,7),de(6*s,74,2.8),.22,jt,i),z(s*5.03,68.9,0,2.77,11.84,6.08,e,i).rotation.z=s*.106,z(s*5.03,68.8,3.11,2.65,11.84,.12,ci,i).rotation.z=s*.106;z(0,75,0,12.3,2.25,6.33,e,i),z(0,76.31,0,12.52,.43,6.68,Jt,i),z(0,63.36,0,13.64,.34,7.14,jt,i)}function sM(i,e){function t(n,s){let r=9.44+19*(s-.56)**2;return de(r*Math.cos(n+ge/4),s*83,r*Math.sin(n+ge/4))}Am(i,e,83,4,t);for(let n=0;n<4;n++)for(let s=0;s<10;s++){let r=1-s*.005;dt(t(n*ge/2,r),t((n+1)*ge/2,r),.105,s%2?jn:ci,i)}z(0,83,0,15.58,.21,15.58,ho,i)}function rM(i,e){Me(0,13,0,16,26,e,i,4,.58).rotation.y=ge/4;for(let t=0;t<8;t++){let n=26+t*6.48;Me(0,n+3.24,0,9.3,6.47,e,i,4,1.22).rotation.y=ge/4,z(0,n+6.45,0,16.1,.23,16.1,jt,i);for(let s of[-1,1])for(let r of[-1,1])dt(de(s*6.57,n,r*6.57),de(s*8.16,n+6.78,r*8.16),.17,ci,i)}z(0,80,0,8.1,5,8.1,e,i),Em(i,82,13)}var Rf=[[-34,-85,tM],[42,-94,nM],[-72,-84,iM],[-87,57,sM],[82,73,rM]];function Cm(i){Rf.forEach(([e,t,n],s)=>{let r=Ue(e,0,t,je);r.rotation.y=Math.atan2(-e,-t),n(r,i[s%i.length])})}var Un="!ffb665",Rm="!93dfff",It=5858163,bi=13014612;var oM=Ot(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);for(let[t,n]of[[0,1],[.03,.74],[.15,.29],[.47,.065],[1,0]])e.addColorStop(t,"rgba(255,255,255,"+n+")");i.fillStyle=e,i.fillRect(0,0,128,128)}),If=new Map;function Na(i,e,t,n,s,r=je){return If.has(s)||If.set(s,new Pt({map:oM,color:s,transparent:!0,side:Vt,depthWrite:!1,blending:Dn})),rh(If.get(s),i,e,t,n,n,r)}function uo(i,e,t,n,s=.035){let r=new sn(i.map(([o,a])=>new ae(o,a)));return ft(new Zn(r,{depth:e,bevelSize:s,bevelThickness:s,bevelSegments:2}),t,0,0,0,n)}function aM(i){let e=Ot(512,1024,s=>{s.fillStyle="#0c1925",s.fillRect(0,0,512,1024);for(let r=0;r<64;r++){let o=ht(),a=ht()<.09,l=ht();for(let c=0;c<24;c++){let h=c*21.33,u=r*16;s.fillStyle=c%4?"#253446":"#475361",s.fillRect(h,u,20,15),s.fillStyle="#071221",s.fillRect(h+1,u+1,18,12),(a||ht()<.13+o*.29)&&(s.globalAlpha=.15+ht()*.82,s.fillStyle=l<.22?"#ffbd7f":Ii(["#83b5d2","#e1f6ff","#94aaba","#ffe9ca"]),s.fillRect(h+1,u+1,18,8+ht()*4),s.fillStyle="#050c1b99",s.fillRect(h+3+ht()*11,u+3,ht()*5,10),s.fillRect(h+1,u+9,18,2),s.globalAlpha=1)}r%8===0&&(s.fillStyle="#060b12",s.fillRect(0,r*16,512,4))}});e.wrapS=e.wrapT=Ei,e.offset.y=i*.17;let t=new Pt({map:e,color:new Le().setScalar(.44+i*.32)}),n=Ot(512,1024,s=>{for(let r=0;r<64;r++)for(let o=0;o<24;o++){let a=o*512/24,l=r*16,c=.93-r*.009+.052*ht()+Math.sin(o*.84+i)*.02,h=s.createLinearGradient(a,l,a,l+16);h.addColorStop(0,"rgb("+[105*c,161*c,199*c].join(",")+")"),h.addColorStop(1,"rgb("+[139*c,181*c,206*c].join(",")+")"),s.fillStyle=h,s.fillRect(a,l,22,16),s.fillStyle="#16263366",s.fillRect(a,l,21,4),ht()<.13&&(s.fillStyle="#f2fbff4d",s.fillRect(a,l,20,4+8*ht())),s.fillStyle=o%6===0?"#a9b8c3":"#182c49",s.fillRect(a,l,o%6===0?2:1,16),r%12===0&&(s.fillStyle="#445e74",s.fillRect(a,l,22,7),s.fillStyle="#e5e6e6",s.fillRect(a,l,22,2))}});return t.userData={nightglass:e,dayglass:n},t}function Im(){let i=(De?[0,2,4]:[0,1,2,3,4]).map(aM),e=Ot(512,256,t=>{t.fillStyle="#19212c",t.fillRect(0,0,512,256);for(let n=0;n<16;n++){let s=n*32;t.fillStyle=Ii(["#192126","#624532","#886341","#172434"]),t.fillRect(s,0,30,250);for(let r=0;r<6;r++)t.fillStyle=Ii(["#f4caa2","#818daf","#e4b06f","#171d2b"]),t.fillRect(s,15+r*36,29,3),t.fillStyle="#0d141cad",t.fillRect(s,20+r*36,29,20)}});Cm(i);for(let t=0;t<(De?74:108);t++){let n=2.39996*t,s=79+ht()*85,r=12+ht()**2*68,o=7+ht()*14,a=9+ht()*10,l=Math.sin(n)*s,c=Math.cos(n)*s;if(Rf.some(([d,f])=>Math.hypot(d-l,f-c)<21))continue;r*=c<0?.52:.71,s<106&&(r=Math.min(r,24)),Math.abs(Math.sin(n))<.27&&Math.cos(n)<0&&(r*=.48);let h=Ue(Math.sin(n)*s,0,Math.cos(n)*s,je);h.rotation.y=n+ge+ht()*.61,z(0,r/2,0,o,r,a,Ii(i),h),z(0,r+.26,0,o+.4,.55,a+.4,It,h),z(0,r+1.48,0,o*.67,2.65,a*.7,ut,h);let u=Ii([lt,Rm,Jt,Un]);t%3===1&&(z(0,r+.51,0,o+.5,.18,a+.5,u,h),z(-o/2,r*.51,a/2,.17,r*.98,.15,u,h)),t%3!==1&&(Me(0,r+4.8,0,.12,7,It,h,6),pn(0,r+8.34,0,.16,.16,.16,lt,h,!0)),t%9===0&&gt("@",0,r*.84,a*.5+.04,o*.78,o*.42,h,0,"#ff2031")}for(let t=0;t<4;t++){let n=Ue(0,0,0,je);n.rotation.y=t*ge/2;for(let s=-4;s<=4;s++){let r=Ue(s*12,0,-56.5,n),o=5+ht()*7;z(0,o/2,0,11.9,o,5,Ii(i),r),z(0,o,0,12,.38,5.4,It,r),z(0,o+.21,0,12,.044,5.43,t%2?Un:Rm,r),rh(e,0,1.56,2.54,11.72,3,r),z(0,3.45,2.94,12,.32,1.87,qe,r),z(0,3.31,3.91,11.65,.059,.06,Un,r);for(let a=-6;a<=6;a+=2)z(a,1.63,2.71,.16,3.27,.27,ut,r);gt(["信 仰 工 坊","神 光 馆","装 备 站","玩 家 俱 乐 部","ROG","咖 啡 屋","夜 游 集 市","街 机 厅","信 仰 工 坊"][s+4],0,4.21,2.61,7.8,.78,r)}}z(0,-.72,0,420,1,420,ut)}function lM(i){let e=Ue(0,0,.15,i);e.scale.setScalar(.00378),e.rotation.x=ge,e.position.set(-5.67,15.65,.95);let t=[new sn().moveTo(54,1331).lineTo(650,1866).quadraticCurveTo(322,1761,238,1688).quadraticCurveTo(152,1600,54,1331),new sn().moveTo(458,1423).quadraticCurveTo(792,1607,886,1607).bezierCurveTo(927,1607,948,1581,1025,1506).bezierCurveTo(1226,1309,1605,958,1784,834).bezierCurveTo(1910,753,2299,641,2635,643).lineTo(2832,643).bezierCurveTo(2243,846,1707,1214,1090,1660).bezierCurveTo(978,1742,884,1837,917,1912).quadraticCurveTo(940,1961,1126,2172).quadraticCurveTo(873,2040,758,1875).quadraticCurveTo(598,1641,458,1423),new sn().moveTo(1014,1866).bezierCurveTo(1781,1344,2266,969,2960,903).bezierCurveTo(2957,951,2911,1031,2869,1051).bezierCurveTo(2295,1290,1682,1590,1289,1858).bezierCurveTo(1474,1933,1745,2e3,1933,2e3).bezierCurveTo(2110,1999,2277,1763,2418,1491).lineTo(1708,1708).quadraticCurveTo(1973,1558,2832,1192).bezierCurveTo(2619,1717,2346,2172,2060,2172).bezierCurveTo(1775,2172,1280,2026,1014,1866)],n=new Ut({color:15665434,emissive:16712469,emissiveIntensity:1.54,metalness:.55,roughness:.26}),s=new Ut({color:16762272,metalness:.76,roughness:.18});for(let r of t){let o=new kt(new Zn(r,{depth:97,bevelThickness:12,bevelSize:8,bevelSegments:3,curveSegments:22}),[n,s]);e.add(o)}}function Pm(i){let e=Ue(0,0,7,je);for(let n of[-1,1]){let s=Ue(0,0,0,e);s.scale.x=n,i(n*8.5,7,6.6,5.3),z(8.45,.35,0,6.6,.7,5.3,It,s),z(8.45,.72,0,6.58,.052,5.32,Un,s),uo([[5.55,.7],[6.08,5.9],[10.72,10.1],[11.7,.7]],4.1,ut,s).position.z=-2.12;for(let r=0;r<26;r++)z(6.12+r*.19,3.42,2.07,.071,5.2,.14,It,s);for(let r=0;r<4;r++){let o=Ue(r*.67,0,.2-r*.26,s);uo([[6.5,5.41],[7.92,5.41],[12.12,15.6-r*.86],[10.86,15.34-r*.86]],1.66,r%2?It:qe,o),dt(de(7.88,5.6,1.76),de(12.14,15.53-r*.86,1.76),.052,r%2?Jt:lt,o)}for(let r=0;r<4;r++)dt(de(5.28+r*.18,.74,2.18),de(6.19+r*.18,5.34,2.18),.05,r?It:Jt,s),z(11.52-r*.19,3.2,2.13,.062,4.9,.1,r===0?lt:bi,s);uo([[7.4,1.3],[9.98,1.3],[10.54,1.89],[10.54,5.13],[7.4,5.13]],.15,qe,s).position.z=2.19;for(let r=0;r<3;r++)z(9,1.67+r*.13,2.38,1.76,.024,.05,r===0?lt:It,s);gt("@",8.95*n,3.87,2.42,2.57,1.34,e,0,"#ff2436"),gt(n>0?"东 区":"西 区",8.95*n,2.45,2.43,2.4,.46,e);for(let r=0;r<4;r++){let o=Ue(0,0,-r*1.35,s);uo([[4.4,5.2],[11,5.2],[15.8,7.3],[15.8,7.72],[5.8,6.91]],.37,qe,o),dt(de(11,5.18,.41),de(15.81,7.26,.41),.058,lt,o)}}for(let n=0;n<8;n++){let s=2.45-n*.71;z(0,5.46,s,12,.32,.53,It,e),z(0,5.27,s,11.7,.049,.057,n%2?lt:Jt,e)}uo([[-10.1,5.53],[10.1,5.53],[12.54,14.23],[8.73,14.23],[6.7,13.84],[-6.7,13.84],[-8.73,14.23],[-12.54,14.23]],3.7,qe,e).position.z=-3.8;for(let n=-51;n<=51;n++){let s=n*.193;z(s,10.08,0,.098,7.28,.23,ut,e),Math.abs(n)>31&&z(s,10,.12,.029,6.7,.04,n%4?It:lt,e)}for(let n of[-1,1]){for(let s=0;s<6;s++){let r=14.35+(5-s)*.26;z(n*(6.7+s*.6),r*.5,-2,.47,r,2.5,ut,e),z(n*(6.7+s*.6),r,-2,.42,.065,2.4,s%2?lt:Jt,e)}dt(de(5.4*n,6.6,.54),de(9*n,14.22,.54),.13,bi,e),dt(de(5.58*n,6.6,.7),de(9.18*n,14.22,.7),.052,lt,e)}lM(e),z(0,6,2.38,21.4,1.55,.54,qe,e),z(0,5.26,2.67,20.7,.055,.09,Jt,e),z(0,6.77,2.67,21.4,.07,.09,lt,e),gt("ROG",-3.39,6.03,2.69,4.66,1.25,e),gt("信 仰 殿 堂",2.6,6.05,2.69,6.7,1.27,e,0,"#fff2da");for(let n of[-1,1])for(let s=0;s<4;s++)z(n*(6.54+s*.44),6.02,2.69,.15,.64,.025,s===0?Jt:s<3?lt:bi,e).rotation.z=n*.42;for(let n=-50;n<=50;n++)pn(n*.21,5.47,2.7,.032,.032,.032,Un,e,!0);for(let n=0;n<2;n++){let s=Ue(0,0,n===0?1:-3.68,e);z(0,14.24,0,23.4,.23,.56,It,s);for(let r=-11;r<=11;r++)z(r,14.58,0,.45,.34,.39,ut,s),z(r,14.58,.211,.34,.19,.06,r%3?Jt:lt,s),r%2===0&&Na(r,14.58,.26,2.35,16764590,s)}let t=Ue(0,0,-13,je);t.scale.setScalar(.66),lm(t),i(0,-11,14.6,7.4);for(let n=0;n<13;n++){let s=ge*(n/12-.5),r=16*Math.sin(s),o=-13-6*Math.cos(s),a=Ue(r,0,o,je);a.rotation.y=-s,z(0,2,0,2.23,4,.48,ut,a),z(0,4,0,2.2,.07,.5,lt,a),i(r,o,2.23,.53)}}function cM(){let i=[],e=[],t=[],n=De?12:32,s=De?10:23,r=De?2:4;for(let a=0;a<n;a++){let l=ht()*.94-.47,c=ht()*4.04-2.02,h=.45+.62*ht();for(let u=0;u<s;u++){let d=u*2.4+a,f=Math.cos(d),m=Math.sin(d),x=(.01+ht()*.058)*(De?1.72:1),g=ht(),p=h*(.65+.45*ht()),b=(.11+.52*g)*h,y=new Le(Ii([5401912,7837013,7380850,4814180,10203989,2382406]));for(let _=0;_<=r;_++){let T=_/r,E=b*(.06+T**1.46),I=p*T*(1-.74*g*T),R=x*(1-T*T)*(.64+.36*Math.sin(T*ge)),S=i.length/3;for(let v=-1;v<=1;v++){i.push(l+f*E+v*m*R,I+(v?0:R*.41),c+m*E-v*f*R);let P=(.065+T*1.27)*(v===1?.64:1);e.push(y.r*P,y.g*P,y.b*P)}if(_)for(let v of[S,S+1])t.push(v-3,v-2,v,v,v-2,v+1)}}}let o=new xt;return o.setAttribute("position",new Xe(i,3)),o.setAttribute("color",new Xe(e,3)),o.setIndex(t),o.computeVertexNormals(),o}function Lm(i){let e=cM(),t=new Ut({vertexColors:!0,roughness:.46,side:Vt});function n(r,o,a=0){let l=Ue(r,0,o,je);l.rotation.y=a,i(r,o,a?4.64:1.64,a?1.64:4.64),z(0,.1,0,1.44,.2,4.53,qe,l),z(0,.2,0,1.49,.042,4.57,Un,l),z(0,.39,0,1.62,.34,4.62,ut,l,!0),z(0,.53,0,1.36,.11,4.45,1315599,l);for(let c of[-1,1]){z(.76*c,.56,0,.14,.08,4.58,It,l);for(let h=-14;h<=14;h+=De?2:1)z(.813*c,.38,h*.155,.018,.31,.064,8806982,l);z(0,.56,2.26*c,1.62,.08,.12,It,l)}ft(e,t,0,.57,0,l)}function s(r,o){let a=Ue(r,0,o,je);for(let[l,c,h,u]of[[.037,.19,.074,qe],[.094,.137,.04,It],[.41,.115,.62,ut],[.727,.124,.028,bi],[.83,.098,.178,Un],[.951,.128,.067,qe],[.99,.12,.015,It]])Me(0,l,0,c,h,u,a);for(let l=0;l<5;l++)Me(0,.755+l*.036,0,.114,.009,ut,a);Na(0,.84,.128,1.02,16750419,a)}for(let r of[-1,1]){for(let[o,a,l]of[[4.91,.032,bi],[5.24,.23,qe],[5.55,.055,lt],[5.68,.019,It],[5.91,.038,bi],[3.78,.025,It]])z(o*r,.007,26,a,.012,34,l);for(let o=0;o<323;o+=De?3:1)z(r*5.24,.018,9+o*.105,.22,.014,.044,It);for(let o=0;o<17;o++){let a=10+o*2;z(3.76*r,.014,a,.12,.02,.45,qe),z(3.76*r,.026,a,.046,.012,.33,o%2?Un:Jt),o%2===1&&s(r*5.9,a)}for(let o of[13.2,20.8,27,36.9])n(r*6.96,o);for(let o of[13,24,34,44])n(r*o,47,ge/2);for(let o of[11,26,40])n(r*o,-46,ge/2);for(let o of[-39,-26,-6,6,19,32])n(r*50,o);for(let o of[16.1,28.5]){let a=Ue(r*8.32,0,o,je);a.rotation.y=-r*.43,i(r*8.32,o,.46,.46),Me(0,.05,0,.34,.1,It,a),Me(0,.54,0,.2,.96,ut,a),Me(0,3,0,.112,6,It,a,12,.61);for(let l of[1.03,2.39,5.41,5.82])Me(0,l,0,.139,.06,bi,a);z(-r*.55,5.8,0,1.47,.088,.2,ut,a),z(-r*.91,5.74,0,.75,.042,.16,Jt,a),Na(-r*.91,5.68,.11,2.1,16768686,a);for(let l of[2.43,5.38])z(r*.66,l,0,1.47,.05,.07,It,a);z(r*.79,3.9,0,1.12,2.91,.105,qe,a),z(r*1.353,3.91,0,.024,2.9,.112,lt,a),gt("@",r*.79,4.73,.062,.89,.51,a,0,"#ff132c"),gt("ROG",r*.79,3.57,.063,1.33,.38,a).rotation.z=ge/2;for(let l=-3;l<=3;l++)z(r*.79+l*.1,2.65,.061,.052,.19,.018,l<1?It:lt,a).rotation.z=-.54}for(let o of[-40,-20,0,20,40])for(let a of[46,-46]){let l=Ue(a,0,o+r*3,je);Me(0,2.85,0,.082,5.7,It,l),Me(0,5.65,0,.54,.08,ut,l),Me(0,5.58,0,.42,.06,Un,l),Na(0,5.5,.14,2.8,16757360,l)}}}function Dm(){let i=[];for(let e of[-1,1])for(let t=0;t<3;t++){let n=Ue(e*(8+t*5),t?5:14.6,6-t),s=n.position.y;if(t){Me(n.position.x,s/2,n.position.z,.14,s,It,je);for(let a=0;a<7;a++)Me(n.position.x,s-.5-a*.53,n.position.z,.18,.065,bi,je)}Me(n.position.x,s-.16,n.position.z,.39,.32,qe,je),Me(n.position.x,s+.006,n.position.z,.23,.032,Jt,je),Na(n.position.x,s+.09,n.position.z+.26,1.6,10082047);let r=new Dt({transparent:!0,depthWrite:!1,blending:Dn,vertexShader:"varying vec3 norm,view; varying float h; void main(){vec4 q=modelViewMatrix*vec4(position,1.);norm=normalMatrix*normal;view=-q.xyz;h=uv.y;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 norm,view; varying float h;void main(){float f=pow(max(dot(normalize(norm),normalize(view)),0.),1.8)*pow(1.-h,3.)/(.4+7.*h);gl_FragColor=vec4(.49,.76,1.,1.02*f);}"}),o=ft(new Ji(5.3,.16,61,36,1,!0),r,0,30.5,0,n);o.castShadow=!1,i.push({p:n,s:e,j:t})}return(e,t)=>{for(let{p:n,s,j:r}of i)n.visible=e,n.rotation.x=-.26-.1*r,n.rotation.z=s*(.58-.48*r+.33*Math.sin(t*.39+r*1.75))}}function Um(i){for(let e=0;e<4;e++){let t=Ue(0,0,0,je);t.rotation.y=e*ge/2;let n=(s,r)=>i(Math.cos(t.rotation.y)*s+Math.sin(t.rotation.y)*r,-Math.sin(t.rotation.y)*s+Math.cos(t.rotation.y)*r,e%2?.65:2.6,e%2?2.6:.65);for(let s=-5;s<=5;s++){let r=s*8;if(s%2===0){let l=Ue(r,0,-49.4,t);n(r,-49.4);for(let c of[-1,1])z(c*.99,.24,0,.14,.45,.51,It,l),z(c*.99,.67,-.29,.1,.66,.094,ut,l).rotation.x=-.14;for(let c=0;c<6;c++)z(0,.48,c*.098-.24,2.61,.08,.085,9786681,l,!De);for(let c=0;c<4;c++)z(0,.6+c*.11,-.28-c*.017,2.61,.085,.058,9786681,l,!De);z(0,.38,0,2.32,.029,.34,Un,l)}if(Me(r,2.17,-51.8,.064,4.34,It,t),Me(r,.49,-51.8,.145,.98,qe,t),Me(r,4.32,-51.8,.19,.07,bi,t),s===5)continue;let o=de(r,4.26,-51.8),a=De?10:18;for(let l=1;l<=a;l++){let c=l/a,h=de(r+c*8,4.26-c*(1-c)*2.7,-51.8);dt(o,h,.012,qe,t,5),Me(h.x,h.y-.059,h.z,.031,.125,ut,t,6),pn(h.x,h.y-.166,h.z,.059,.079,.059,Un,t,!0),o=h}}for(let s of[-1,1]){z(0,.008,-43.8+s*.13,89,.014,.026,bi,t),s===1&&z(0,.007,-43.8,89,.012,.18,qe,t);for(let r=0;r<22;r++){let o=s*(1+2*r);z(o,.014,-43.8,.31,.012,.063,Un,t)}}}for(let e of[-1,1]){for(let t=0;t<4;t++){let n=(5.9+t*1.54)*e;z(n,2.71,4.59,1.4,3.99,.14,It),z(n,2.71,4.43,1.22,3.8,.21,qe),z(n,4.35,4.29,1.21,.041,.035,Un)}for(let t=0;t<6;t++)z(e*8,8.5+t*.76,3.12,3.38,.15,.16,It)}for(let e=0;e<8;e++)z(0,5.84+e*.26,3.1,20.83,.105,.24,e===1?lt:It);gt("2 0 2 7    新 年 快 乐",0,10.43,3.05,11.42,1.3,je,ge,"#ffe2a6");for(let e of[-26,-12,0,12,26]){z(e,.007,-37,.049,.012,12,It);for(let t of[-1,1])z(e+t*.18,.009,-39,.086,.016,.43,Un)}}function Fm(){let i=Ue(0,36,-26),e=Ot(3072,1024,a=>{a.fillStyle="#ebeef1",a.fillRect(0,0,3072,1024);for(let l=0;l<64;l++){let c=l*48;a.fillStyle=l%4?"#25364815":"#22344e35",a.fillRect(c,0,2,1024)}for(let l=0;l<2;l++)a.save(),a.translate(l*1536,0),a.fillStyle="#172437",a.fillRect(0,674,1536,350),a.fillStyle="#dc1226",a.fillRect(0,637,1536,20),a.beginPath(),a.moveTo(1125,657),a.lineTo(1410,0),a.lineTo(1536,0),a.lineTo(1536,657),a.fill(),a.beginPath(),a.moveTo(1045,657),a.lineTo(1330,0),a.lineTo(1360,0),a.lineTo(1075,657),a.fill(),mn(a,607,481,217,"#e30e24"),ir(a,890,461,256,"#152035"),a.restore()}),t=[],n=[],s=[];for(let a=0;a<=80;a++)for(let l=0;l<=96;l++){let c=a/80,h=(l/96-.5)*St,u=(c-.5)*23,d=3.38*Math.sqrt(Math.max(0,1-(c*2-1)**2))*(1.18-.42*c)*(1+.005*Math.cos(h*24));t.push(u,Math.sin(h)*d,Math.cos(h)*d),n.push((c*.7+.15)*.5,.5+h/St);let f=a*97+l;a<80&&l<96&&s.push(f,f+97,f+1,f+1,f+97,f+98)}let r=new xt;r.setAttribute("position",new Xe(t,3)),r.setAttribute("uv",new Xe(n,2)),r.setIndex(s),r.computeVertexNormals(),ft(r,new Ut({map:e,roughness:.63,side:Vt}),0,0,0,i);let o=15987689;for(let a=0;a<4;a++){let l=Ue(0,0,0,i);l.rotation.x=ge*a/2,uo([[6.5,1],[9.2,4.25],[11.68,4.25],[10.92,1.14],[10,.44]],.12,ln,l),dt(de(8.6,3.52,.13),de(11.47,3.52,.13),.077,o,l),pn(11.6,4.19,.1,.091,.091,.091,lt,l)}z(-1.26,-3.44,0,4.15,1.02,1.41,o,i,!0),z(-1.22,-3.45,0,3.92,.55,1.46,qe,i,!0);for(let a=0;a<8;a++)z(-2.92+a*.48,-3.46,0,.049,.6,1.48,o,i);for(let a of[-1,1])dt(de(.28,-3.52,a*.49),de(.28,-3.43,a*2.13),.12,It,i),Me(.16,-3.47,a*2.11,.35,1.41,ln,i,24,.75).rotation.z=ge/2,yt(1.01,-3.47,a*2.11,.68,.066,It,i).rotation.y=ge/2;return An(i),(a,l)=>{i.visible=!a,i.position.x=32*Math.sin(.22-l*.047),i.position.y=36.2+.58*Math.sin(l*.34),i.rotation.y=.29+.22*Math.sin(l*.12)}}function hM(i,e,t,n,s){let r=Ue(i,0,e,je);s(i,e,1.86,1.86),Me(0,.31,0,1.03,.62,ut,r,32,.97),Me(0,.63,0,.98,.065,bi,r,32),Me(0,.66,0,.91,.05,3087893,r);let o=x=>de(.31*x*x,t*x,.27*Math.sin(x*3)),a=De?15:38,l=De?19:31,c=De?19:39;for(let x=0;x<a;x++){let g=x/a,p=(.29-.15*g+.08*Math.sin(5*g)**4)*n,b=dt(o(g),o(g+1/a+.003),p,Ii([7820346,6308397,7755836]),r,11);dt(o(g+.019),o(g+.025),p*1.065,4797986,r,11)}let h=[],u=[],d=[],f=o(1);for(let x=0;x<l;x++){let g=x*2.4+e,p=x/l,b=n*(2.65+.84*ht()+.41*Math.sin(p*ge)),y=1.15-1.97*p,_=de(Math.cos(g),0,Math.sin(g)),T=de(-_.z,0,_.x),E=R=>f.clone().addScaledVector(_,b*R*(.88-.4*Math.max(0,y))).add(de(0,b*R*(y+.79-.94*R),0)),I=new Le(Ii([2779444,4690238,3701045,7381304,8498760])).multiplyScalar(1.29-p);for(let R=0;R<6;R++)dt(E(R/6),E((R+1)/6),.037*(1-R*.146),9080878,r,5);for(let R=0;R<c;R++)for(let S of[-1,1]){let v=.055+.935*R/c,P=(.76+.31*ht())*(.17+.77*Math.sin(ge*v)**.52)*n,N=E(v),G=E(v+.14*P).addScaledVector(T,S*P*.69);G.y-=P*(.34+.42*ht());let Y=N.clone().lerp(G,.48);Y.y+=P*.189;let W=h.length/3;for(let[X,ee,U]of[[N,0,.57],[Y,-.056,.98],[Y,.05,.77],[G,0,1.27]]){let pe=X.clone().addScaledVector(_,ee*n*(De?1.93:1));h.push(pe.x,pe.y,pe.z),u.push(I.r*U,I.g*U,I.b*U)}S>0?d.push(W,W+1,W+2,W+1,W+3,W+2):d.push(W,W+2,W+1,W+1,W+2,W+3)}}let m=new xt;m.setAttribute("position",new Xe(h,3)),m.setAttribute("color",new Xe(u,3)),m.setIndex(d),m.computeVertexNormals(),ft(m,new Ut({vertexColors:!0,side:Vt,roughness:.64}),0,0,0,r)}function Nm(i){for(let e of[-1,1])for(let[t,n,s,r]of[[13.92,28.1,8.28,1.09],[10.3,21.7,8.32,.81],[16.1,6,6.18,.74],[9.8,-8,5.1,.78],[11.2,-33,6.9,1.11],[31,-43,7.8,1.1],[45,-36,7.5,1.16],[42,45,6,.99],[28,45,7.6,1.06],[9,45,6.45,.94]])hM(t*e,n,s+.31*e,r,i)}var Wt=12880185,Pf=16771005,Es=10162203,or="!ffd793",Ts="!ffe3b9",uM=new mi(1,De?7:10,De?5:7);function _h(i,e,t,n,s,r,o,a,l=0){let c=ft(uM,a,e,t,n,i);return c.scale.set(s,r,o),c.rotation.z=l,c}function Lf(i,e,t){i.updateMatrixWorld(!0);let n=new Map;i.traverse(r=>{if(!r.isMesh)return;let o=!!r.material.isMeshBasicMaterial,a=n.get(o)||{xyz:[],norm:[],rgb:[],idx:[]},l=r.geometry,c=l.attributes,h=a.xyz.length/3,u=r.matrixWorld,d=new at().getNormalMatrix(u),f=de();for(let m=0;m<c.position.count;m++){f.fromBufferAttribute(c.position,m).applyMatrix4(u),a.xyz.push(f.x,f.y,f.z),f.fromBufferAttribute(c.normal,m).applyNormalMatrix(d),a.norm.push(f.x,f.y,f.z);let{r:x,g,b:p}=r.material.color;a.rgb.push(x,g,p)}for(let m=0;m<(l.index?.count??c.position.count);m++)a.idx.push(h+(l.index?l.index.getX(m):m));n.set(o,a)});let s=[];for(let[r,o]of n){let a=new xt;for(let[h,u]of[["position",o.xyz],["normal",o.norm],["color",o.rgb]])a.setAttribute(h,new Xe(u,3));a.setIndex(o.idx);let l=r?new Pt({vertexColors:!0}):new Ut({vertexColors:!0,roughness:.39,metalness:.26}),c=new Vs(a,l,e);c.instanceMatrix.setUsage(Bu),c.boundingSphere=t,c.castShadow=c.receiveShadow=!r,Zt.add(c),s.push(c)}return(r,o)=>{o.updateMatrix();for(let a of s)a.setMatrixAt(r,o.matrix),r===e-1&&(a.instanceMatrix.needsUpdate=!0)}}function zm(i,e,t,n,s){let r=new Gn,o=(l,c,h,u,d)=>{let f=Me(0,l,0,c,h,u,r,8,d);return f.rotation.y=ge/8,f.scale.z*=1.09,f};o(-1.25,1.06,.75,Es,1.17),o(-.855,1.26,.07,or,1),o(-.22,1.19,1.2,1519690,.97),o(.43,1.31,.29,Es,.83),o(.58,1.1,.04,Ts,.94);for(let l=0;l<8;l++){let c=ge/8+l*ge/4;dt(de(Math.sin(c)*1.19,-.87,Math.cos(c)*1.297),de(Math.sin(c)*1.16,.31,Math.cos(c)*1.26),.037,Wt,r,5)}for(let l of[-1,1])dt(de(l*.56,.51,0),de(l*.14,1.3,0),.065,qe,r),z(0,-.32,l*1.199,.77,.03,.06,Pf,r);let a=Lf(r,16,new Ln(de(e,t,n),s+3));for(let l=0;l<16;l++)i.push(new $t);return l=>{for(let c=0;c<16;c++){let h=l+c*St/16,u=i[c];u.position.set(e-Math.sin(h)*s,t-Math.cos(h)*s,n),a(c,u)}}}function km(i,e,t,n){let s=Ue(i,e,t+2.56,je);Me(0,0,-2.48,1.74,5.6,qe,s,36).rotation.x=ge/2,z(0,0,.04,10.4,3.91,1.19,2566193,s,!0);for(let h of[-1,1]){z(0,h*1.86,.626,9.9,.049,.07,Wt,s),z(h*5.09,0,.618,.057,3.38,.045,Wt,s);for(let u of[-1,1])Me(h*4.87,1.56*u,.654,.085,.06,Pf,s,6).rotation.x=ge/2}for(let h=-48;h<=48;h++)z(h*.102,1.953,0,.043,.041,.94,8417119,s);let r=new sn;r.moveTo(.18,.22),r.bezierCurveTo(.05,.53,-.43,1.14,.07,1.46),r.quadraticCurveTo(.5,1.5,.74,1.26),r.bezierCurveTo(.36,1.1,.16,.75,.34,.15),r.closePath();let o=new Zn(r,{depth:.04,bevelEnabled:!1,curveSegments:5}),a=new Gn;for(let h=0;h<11;h++){let u=ft(o,8090995,0,0,0,a);u.rotation.z=h*St/11,u.rotateX(.074),u.rotateY(.11)}let l=Lf(a,3,new Ln(de(i,e,t+3.5),6)),c=new $t;for(let h=-1;h<=1;h++){let u=h*3.33;Me(u,0,.65,1.61,.14,1447969,s,44).rotation.x=ge/2,yt(u,0,.789,1.61,.04,Wt,s,!1,44),yt(u,0,.78,1.556,.012,or,s,!1,44),Me(u,0,.911,.405,.19,qe,s,24).rotation.x=ge/2,yt(u,0,1.015,.39,.023,Wt,s,!1,24),gt("@",u,0,1.03,.64,.35,s,0,"#ffe6ad")}n.push(h=>{for(let u=-1;u<=1;u++)c.position.set(i+u*3.33,e,t+3.34),c.rotation.z=h*(u===0?-1.8:1.8),l(u+1,c)})}var rr,Om;function Bm(i){if(!rr){let e=De?20:32,t=De?18:26,n=[],s=[],r=[];for(let a=0;a<=t;a++){let l=a/t,c=(l-.5)*ge,h=Math.sign(c)*Math.pow(Math.abs(Math.sin(c)),.7),u=h*1.5,d=.796*Math.pow(Math.cos(c),.58)*(1-.082*Math.exp(-Math.pow((h+.1)*3,2))+.052*h),f=.472*Math.pow(Math.cos(c),.52)*(1+.18*h);for(let m=0;m<=e;m++){let x=St*(m/e-.5),g=Math.cos(x),p=Math.sin(x),b=d*Math.sign(p)*Math.pow(Math.abs(p),.88),y=.506+(g<0?Math.max(-.37,1.2*f*g):f*Math.pow(g,.74))+.042*h;n.push(b,y,u),s.push(.5+b/1.7,.5-u/3.04);let _=a*(e+1)+m;m<e&&a<t&&r.push(_,_+e+1,_+1,_+1,_+e+1,_+e+2)}}rr=new xt,rr.setAttribute("position",new Xe(n,3)),rr.setAttribute("uv",new Xe(s,2)),rr.setIndex(r),rr.computeVertexNormals();let o=Ot(512,960,a=>{a.fillStyle="#eb3630",a.fillRect(0,0,512,960);let l=new Path2D("M225 0L225 393 Q158 413 95 438 L28 458 M287 0L287 393 Q354 413 417 438 L484 458 M225 121L287 121 M225 303L287 303");for(let[c,h]of[[9,"#ff5745"],[6,"#7b1914"],[3.5,"#270d0b"]])a.lineWidth=c,a.strokeStyle=h,a.stroke(l);a.fillStyle="#1c1518",a.fillRect(224,119,64,185),mn(a,256,699,204,"#251417")});Om=new Ut({map:o,roughness:.35,metalness:.12,side:Vt})}ft(rr,Om,0,0,0,i),Me(0,.82,-.845,.245,.182,qe,i,24).rotation.z=ge/2;for(let e=0;e<28;e++){let t=St*e/28;z(0,.82+.244*Math.cos(t),-.845+.244*Math.sin(t),.168,.013,.022,5132381,i).rotation.x=t}for(let e=0;e<2;e++)z(e?-.741:-.684,.59,-.42+.492*e,.078,.118,.403,qe,i).rotation.y=-.09}function Vm(i,e,t){let n=Ue();z(0,.095,0,1.42,.19,2.65,qe,n),z(0,.158,-1.33,1.33,.06,.055,Ts,n);for(let o of[-1,1])z(o*.72,.108,0,.052,.057,2.47,lt,n);Bm(n),An(n),t.push((o,a,l)=>{let c=((a===2?l:o*.037)+.0083)%1;n.position.copy(i(c)),n.lookAt(i(c-.001)),n.rotateZ(-e(c))});let s=Ue(24,5.44,16,je);z(0,.05,0,8.7,1.18,.52,qe,s);for(let o of[-1,1]){z(0,.62*o,0,8.83,.054,.6,lt,s);for(let a=0;a<3;a++)z(o*(3+a*.39),0,.275,.13,.62,.028,Ts,s).rotation.z=o*.41}gt("极速飞车",0,.05,.29,4.64,.99,s);let r=Ue(0,1.06,0,s);r.rotation.order="YXZ",r.rotation.set(.045,1.355,.58),r.scale.setScalar(2.02),Bm(r)}function fM(){let i=new Gn,e=(...r)=>_h(i,...r),t=(r,o,a,l,c,h,u)=>dt(de(r,o,c),de(a,l,c),h,u,i,7),n=16774879,s=14662016;e(-.06,0,0,.765,.345,.284,n,.035),e(.401,.087,0,.335,.384,.258,n,.32),e(-.511,.02,0,.322,.348,.255,n),e(.526,.422,0,.456,.222,.199,n,1.125),e(.708,.746,0,.281,.226,.168,n,-.26),e(.898,.656,0,.315,.129,.118,n,-.615),e(1.093,.518,0,.126,.106,.11,s),e(.375,.541,0,.373,.111,.134,Wt,1.05),e(.564,.826,0,.221,.113,.123,Wt,.42),e(-.913,-.122,0,.37,.129,.117,Wt,.908),e(-1.051,-.365,0,.281,.116,.097,Wt,1.136),e(-.153,.243,0,.362,.159,.306,Es),e(-.132,.363,0,.283,.075,.233,qe);for(let r of[-1,1]){let o=r*.169;e(.677,.974,r*.087,.059,.13,.047,n,-.27),e(.826,.778,o*.92,.029,.032,.018,qe),t(.725,.916,.85,.558,o,.024,Es),t(1.006,.662,1.106,.48,o*.7,.022,Wt),t(1.064,.529,.11,.29,o*1.18,.012,Wt),e(-.203,.099,r*.277,.271,.216,.057,Es),e(-.203,.1,r*.331,.085,.082,.022,Wt),t(-.354,.227,-.27,-.245,r*.299,.027,Wt);let a=(l,c,h,u,d,f)=>{t(l,c,h,u,o,.085,n),e(h,u,o,.09,.094,.089,n),t(h,u,d,f,o,.054,n),e(d,f,o,.1,.07,.083,Wt)};r>0?(a(.482,-.066,.872,-.217,.599,-.482),a(-.583,-.105,-.852,-.491,-1.078,-.906)):(a(.489,-.096,.608,-.49,.88,-.823),a(-.432,-.13,-.321,-.494,-.561,-.872))}return i}function Hm(i,e){e(-32,22,12.9,12.9);let s=Ue(-32,0,22,je),r=Ue(-32,0,22);for(let[d,f,m,x]of[[.135,7.21,.27,qe],[.28,7.11,.078,or],[.405,7.06,.19,Es],[.523,7,.056,Ts],[.576,6.94,.08,Wt],[3.31,1.31,5.45,Es],[1,1.58,.62,Wt],[5.5,1.56,.52,Wt]])Me(0,d,0,f,m,x,s,48);let o=16,a=[[.01,9.7],[.65,9.62],[1.42,8.73],[2.7,7.98],[4.72,7.43],[6.84,7.09],[7.18,6.93]],l=Ot(512,256,d=>{for(let f=0;f<o;f++){let m=f*32,x=d.createLinearGradient(m,0,m+32,0);x.addColorStop(0,"#8a3a22"),x.addColorStop(.12,f%2?"#fffadd":"#ff4332"),x.addColorStop(.5,f%2?"#eebf80":"#c7191c"),x.addColorStop(1,"#85422c"),d.fillStyle=x,d.fillRect(m,0,32,256),d.fillStyle="#ffcc70",d.fillRect(m,0,2,256)}}),c=new ua(a.slice().reverse().map(d=>new ae(...d)),64);ft(c,new Ut({map:l,roughness:.49,metalness:.13,side:Vt,emissiveMap:l,emissive:7682353}),0,0,0,r),Me(0,6.419,0,7.06,1.01,Es,r,64);for(let d of[5.92,6.86])yt(0,d,0,7.1,.066,Ts,r,!0,64);for(let d=0;d<o;d++){let f=Ue(0,0,0,r);f.rotation.y=d*St/o;for(let m=2;m<a.length;m++){let[x,g]=a[m],[p,b]=a[m-1];dt(de(0,g+.04,x),de(0,b+.04,p),.039,Pf,f)}_h(f,0,6.38,7.12,1.06,.597,.113,Wt),_h(f,0,6.38,7.167,.966,.53,.108,2627607),gt("@",0,6.38,7.285,1.297,.688,f,0,"#ffedc7");for(let m=-5;m<=5;m++){let x=m*St/(11*o);pn(7.18*Math.sin(x),5.91+.2*Math.abs(Math.sin(x*8)),7.18*Math.cos(x),.053,.053,.053,or,f,!0)}}for(let d of[9.61,9.91,10.1])Me(0,d,0,(10.5-d)*.83,.145,Ts,r,24,.8);_h(r,0,10.37,0,.285,.35,.285,Wt),Me(0,10.91,0,.125,.79,or,r,12,.03);for(let d=0;d<10;d++){let f=d*St/10,m=Math.sin(f)*5.6,x=Math.cos(f)*5.6,g=m-.42*Math.cos(f),p=x+.42*Math.sin(f);Me(g,3.28,p,.034,5.52,Wt,r,8);for(let y of[.697,5.761])Me(g,y,p,.086,.22,Ts,r,8);let b=Ue(0,0,0,r);b.rotation.y=f,z(0,3.371,1.34,.09,4.25,.074,or,b)}An(r);let h=Lf(fM(),10,new Ln(de(-32,2,22),7.5)),u=new $t;i.push(d=>{r.rotation.y=.53*d;for(let f=0;f<10;f++){let m=.53*d+f*St/10;u.position.set(-32+Math.sin(m)*5.6,1.991+.28*Math.sin(d*2.15+f*1.86),22+Math.cos(m)*5.6),u.rotation.y=m,h(f,u)}})}function Gm(i){let n=Ue(23,0,-37.3,je);i(23,-37.3,12.9,6.35),i(23,-37.3,9.85,9.72),i(23,-37.3,6.65,12.46);let s="!367cff",r="!ff2338";Me(0,.17,0,6.5,.34,ut,n,40),Me(0,.4,0,6.38,.126,Jt,n,40),Me(0,2.31,0,5.93,3.75,1054757,n,40,1.07),Me(0,4.25,0,6.24,1.83,2239041,n,40,1.084),Me(0,5.36,0,6.8,.43,qe,n,40,.91);for(let o=0;o<40;o++){let a=(o+.5)*St/40,l=o<20?s:r,c=Ue(0,0,0,n);c.rotation.y=a;let h=Math.min(o,39-o);for(let[u,d]of[[.61,6.4],[3.45,6.44],[4.94,6.817],[5.61,6.33]])z(0,u,d,1.004*d*St/40,.08,.094,l,c);if(h>=4){z(0,2,6.314,.842,2.64,.12,1319739,c),z(.44,2.02,6.386,.058,2.638,.109,o%4===0?Jt:l,c);for(let u of[-.42,.03,.48])z(u,4.206,6.63,.165,1.35,.213,o%4?ut:l,c).rotation.z=-.353}o%2===0&&(dt(de(0,5.51,6.11),de(0,7.4,2.47),.159,ut,c),dt(de(0,5.61,6.17),de(0,7.52,2.47),.048,l,c))}Me(0,6.44,0,6.08,1.95,1779517,n,40,.42),Me(0,7.82,0,2.52,.94,qe,n,32),yt(0,8.305,0,2.48,.061,Ts,n,!0,40),gt("ROG",0,7.878,2.537,2.942,.77,n),z(0,1.869,6.143,6.657,2.72,.66,922917,n),z(0,4.48,6.5,7.87,2.18,.766,qe,n);for(let o of[-1,1]){let a=o<0?r:s;z(o*1.63,1.862,6.5,3.19,2.661,.117,2371914,n);for(let l=0;l<3;l++)z(o*(2.857+l*.348),1.85,6.654,.135,2.68,.234,a,n).rotation.z=-o*.288,z(o*(4.06+l*.389),4.55,5.94,.199,1.96,.59,a,n).rotation.z=-o*.36;z(o*1.887,3.521,6.909,3.725,.071,.079,a,n),z(o*1.887,5.41,6.909,3.725,.069,.079,a,n),z(o*.097,1.862,6.603,.04,2.684,.038,a,n);for(let l=0;l<4;l++)z(o*(1.803+.213*l),1.8,6.633,.078,.871,.07,a,n).rotation.z=-o*.399}gt("巅峰对决",0,4.47,6.928,6,1.518,n),gt("5V5",0,1.867,6.664,2.797,.97,n),Me(0,8.54,0,.894,.41,Wt,n),Me(0,9.041,0,.508,.608,Wt,n,24,.42),Me(0,9.685,0,.311,.761,Wt,n,24,3.56),Me(0,10.55,0,1.112,.97,Wt,n,24,1.085),yt(0,11.059,0,1.2,.059,or,n,!0,32);for(let o of[-1,1])yt(o*1.12,10.302,0,.571,.083,Wt,n,!1,24);gt("@",0,10.464,1.236,1.05,.565,n,0,"#23161b")}var gn=[["信仰烟花秀","ROG Strix SCAR 18 (2026)",0,12,0],["星环摩天轮","ROG Astral RTX 5090 Edition 20",-28,2,0],["极速飞车","ROG Gladius IV Ace",24,19,0],["天际跳楼机","ROG Rapture GT-BN98",-18,-25,0],["旋转木马","ROG Crosshair X870E Edition 20",-23,22,ge/2],["律动键盘","ROG Azoth Extreme Edition 20",10,32,-ge/2],["神枪手","ROG OLED",-10,32,ge/2],["光序记忆","ROG NUC 16 Edition 20",0,-26,ge],["穿环飞行","ROG G1000 Edition 20",15,-21,0],["音浪派对","ROG 电竞耳机",-18,18,0],["巅峰对决","ROG 电竞馆",23,-29,0]],vh=[],is=[],Df=[],po=[];function Qn(i,e,t,n){vh.push([i,e,t/2+.36,n/2+.36])}function dM(i,e,t){Me(i,.15,e,t,.3,ut),Me(i,.32,e,t*.97,.12,lt),Me(i,.48,e,t*.96,.24,_i),yt(i,.61,e,t*.84,.07,jt,je,!0),Qn(i,e,t*1.65,t*1.65)}function pM(){let i=-29,e=16,t=-7,n=13.3;for(let a of[-1,1])for(let l of[-1,1])dt(de(i+l*7,0,t+a*3),de(i,e,t+a*1.6),.57,_i),dt(de(i+l*7,0,t+a*3.55),de(i,e,t+a*2.15),.082,"!ffd282"),Qn(i+l*7,t+a*3,1.3,1.3);let s=7898777,r=Ue(i,e,t);for(let a=0;a<240;a++){let l=a*St/240;for(let[c,h]of[[1.01,"!ffe5bc"],[.955,"!ffac64"]])pn(Math.sin(l)*n*c,Math.cos(l)*n*c,1.45,.049,.049,.049,h,r,!0);a%5===0&&(dt(de(Math.sin(l)*n,Math.cos(l)*n,-1.2),de(Math.sin(l)*n,Math.cos(l)*n,1.2),.081,s,r),dt(de(0,0,2.32),de(Math.sin(l)*n*.93,Math.cos(l)*n*.93,1.24),.021,_i,r))}for(let a of[-1,1]){for(let[l,c,h]of[[1,.205,ln],[.951,.067,"!ffd09a"],[.915,.046,"!ffe4b8"]])yt(0,0,a*1.17,n*l,c,h,r);for(let l=0;l<32;l++){let c=l*ge/16,h=c+ge/16,u=(d,f)=>de(Math.sin(d)*n*f,Math.cos(d)*n*f,a*1.17);dt(u(c,.1),u(c,1),.032,_i,r),dt(u(c,.89),u(h,1),.1,ln,r),dt(u(c,1),u(h,.89),.07,ln,r)}}let o=zm(Df,i,e,t,n);km(i,e,t,is),An(r),is.push((a,l,c)=>{let h=l===1?c*St:a*.091;r.rotation.z=-h,o(h)})}var Ba=new pi([[24,1.3,14],[33,2,14],[45,8,10],[42,17,1],[31,24,-3],[20,11,-6],[19,6,-15],[29,10,-27],[40,18,-32],[46,14,-22],[36,5,-15],[29,6,-10],[36,8,0],[49,10,14],[45,6,31],[34,11,40],[21,7,37],[17,4,24]].map(i=>de(...i)),!0);Ba.arcLengthDivisions=1500;var Si=i=>Ba.getPointAt((i+1)%1);function Oa(i){let e=Ba.getTangentAt((i+1)%1),t=Ba.getTangentAt((i+1.012)%1);return hn.clamp((e.x*t.z-e.z*t.x)*2,-.58,.58)}var mM=new Ji(1,1,1,5,1,!0);function fo(i,e,t,n){if(!De)return dt(i,e,t,n);let s=ft(mM,n,(i.x+e.x)/2,(i.y+e.y)/2,(i.z+e.z)/2);return s.scale.set(t,i.distanceTo(e),t),s.quaternion.setFromUnitVectors(de(0,1,0),e.clone().sub(i).normalize()),s}function gM(){let i=De?240:360,e=[[],[],[]];for(let t=0;t<i;t++){let n=t/i,s=Si(n),r=Ba.getTangentAt(n),o=de().crossVectors(r,de(0,1,0)).normalize().applyAxisAngle(r,Oa(n)),a=de().crossVectors(o,r),l=s.clone().addScaledVector(o,.91),c=s.clone().addScaledVector(o,-.91),h=s.clone().addScaledVector(a,-.63);if(e[0].push(l),e[1].push(c),e[2].push(h),fo(l,c,.1,ln),fo(l,h,.08,ln),fo(c,h,.08,ln),t>0&&(fo(h,e[0][t-1],.046,9193298),fo(h,e[1][t-1],.046,9193298)),t%(De?2:3)===0)for(let u of[l,c])pn(u.x,u.y,u.z,.155,.155,.155,jn,je,!0);if(t%(De?6:9)===0)for(let u of[-1,1]){let d=de(h.x+u*o.x*1.12,0,h.z+u*o.z*1.12);fo(d,h,.21,_i),Me(d.x,.4,d.z,.45,.8,ut),Qn(d.x,d.z,.85,.85)}}e.forEach((t,n)=>ft(new Ki(new pi(t,!0),i,n===2?.23:.145,De?6:7,!0),n===2?lt:ln,0,0,0)),Vm(Si,Oa,is);for(let t=0;t<4;t++){let n=Ue();z(0,.3,0,1.71,.54,2.08,ln,n,!0);for(let s of[-1,1])z(.7*s,.72,0,.24,.74,2,ut,n,!0),z(.7*s,1.05,0,.25,.08,2,jt,n);z(0,.77,.82,1.4,1,.4,qe,n,!0),z(0,.72,-.93,1.43,.63,.29,ln,n,!0),An(n),is.push((s,r,o)=>{let a=((r===2?o:s*.037)+1-t*.0087)%1;n.position.copy(Si(a)),n.lookAt(Si(a-.001)),n.rotateZ(-Oa(a)),n.visible=!(r===2&&t===0)})}z(24,.47,14,9,.94,4,ut),Qn(24,14,9,4);for(let t of[-1,1])z(24+4*t,2.7,16,.38,5.4,.38,ln)}function xM(){dM(-18,-31,4);for(let n=0;n<4;n++){let s=Ue(-18,0,-31,je);s.rotation.y=n*ge/2,z(0,16,1,2,32,.27,ut,s),z(.85,16,1.2,.22,32,.19,lt,s);for(let r=1;r<31;r+=1.35)z(0,r,1.16,1.9,.2,.12,_i,s).rotation.z=.55;z(1.91,33,1.91,.24,6,.36,qe,s).rotation.z=-.23}Me(-18,31,-31,2.94,2,qe,je,8),yt(-18,32,-31,2.89,.15,lt,je,!0),gt("@",-18,31,-28,3.4,1.7);let t=Ue(-18,0,-31);Me(0,0,0,3.26,.5,ln,t);for(let n=0;n<12;n++){let s=Ue(0,0,0,t);s.rotation.y=n*ge/6,z(0,.84,1.97,1.1,1.8,.49,ut,s,!0),z(0,.52,2.45,1.1,.35,1.12,Ia,s,!0)}An(t),is.push((n,s,r)=>t.position.y=Uf(s===3?r:n/18%1))}function Uf(i){return i<.52?1+27*(.5-.5*Math.cos(i*ge/.52)):i<.63?28:i<.78?28-27*((i-.63)/.15)**2:1+Math.abs(Math.sin((i-.78)*33))*Math.max(0,1-i)*35}function _M(i){let[e,,t,n,s]=gn[i],r=Ue(t-Math.sin(s)*4,0,n-Math.cos(s)*4,je);if(r.rotation.y=s,Qn(r.position.x,r.position.z,i===7?6:3,i===7?3:6),z(0,.49,0,6,.98,3,ut,r,!0),z(0,.9,0,6.1,.1,3.04,lt,r),i===5)cm(r);else if(i===6){let a=Ue(0,1.01,0,r);a.scale.setScalar(.834),uh(a)}else{let a=i===7?2.75:5.2;z(0,1+a/2,0,4,a,2.71,qe,r,!0),gt("@",-.63,a*.5+1,1.39,2.32,1.21,r,0,"#ffc455");for(let l=0;l<3;l++){let c=Ue(1.21,1.57+l*(a-.9)/3,1.37,r);i===7&&c.scale.setScalar(.53),Me(0,0,0,.607,.07,ut,c,36).rotation.x=ge/2,yt(0,0,.043,.49,.029,[lt,nr,jt][l],c);for(let h=0;h<11;h++){let u=h*St/11;z(.29*Math.cos(u),.29*Math.sin(u),.049,.35,.131,.066,6580598,c,!0).rotation.z=u+.42}Me(0,0,.099,.161,.059,qe,c,32).rotation.x=ge/2,gt("@",0,0,.134,.24,.133,c)}for(let l=0;l<26;l++)z(-1.8+l*.09,1.19,1.362,.043,.16,.037,7896970,r);for(let l=0;l<38;l++)z(0,1+a,l*.067-1.24,3.68,.06,.029,ut,r);for(let l of[-1,1])for(let c=0;c<15;c++)z(l*2.013,1+a*.49,c*.094-.54,.045,a*.83,.032,ut,r)}let o=[lt,jt,nr,jn][i-5];z(0,.188,1.533,5.8,.04,.057,o,r),gt(e,0,.53,1.56,4.2,.75,r);for(let a of[-1,1])for(let l=0;l<3;l++)z(a*(2.29+l*.185),.5,1.553,.072,.396,.04,o,r).rotation.z=a*.4}function vM(){gn.forEach(([i,,e,t,n],s)=>{let r=Ue(e,0,t,je);r.rotation.y=n,Me(0,.043,0,1.55,.082,ut,r,32),yt(0,.11,0,1.44,.058,jt,r,!0),yt(0,.11,0,1.23,.021,Jt,r,!0),gt("@",0,.097,0,1.8,.95,r,0,"#ffffff").rotation.x=-ge/2,r=Ue(e,0,t),r.rotation.y=n;let o=s===0?1:-1;z(o*2.56,1.27,-.47,.16,2.54,.17,ut,r),z(o*2.56,2.4,-.47,4.05,.97,.22,ut,r),z(o*2.56,2.91,-.47,4.05,.067,.23,jt,r),gt(String(s+1).padStart(2,"0")+"  "+i,o*2.56,2.4,-.34,3.96,.68,r),gt(String(s+1).padStart(2,"0")+"  "+i,o*2.56,2.4,-.6,3.96,.68,r,ge);let a=ft(new Ws(.38),jt,e,1.81,t,Zt);po.push(a),a.userData.sign=r})}function Wm(){Im(),yM(),Pm(Qn),pM(),gM(),xM(),Hm(is,Qn),Gm(Qn),[5,6,7,8].forEach(_M),vM()}function Xm(){Lm(Qn),Um(Qn),Nm(Qn),An(je)}function qm(){let i=Dm(),e=Fm();return(t,n)=>{i(t,n),e(t,n)}}function yM(){pf(),Qn(29.4,19.2,4.3,4.3),fm(is),z(-18,.56,16.26,5.59,.95,.21,qe,je),z(-18,1.05,16.26,5.6,.055,.25,jt,je),gt("音浪派对",-18,.57,16.39,4.82,.816,je),Qn(-18,12.5,7.4,7.4)}function Ff(i){try{window.parkStart?.(i)}catch{}}Wm();var MM=qm();Xm();Mm(vh);var Mt=0,ei=0,Fe=-1,Ni=-1,Ha=0,As=0,Wa=.136,Rh=0,Xa=0,Gf=0,jm=!1,$a=!1,Qm=0,Ih=null,yo=null,qa=0,Ya=0,wi=!1,e0=!1,Nf=0,Of=0,xn=de(0,1.66,41),fr={},Cn={stamps:[],coins:[]},t0=window.lobby.saveKey,Wf=document.body.classList.contains("touch"),Xf=!1,yh=!1,Bf=!1,Mh=Qf({exit:()=>os(),win:()=>Za(10),note:rn}),Ph=()=>Xf||window.lobby.blocked()||Mh.active();try{let i=JSON.parse(localStorage.getItem(t0));i?.stamps&&i.coins&&(Cn=i)}catch{}function qf(){H("stamps").textContent=Cn.stamps.length,H("gems").textContent=Cn.coins.length,po.forEach((i,e)=>i.material.color.setHex(Cn.stamps.includes(e)?16765768:2682623));try{localStorage.setItem(t0,JSON.stringify(Cn))}catch{}}var bh=()=>Cn.coins.length===20&&Cn.stamps.length===gn.length;po.forEach(i=>i.material=i.material.clone());qf();var n0=[[-5.9,24],[5.8,16],[-17,37],[18,40],[-28,34],[35,26],[-23,10],[13,4],[-36,7],[-44,-15],[41,-11],[-6,-20],[20,-29],[-20,-37],[32,-39],[0,-44],[2,50],[48,44],[-46,44],[46,-41]].map(([i,e],t)=>{let n=Ue(i,1.35,e);n.visible=!Cn.coins.includes(t);let s=new Ws(.24);ft(s,Ia,0,0,0,n).scale.y=1.32;let r=ft(s,new Pt({color:16775836,wireframe:!0}),0,0,0,n);return r.scale.y=1.32,yt(0,0,0,.33,.011,jn,n,!1,28),n}),ja=window.lobby.audio;function rn(...i){ja?.note(...i)}function bM(){[523,659,784,1046].forEach((i,e)=>rn(i,.35,e*.1))}function Mo(i){H("toast").textContent=i,H("toast").hidden=!1,Nf=Mt+2.5}function Za(i){Cn.stamps.includes(i)?Mo("体验完成　"+gn[i][0]):(Cn.stamps.push(i),qf(),Mo(bh()?"全收集达成 · 金色庆典已解锁":gn[i][0]+"　已盖章")),bM()}function Lh(i,e=!1){Gf=i,jm=i===2,Tm(i);let t=["晴昼","黄昏","夜晚"][i];H("time").firstElementChild.innerHTML=['<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>','<path d="M3 17h18M6 21h12M6 14a6 6 0 0 1 12 0M12 2v2M3 6l2 2M21 6l-2 2"/>','<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>'][i],H("time").title=t+" · 切换时段 (N)",e&&Mo(t)}function i0(){Fe!==0&&Lh((Gf+1)%3,!0)}function SM(){$a&&Mt>=Qm&&Yf(!1)}function Yf(i){$a=i,wm(i),Qm=Mt+60,H("rain").setAttribute("aria-pressed",String(i)),H("rain").title=i?"停止降雨 (R)":"阵雨 (R)",Mo(i?"阵雨 · 60 秒":"雨停")}Lh(2);function mo(i){Ye.lookAt(i),Ye.rotateY(Rh),Ye.rotateX(Xa)}function rs(){document.exitPointerLock?.(),fr={},Ih=null,yo=null,qa=Ya=0,H("stick").firstElementChild.style.transform=""}function Sh(i){if(Cs(),os(),i<0)xn.set(0,1.66,41),As=0,Wa=.136;else{let[,,e,t,n]=gn[i];xn.set(e+Math.sin(n)*2.15,1.66,t+Math.cos(n)*(i===9||i===0?3.45:2.15)),As={1:1.21,2:-1.233}[i]??n,Wa={0:.56,1:.14,2:.232,6:.278,9:.256,10:.38}[i]??.15}Ha=0,Of=0,rn()}var s0=[["笔记本",1,2,3,4],["显卡",5,6],["鼠标",16,17,18,7,8],["键盘",12,13],["耳机",21,22,14,15],["显示器",19,20],["品牌标志",9,10,11]],hr=0,go=0,Dh={2:["斜视","俯视","侧视"],4:["左斜视","右斜视","正面"],5:["正面","背面","斜视"]},Ym;function Qa(i=0){let e=i!==3;H("model").hidden=H("angles").hidden=!e,H("product").hidden=H("browse").hidden=e,Array.from(H("angles").children).forEach((t,n)=>t.setAttribute("aria-pressed",n===i)),e&&(Dh[hr].forEach((t,n)=>H("angles").children[n].textContent=t),Ym??(Ym=dm(H("model"))),Ym(hr,i))}Array.from(H("angles").children).forEach((i,e)=>i.onclick=()=>Qa(e));H("inspect").onclick=()=>Qa();function Uh(i,e=0){Qa(3),H("inspect").hidden=!Dh[i];let[t,...n]=s0[i];hr=i,go=(e+n.length)%n.length,H("product").src=ch[n[go]],H("product").alt=t+" "+(go+1),H("pageNo").textContent=go+1+" / "+n.length,Array.from(H("categories").children).forEach((s,r)=>s.setAttribute("aria-pressed",r===i))}s0.forEach(([i],e)=>{let t=document.createElement("button");t.textContent=i,t.onclick=()=>{Uh(e),Dh[e]&&Qa()},H("categories").append(t)});H("prev").onclick=()=>Uh(hr,go-1);H("next").onclick=()=>Uh(hr,go+1);H("bookClose").onclick=Cs;function r0(){wi||Rs(Fe)||(rs(),wi=!0,H("book").hidden=!1,H("hint").hidden=!0,Uh({0:0,1:1,2:2,5:3,9:4,6:5}[Fe<0?Ni:Fe]??hr),Dh[hr]&&Qa())}H("album").onclick=r0;function Cs(){H("book").hidden=!0,H("modal").hidden=!0,wi=!1,fr={}}function wh(i=!1){if(!Rs(Fe)){if(wi){Cs();return}!i&&Fe!==-1&&os(),H("tools").classList.remove("opened"),rs(),wi=!0,H("modal").hidden=!1,H("hint").hidden=!0,H("heading").textContent=i?"操作指南":"乐园地图　/　快速传送",H("info").hidden=!i,H("grid").hidden=i,H("list").replaceChildren(),[["返回入口",""],...gn].forEach(([e,t],n)=>{let s=document.createElement("button");s.innerHTML="<i>"+(n?String(n).padStart(2,"0"):"↗")+"</i><span>"+e+(n?"<small>"+t+"</small>":"")+"</span><b>"+(Cn.stamps.includes(n-1)?"✓":"›")+"</b>",n>0&&Cn.stamps.includes(n-1)&&s.querySelector("b").classList.add("marked"),s.onclick=()=>Sh(n-1),H("list").append(s)}),Zf(H("map"),!0)}}function o0(){if(Cs(),Fe===11){os();return}Fe===-1&&(Fh(11),H("status").hidden=!0)}H("skyline").onclick=o0;function Zf(i,e){let t=i.getContext("2d"),n=i.width,s=n/127;t.resetTransform(),t.clearRect(0,0,n,n),t.translate(n/2,n/2),t.scale(s,s),t.fillStyle="#243a50",t.beginPath(),t.roundRect(-51,-51,102,102,e?5:28),t.fill();function r(l,c,h){t.strokeStyle=c,t.lineWidth=h,t.beginPath(),l.forEach(([u,d])=>t.lineTo(u,d)),t.stroke()}r([[0,47],[0,-42]],"#546980",10);for(let l of[-30,0,21,34])r([[-40,l],[36,l]],"#546980",4);r([[-28,-31],[-28,35]],"#546980",4),r(Array.from({length:101},(l,c)=>{let h=Si(c/100);return[h.x,h.z]}),"#ee4262",1.4),t.fillStyle="#0f192a",t.fillRect(-7.3,-14.7,14.6,7.4);for(let l of[-1,1])t.fillRect(8.5*l-3.3,4.35,6.6,5.3);function o(l,c,h,u){t.fillStyle=u,t.beginPath(),t.arc(l,c,h,0,St),t.fill()}n0.forEach(l=>{l.visible&&o(l.position.x,l.position.z,e?1.07:1.38,"#ffe35c")}),t.textAlign="center",t.textBaseline="middle",gn.forEach(([,,l,c],h)=>{o(l,c,e?3.1:3.4,Cn.stamps.includes(h)?"#ffd468":"#7ceafb"),t.fillStyle="#101624",t.font="bold 5.2px Arial",t.fillText(h+1,l,c+.4)}),t.fillStyle="white",t.font="bold 8px Arial",t.fillText("N",0,-56),t.translate(Ye.position.x,Ye.position.z);let a=Ye.getWorldDirection(de());t.rotate(Math.atan2(a.x,-a.z)),t.beginPath(),t.moveTo(0,-6),t.lineTo(4,4),t.lineTo(0,2),t.lineTo(-4,4),t.closePath(),t.strokeStyle="#101628",t.lineWidth=2,t.stroke(),t.fill()}H("map").onclick=i=>{let e=Bi(H("map")),t=In(i),n=gn.findIndex(([,,s,r])=>Math.hypot((t.x-e.left)/e.width*127-63.5-s,(t.y-e.top)/e.height*127-63.5-r)<6);n!==-1&&Sh(n)};function a0(){window.lobby.fullscreen(!0)}H("close").onclick=Cs;H("minimap").onclick=()=>wh();H("help").onclick=()=>wh(!0);H("time").onclick=i0;H("rain").onclick=()=>Yf(!$a);H("full").onclick=a0;H("action").onclick=()=>Fh(Ni);H("end").onclick=H("quit").onclick=()=>os();function Zm(i,e){Fe===-1?(As-=i,Wa=hn.clamp(Wa-e,-1.46,1.46)):(Rh-=i,Xa=hn.clamp(Xa-e,-1.2,1.2))}var zf=0,kf=0;H("world").onpointerdown=i=>{if(Ph()||wi)return;if(H("tools").classList.remove("opened"),Fe===0){AM(i);return}let e=In(i);if(zf=e.x,kf=e.y,H("hint").hidden=!0,i.pointerType==="mouse"&&!document.pointerLockElement)try{H("world").requestPointerLock?.()?.catch(()=>{})}catch{}Ih=i.pointerId,H("world").setPointerCapture(i.pointerId)};H("world").onpointermove=i=>{if(!(Ph()||wi)){if(document.pointerLockElement===i.target)Zm(i.movementX*.0027,i.movementY*.0027);else if(Ih===i.pointerId){let e=i.pointerType==="touch"?.005:.003,t=In(i);Zm((t.x-zf)*e,(t.y-kf)*e),zf=t.x,kf=t.y}}};H("world").onlostpointercapture=()=>Ih=null;function l0(i){let e=Bi(H("stick")),t=In(i),n=(t.x-e.left-e.width/2)/(e.width*.35),s=(t.y-e.top-e.height/2)/(e.height*.35),r=Math.max(1,Math.hypot(n,s));qa=n/r,Ya=s/r,H("stick").firstElementChild.style.transform="translate("+qa*e.width*.3+"px,"+Ya*e.height*.3+"px)"}H("stick").onpointerdown=i=>{yo=i.pointerId,H("stick").setPointerCapture(yo),l0(i),H("hint").hidden=!0};H("stick").onpointermove=i=>{yo===i.pointerId&&l0(i)};H("stick").onlostpointercapture=()=>{yo=null,qa=Ya=0,H("stick").firstElementChild.style.transform=""};H("jump").onpointerdown=c0;function c0(){Fe===-1&&xn.y<1.73&&(Ha=7,rn(310,.19))}Wf&&(H("hint").textContent="左手移动　右手转向",H("minimap").querySelector("span").textContent="地图");addEventListener("keydown",i=>{if(i.repeat||Ph())return;let e=i.code;if(e==="Escape"||e==="KeyQ"){wi?Cs():Fe>=0?os():H("hud").hidden=!1;return}if(wi){e==="KeyM"||e==="KeyH"||e==="KeyG"?Cs():!H("book").hidden&&e==="ArrowLeft"?H("prev").click():!H("book").hidden&&e==="ArrowRight"&&H("next").click();return}if(e==="Tab"&&!Rs(Fe)){i.preventDefault(),window.lobby.choose();return}if(e==="KeyG"){r0();return}if(e==="KeyC"){o0();return}if(Rs(Fe)){if(Fe===6){e==="KeyR"&&ur.state.phase==="end"&&ur.reset();return}let t=["KeyD","KeyF","KeyJ","KeyK"].indexOf(e);t>=0&&Eh(t);return}fr[e]=!0,H("hint").hidden=!0,e==="Space"&&(i.preventDefault(),c0()),e==="KeyE"&&Fe<0&&Fh(Ni),e==="KeyM"&&wh(),e==="KeyH"&&wh(!0),e==="KeyF"&&a0(),e==="KeyN"&&i0(),e==="KeyR"&&Yf(!$a),e==="KeyV"&&H("sound").click(),e==="KeyP"&&(H("hud").hidden=!H("hud").hidden)});addEventListener("keyup",i=>fr[i.code]=!1);addEventListener("blur",rs);document.addEventListener("visibilitychange",()=>{e0=document.hidden});var Ui=i=>fr[i]?1:0;function h0(){return[Ui("KeyD")+Ui("ArrowRight")-Ui("KeyA")-Ui("ArrowLeft")+qa,Ui("KeyS")+Ui("ArrowDown")-Ui("KeyW")-Ui("ArrowUp")+Ya]}function u0(i){let[e,t]=h0(),n=Math.hypot(e,t),s=(Ui("ShiftLeft")||Ui("ShiftRight")||yo!==null?12:6.8)*i/Math.max(1,n);Mt<Of&&(s*=1.6);let r=xn.x+(e*Math.cos(As)+t*Math.sin(As))*s,o=xn.z+(t*Math.cos(As)-e*Math.sin(As))*s,a=(h,u)=>Math.abs(h)<53&&Math.abs(u)<53&&!vh.some(([d,f,m,x])=>Math.abs(d-h)<m&&Math.abs(f-u)<x);a(r,xn.z)&&(xn.x=r),a(xn.x,o)&&(xn.z=o),Ha-=18*i,xn.y=Math.max(1.66,xn.y+Ha*i),xn.y===1.66&&(Ha=0),Ye.position.copy(xn),Ye.position.y+=Math.sin(Mt*11)*Math.min(1,n)*.037,Ye.rotation.set(Wa,As,0,"YXZ");let l=-1,c=3.8;gn.forEach(([,,h,u],d)=>{let f=Math.hypot(xn.x-h,xn.z-u);f<c&&(c=f,l=d)}),Ni!==l&&(Ni=l,H("action").hidden=l<0,l>=0&&(H("hint").hidden=!0,H("action").innerHTML="<strong>E</strong>"+gn[l][0]+"<small>"+gn[l][1]+"</small>")),n0.forEach((h,u)=>{h.visible&&(h.rotation.y=Mt*1.7+u,h.position.y=1.35+Math.sin(Mt*2.5+u)*.19,xn.distanceTo(h.position)<1.54&&(Cn.coins.push(u),h.visible=!1,Of=Mt+3.5,qf(),rn(880),rn(1320,.22,.09),Mo(bh()?"全收集达成 · 金色庆典已解锁":"晶体 +1　疾跑加速")))})}var Rs=i=>i>=5&&i<8||i===9,Ja=-1,Fi=0,Vf=0,ss=[],xo=0,Ka="",bo=0,Jf=["D","F","J","K"].map((i,e)=>{let t=document.createElement("button");return t.textContent=i,t.style.setProperty("--c",["#ff163b","#f2f5fc","#f2f5fc","#ff163b"][e]),t.onpointerdown=n=>{n.button===0&&(n.preventDefault(),Eh(e))},t.onclick=n=>{n.detail===0&&Eh(e)},H("tiles").append(t),t});function So(i,e=!0){Ja!==i&&(Ja=i,Jf.forEach((t,n)=>t.classList.toggle("lit",n===i)),Fe===5&&Ch.length&&Ch.forEach((t,n)=>t.hidden=i!==n),i>=0&&e&&rn([392,494,587,784][i],.25))}function f0(){So((Ja+1+Math.floor(Math.random()*3))%4)}function d0(){ss.push(Math.floor(Math.random()*4)),bo=Mt+.42,xo=0,So(-1)}function Ga(i,e){Ka||(H("beatTrack").hidden=!0,Ka=e,H("challenge").textContent=(i?"挑战成功　":"再试一次　")+e,H("score").textContent="点击任意键帽重玩",So(-1),i?Za(Fe):rn(150,.38))}var wM=[0,1,2,3,1,1,2,0,3,2,1,0,2,3,2,0],Th=wM.map((i,e)=>{let t=document.createElement("i");return t.style.left=i*25+2+"%",t.style.background=Jf[i].style.getPropertyValue("--c"),H("beatTrack").append(t),{el:t,lane:i,at:1.65+e*.55,played:!1,hit:!1}});function TM(){let i=Mt-bo,e=H("beatTrack").clientHeight;for(let t of Th){let n=t.at-i;t.el.hidden=t.hit||n>1.5||n<-.2,t.el.hidden||(t.el.style.transform="translateY("+((.88-n*.6)*e-5)+"px)"),!t.played&&n<=0&&(t.played=!0,rn([330,392,494,587][t.lane],.3),rn(92,.17,0,"triangle"))}if(i>Th.at(-1).at+.32){Ga(Fi>=10,Fi+" / 16");return}H("challenge").textContent="命中 "+Fi+" / 16",H("score").textContent="色块到白线时按对应键，命中 10 次过关"}function p0(){if(Fe===6){ur.reset();return}if(H("beatTrack").hidden=Fe!==9,Fe===9){bo=Mt;for(let i of Th)i.played=i.hit=!1}Ka="",Fi=0,ss=[],So(-1),Vf=Mt+(Fe===5?13:0),Fe===5&&f0(),Fe===7&&d0()}function Eh(i){if(Ka){p0();return}if(Fe===9){let e=Th.find(t=>!t.hit&&Math.abs(Mt-bo-t.at)<=.2);e&&(e.hit=!0,e.lane===i?(Fi++,rn(988,.13),So(i,!1)):rn(145));return}if(Fe===5)i===Ja?(Fi++,f0(),Fi===12&&Ga(!0,"12 分")):(Fi=Math.max(0,Fi-1),rn(150));else if(Fe===7&&Mt>bo+ss.length*.72){if(ss[xo]!==i)return Ga(!1,"顺序有误");rn([392,494,587,784][i],.22),xo++,xo===ss.length&&(xo===5?Ga(!0,"5 轮"):d0())}}function EM(i=0){if(Fe===6){ur.frame(i);return}if(Ka)return;if(Fe===9){TM();return}let e="",t="";if(Fe===5){if(e=String(Fi).padStart(2,"0")+" / 12",t="按亮起的键　　"+Math.max(0,Vf-Mt).toFixed(1)+" s",Mt>=Vf)return Ga(!1,"时间到")}else{let n=(Mt-bo)/.72,s=n<ss.length;So(n>=0&&s&&n%1<.68?ss[Math.floor(n)]:-1),e=s?"记住亮灯顺序":"按顺序重复　"+xo+" / "+ss.length,t="第 "+ss.length+" / 5 轮"}H("challenge").textContent=e,H("score").textContent=t}var Jm=[14.8,28,25,15,16,0,0,0,21],Fn=0,m0=0,ar=0,za=0,ka=0,Kf=Array.from({length:10},(i,e)=>{let t=38,n=(e+1)*St/11,s=Ue(t*Math.sin(n),38+Math.sin(n*2)*4+Math.cos(n)*3,-t*Math.cos(n));return s.rotation.y=ge/2-n,yt(0,0,0,3.49,.23,jt,s),yt(0,0,0,3.82,.065,jn,s),s.visible=!1,s}),Is=Ue(0,0,0,Ye);Zt.add(Ye);z(0,-.626,-1.05,1.54,.21,.3,qe,Is,!0);z(0,-.523,-1.05,1.4,.012,.051,lt,Is);z(0,-.576,-.919,.47,.15,.09,ut,Is,!0);gt("ROG",0,-.546,-.869,.19,.054,Is);for(let i of[-1,1]){let e=Ue(.67*i,-.49,-.76,Is);z(0,0,0,.154,.18,.95,6559268,e,!0).rotation.x=-.25,dt(de(-.17*i,-.02,-.3),de(0,.152,-.04),.033,_i,e,16),dt(de(0,.152,-.04),de(.06*i,.16,.17),.042,qe,e,24);for(let t=0;t<9;t++)z(-i*(.268+t*.033),-.022,-.19,.014,.009,.064,t<6?_i:ln,e).rotation.y=-i*.34;for(let t=0;t<2;t++)Me(.016,-.03+t*.045,-.34+t*.18,.019,.026,_i,e,6)}Is.visible=!1;var g0=1488*11+6040,lr=new Float32Array(g0*3),cr=new Float32Array(g0*3),vo=new xt;vo.setAttribute("position",new en(lr,3));vo.setAttribute("color",new en(cr,3));var el=new Hs(vo,new Dt({vertexColors:!0,transparent:!0,blending:Dn,depthWrite:!1,vertexShader:"varying vec3 col; void main(){vec4 p=modelViewMatrix*vec4(position,1.);col=color;gl_PointSize=clamp(570./-p.z,2.,24.);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 col;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(col,exp(-d*d*124.)+.065*exp(-d*d*14.));}"}));el.frustumCulled=!1;Zt.add(el);el.visible=!1;var x0=[],Km=Ot(104,58,i=>mn(i,52,29,102)).image.getContext("2d").getImageData(0,0,104,58).data;for(let i=1;i<57;i++)for(let e=1;e<103;e++){let t=(i*104+e)*4+3;if(Km[t]<118)continue;let n=[-4,4,416,-416].some(s=>Km[t+s]<118);x0.push([(e-52)*.324,(29-i)*.382,ht()*St,ht(),n])}var _o=[],Va=-1;function AM(i){if(Fe!==0||yh)return;let e=In(i),t=e.x/kn.width*2-1,n=1-e.y/kn.height*2,s=de(t,n,.55).unproject(Ye).sub(Ye.position).normalize();if(s.z>-.04)return;let r=Ye.position.clone().addScaledVector(s,(-10-Ye.position.z)/s.z);_o.push({x:r.x,y:r.y,z:r.z,t:Mt,c:new Le([16736564,16765827,5102079,16726141][Math.floor(Math.random()*4)])}),rn(110,.44,0,"triangle",.13)}function CM(){if(Math.floor(ei*3)!==Va){Va=Math.floor(ei*3);let n=(Va%2?-1:1)*(ei<3.6?7+Math.random()*29:23+Math.random()*14),s=27+Math.random()*15;_o.push({x:n,y:s,z:-8-Math.random()*15,t:Mt,c:new Le(bh()?16756784:[16717617,12840447,16753711,16348484,16768925][Va%5])}),rn(77,.48,0,"triangle",.12)}_o=_o.filter(n=>Mt-n.t<1.83).slice(-8);let i=0;for(let n of _o)for(let s=0;s<186;s++){let r=s*2.4,o=s/93-1,a=Math.sqrt(1-o**2);for(let l=0;l<11;l++){let c=Math.max(0,Mt-n.t-l*.017),h=(1-Math.exp(-c*1.66))*(9+2.25*Math.sin(s*43.8));lr[i]=n.x+h*Math.cos(r)*a,lr[i+1]=n.y+h*o-2.1*c*c,lr[i+2]=n.z+h*Math.sin(r)*a;let u=(1-c/1.83)*(1-l/11)**2*3.65*(1+.4*Math.sin(s*9+c*22));cr[i++]=n.c.r*u,cr[i++]=n.c.g*u,cr[i++]=n.c.b*u}}let e=n=>(n=hn.clamp(n,0,1),n*n*(3-2*n)),t=bh();for(let[n,s,r,o,a]of x0){let l=e((ei-1.7-o*1.28)*.41),c=e((ei-11.38-o*.91)*.55),h=r+ei*.43,u=(1-l)*24+c*17;lr[i]=n*(1+.31*(1-l))+Math.cos(h)*u,lr[i+1]=37+s+Math.sin(h)*u*.6-(1-l)*9+c*10,lr[i+2]=-16+Math.sin(h*1.5)*u*.65+.21*Math.sin(ei+n*.19);let d=Math.exp(-((n+21-(ei-5.6)*11)**2)*.13),f=(1-c)*e((ei-1.95-o)*.93)*(.58+.42*Math.sin(r*13+ei*2)**2);cr[i++]=f*(a?6:4.3),cr[i++]=f*((a?.44:.04)+(t?2.2:0)+3.3*d),cr[i++]=f*((a?.21:.079)+2.3*d)}vo.setDrawRange(0,i/3),vo.attributes.position.needsUpdate=vo.attributes.color.needsUpdate=!0}function Fh(i){if(!(i<0||Fe!==-1||wi)){if(rs(),H("tools").classList.remove("opened"),ja?.scene(i),document.body.classList.add("onRide"),document.body.classList.toggle("flight",i===8),i===10){Fe=10,Ni=-1,H("action").hidden=!0,H("hud").hidden=!0,Mh.start(),Ff(i);return}H("pad").hidden=H("jump").hidden=!0,Fe=i,Ni=-1,Rh=Xa=ei=Fn=0,fr={},H("action").hidden=H("hint").hidden=!0,H("quit").hidden=!1,H("status").hidden=!1,rn(),i===0&&(Bf=!1,m0=Gf,Lh(2),el.visible=!0,Va=-1,_o=[]),(i===1||i===3||i===8)&&(Is.visible=!0),i===8&&(ar=za=ka=0,Kf.forEach(e=>e.visible=!0)),Rs(i)&&(rs(),PM(i),p0()),i>=0&&i<=10&&Ff(i)}}function os(){ja?.scene(-1),Mh.active()&&(Mh.stop(),H("hud").hidden=!1),Fe>=0&&rs(),document.body.classList.remove("onRide","flight"),Rs(Fe)&&(Fe===6&&ur.close(),Ye.clearViewOffset(),jr(),document.body.classList.remove("playing")),Fe===0&&Lh(m0),Fe=-1,Ni=-1,fr={},H("pad").hidden=H("jump").hidden=!1,Is.visible=el.visible=!1,Kf.forEach(i=>i.visible=!1),H("arcade").hidden=H("status").hidden=H("action").hidden=H("quit").hidden=!0}function RM(i){if(Fe===11){Ye.position.set(-22,43,30),mo(de(-11,32,-82)),Mt-Ah>.18&&(Zf(H("mini"),!1),Ah=Mt);return}let e=gn[Fe][0];if(Fe===0&&(Ye.position.set(0,2.25,41),mo(de(0,21,-2)),CM(),ei>6.65&&!Bf)){Bf=yh=!0,rs(),window.lobby.show(t=>{yh=!1,t&&Za(0),os()});return}if(Fe===1){let t=Df[0];Ye.position.copy(t.position),Ye.position.z+=3.08,Ye.position.y+=.33,mo(de(1,5,21))}if(Fe===2){let t=Si(Fn).y,n=(Fn+.0083)%1;Ye.position.copy(Si(n)),Ye.lookAt(Si(n-.001)),Ye.rotateY(ge),Ye.rotateZ(-Oa(n)),Ye.translateZ(2.42),Ye.translateY(1.93),Ye.rotateX(-.13),Ye.rotateY(Rh),Ye.rotateX(Xa),e+="　"+Math.round((.73+(24-t)*.029)*41)+" km/h"}if(Fe===3&&(Ye.position.set(-18,Uf(Fn)+1.63,-28.12),mo(de(-5,1,12))),Fe===4){let t=Mt*.53;Ye.position.set(-32+Math.sin(t)*5.6,3.22+.28*Math.sin(Mt*2.15),22+Math.cos(t)*5.6),mo(de(Ye.position.x+7*Math.cos(t)+1.3*Math.sin(t),2.3,Ye.position.z-7*Math.sin(t)+1.3*Math.cos(t)))}if(Fe===8){let[t,n]=h0(),s=Fn*St;ar=hn.clamp(ar-t*i*10,-11,11),za=hn.clamp(za-n*i*11,-7,11),Ye.position.set((38+ar)*Math.sin(s),38+za,-(38+ar)*Math.cos(s));let r=s+.43;mo(de((38+ar)*Math.sin(r),38+za,-(38+ar)*Math.cos(r)));for(let o of Kf)o.visible&&Ye.position.distanceTo(o.position)<3.7&&(o.visible=!1,ka++,rn(920));e="穿环 "+ka+" / 10　"+(Wf?"摇杆控制 · 5 环过关":"W S 升降 · A D 横移 · 5 环过关")}H("status").textContent=Fe===0?"点击夜空放烟花":e+"　"+Math.floor(Fn*100)+"%",H("status").dataset.product=gn[Fe][1],Fn>=.99999&&(Fe!==8||ka>=5?Za(Fe):Mo("穿过 "+ka+" 环　达到 5 环可盖章"),os())}var Hf=performance.now(),Ah=-1;function _0(i){requestAnimationFrame(_0);let e=Math.max(0,Math.min(.09,(i-Hf)/1e3));if(Hf=i,e0||wi||Ph()||yh)return;if(Mt+=e,ei+=e,SM(),Rs(Fe)){EM(e),H("status").hidden=!0,Mt>Nf&&(H("toast").hidden=!0);return}MM(jm,Mt),Fe>=0&&Jm[Fe]&&(Fn=Math.min(1,Fn+e/Jm[Fe]*(Fe===2?.73+(24-Si(Fn).y)*.029:1)));for(let n of is)n(Mt,Fe,Fn);po.forEach((n,s)=>{let r=xn.distanceTo(n.position);n.visible=Fe<0&&Ni!==s&&r<11,n.userData.sign.visible=Fe<0&&Ni!==s&&r<10,n.rotation.y=Mt*2,n.position.y=1.78+Math.sin(Mt*2+s)*.2}),Fe<0?u0(e):RM(e),Mt>Nf&&(H("toast").hidden=!0),Fe<0&&Mt-Ah>.18&&(Zf(H("mini"),!1),Ah=Mt);let t=Fe===2?1-Si(Fn).y/29:Fe===8?.65:Fe===3&&Fn>.63&&Fn<.78?1:0;ja?.breeze(t,$a),Cf(Mt)}requestAnimationFrame(_0);var ur,Ch=Jf.map((i,e)=>{let t=document.createElement("button");return t.className="keyMarker",t.textContent=i.textContent,t.hidden=!0,t.onclick=()=>Eh(e),H("arcade").append(t),t});function IM(i,e){let t=new _t().makeRotationX(-.39).setPosition(0,2.68,0),n=new _t().makeRotationY(-ge/2).setPosition(14,0,32);Ye.updateMatrixWorld(),Ch.forEach((s,r)=>{let o=de((372+[0,64,256,320][r]-720)*6/1280,.534375,.23),a=c=>o.clone().add(de(c,0,0)).applyMatrix4(t).applyMatrix4(n).project(Ye),l=a(0);Object.assign(s.style,{left:(1+l.x)*i/2+"px",top:(1-l.y)*e/2+"px",width:Math.abs(a(.275).x-l.x)*i/2+"px"}),s.hidden=Ja!==r})}H("mark").src=H("eye").src;function PM(i){document.body.classList.add("playing"),H("arcade").hidden=!1,H("title").textContent=gn[i][0],H("brand").textContent=gn[i][1],H("deck").hidden=i===6,H("range").hidden=i!==6,H("arcade").classList.toggle("oled",i===6),i===6&&(ur??(ur=sm(()=>Za(6),rn))),po.forEach(e=>{e.visible=e.userData.sign.visible=!1}),$f()}function $f(){if(!Rs(Fe))return;let i=kn.width,e=kn.height,t=i/e<1.05,n=.31*i,s=.51*e;if(t&&(n=i*.5,s=e*.316),Fe===6){let r=Math.min(i*.932,e*1.42),o=r*9/16;n=i*.5,s=e*(t?.485:.451),Object.assign(H("range").style,{left:n-r/2+"px",top:s-o/2+"px",width:r+"px",height:o+"px"}),ur.resize(r);let a=3.78*.834*e/(o*2*Math.tan(Ye.fov*ge/360));Ye.position.set(-14+.182*.834+a,1.01+3.79*.834,32),Ye.rotation.set(0,ge/2,0)}else{let[r,o,a,l,c,h,u]={5:[14,2.66,32,-1,.25,.109,6.96],7:[0,2.6,-22,.38,.17,-1,6.1],9:[-17,4.78,12.1,.01,.02,1,12.05]}[Fe],d=Math.min(i*(t?.96:.577),e*(t?.44:.82)*(Fe===9?1.27:Fe===7?1.24:1.65)),f=u*e/(d*2*Math.tan(Ye.fov*ge/360));Ye.position.copy(de(r,o,a)).addScaledVector(de(l,c,h).normalize(),f),Ye.lookAt(r,o,a)}Ye.setViewOffset(i,e,i*.5-n,e*.5-s,i,e),Fe===5?IM(i,e):Ch.forEach(r=>r.hidden=!0),Cf(Mt)}addEventListener("resize",$f);H("more").onclick=()=>H("tools").classList.toggle("opened");H("quick").onclick=()=>window.lobby.choose();H("return").onclick=()=>{Fe>=0&&os(),window.lobby.home()};H("tools").addEventListener("click",()=>{H("tools").classList.remove("opened")});H("world").addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("contextmenu",i=>{Wf&&i.preventDefault()});function LM(){Cs(),rs(),Xf=!0,H("tools").classList.remove("opened"),ja?.hush()}function $m(){Xf=!1,Hf=performance.now(),jr(),$f()}window.park={go(i){H("hud").hidden=!1,$m(),i<0?(Sh(-1),H("hint").hidden=!1,Ff(-1)):(Sh(i),u0(0),Fh(i))},hold:LM,resume:$m,release:rs,note:rn,stamps:()=>Cn.stamps};})();

};
/*The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
