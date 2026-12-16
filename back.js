/* loading screen + content chunks for loads that no service worker decorates
   (a first visit, or a worker that has not taken over yet) */
(function(){
 if(window.__jinoBoot)return; window.__jinoBoot=1;
 var ready=function(){try{return typeof SUBJECTS!=="undefined"&&SUBJECTS.ct&&SUBJECTS.ct.titles.length>=5&&SUBJECTS.bio&&SUBJECTS.bio.titles.length>=4&&!!SUBJECTS.mri&&!!DATA.ct4&&!!DATA.bio4&&!!DATA.mri1}catch(e){return false}};
 if(document.getElementById("boot")){
  /* the service worker already put the loading screen and the chunks in the page */
  if(!document.querySelector('script[src*="jino-more"]'))return;
  return;
 }
 var css='#boot{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:16px;background:#f5f3ff;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#4c1d95}#boot .sp{width:38px;height:38px;border-radius:50%;border:4px solid #ddd6fe;border-top-color:#6d28d9;animation:bsp 900ms linear infinite}@keyframes bsp{to{transform:rotate(360deg)}}#boot .t1{font-size:17px;font-weight:800}#boot .t2{font-size:12.5px;color:#6b7280}#boot .btn{margin-top:6px;padding:10px 18px;border-radius:999px;border:0;background:#6d28d9;color:#fff;font-size:14px;font-weight:700}#boot.hide{display:none}';
 var st=document.createElement("style");st.id="bootcss";st.textContent=css;document.head.appendChild(st);
 var el=document.createElement("div");el.id="boot";
 el.innerHTML='<div class="sp"></div><div class="t1">بنجهّز المحاضرات…</div><div class="t2">Loading your lectures</div>';
 (document.body||document.documentElement).insertBefore(el,(document.body||document.documentElement).firstChild);
 var chunks=["figs2.js?v=44","figs3_np.js?v=44","figs3_photo.js?v=44","figs3_tech.js?v=44","extra.js?v=44","jino-more.js?v=44","jino-bio5.js?v=44","jino-ct5.js?v=44"];
 if(!document.querySelector('script[src*="jino-more"]')){
  chunks.forEach(function(src){var s=document.createElement("script");s.src=src;s.async=false;s.defer=true;document.body.appendChild(s)});
 }
 var t0=Date.now(),done=false,slow=false;
 function hide(){if(done)return;done=true;el.className="hide";try{if(typeof render==="function"&&!cur)render()}catch(e){}}
 function askRetry(){if(done||slow)return;slow=true;
  el.innerHTML='<div class="t1">المحاضرات مش وصلت</div><div class="t2">The lectures did not load. Check the connection and try again.</div>';
  var b=document.createElement("button");b.className="btn";b.textContent="حاول تاني · Retry";b.onclick=function(){location.reload()};el.appendChild(b)}
 function tick(){if(done)return;if(ready()){hide();return}if(Date.now()-t0>12000){askRetry();return}setTimeout(tick,50)}
 tick();window.addEventListener("load",function(){setTimeout(tick,80)});
})();
window.__bkHooks={
 key:function(){return cur===null?"null|":String(cur)+"|"+tab},
 ok:function(k){var c=k.split("|")[0];return c==="null"||c==="lab"||c==="plan"||c.indexOf("subj:")===0||(c.indexOf(":")<0)},
 apply:function(k){var p=k.split("|");cur=p[0]==="null"?null:p[0];tab=p[1]||"learn";DR=null;ER=null;qi=0;qscore=0;qmiss=[];qlock=false;fi=0;flipped=false;deck=null;ri=0;rshown=false;rdeck=null;render();window.scrollTo(0,0)},
 isHome:function(){return cur===null},
 goHome:function(){cur=null;render();window.scrollTo(0,0)},
 overlays:[
  function(){var t=document.getElementById("tourcard");if(t&&getComputedStyle(t).display!=="none"){tourEnd();return true}},
  function(){var e=document.querySelector(".fov,.shov");if(e){e.remove();return true}},
  function(){if(typeof fullV!=="undefined"&&fullV){killFull();return true}}
 ],
 wrap:function(sync){var _r=render;render=function(){var r=_r.apply(this,arguments);sync();return r}}
};
/* phone back button: step back inside the app */
(function(){
if(window.__bk)return;
var H=window.__bkHooks;if(!H)return;
window.__bk=1;var stack=[],last=null,pop=0;
function closeTop(){var o=H.overlays||[];for(var i=0;i<o.length;i++){try{if(o[i]())return true}catch(e){}}return false}
function stepBack(){
 if(!H.key)return false;var now=H.key();
 while(stack.length){var k=stack.pop();if(k!==now&&H.ok(k)){pop=1;try{H.apply(k)}finally{pop=0}last=H.key();return true}}
 if(H.isHome&&!H.isHome()&&H.goHome){pop=1;try{H.goHome()}finally{pop=0}last=H.key();return true}
 return false}
window.__bkSync=function(){var n=H.key();if(n!==last){if(!pop&&last!==null){if(stack[stack.length-1]===n)stack.pop();else{stack.push(last);if(stack.length>60)stack.shift()}}last=n}};
function guard(){try{history.pushState({g:1},"")}catch(e){}}
try{history.replaceState({b:1},"")}catch(e){}
var armed=0,EV=["pointerup","touchend","click","keydown"];
function arm(){if(armed)return;armed=1;EV.forEach(function(t){removeEventListener(t,arm,true)});guard()}
EV.forEach(function(t){addEventListener(t,arm,true)});
addEventListener("popstate",function(){
 var s=history.state;if(s&&s.g)return;
 if(closeTop()||(H.step?H.step():stepBack())){guard();return}
 history.back()});
last=H.key?H.key():null;
if(H.wrap)H.wrap(window.__bkSync);
})();
