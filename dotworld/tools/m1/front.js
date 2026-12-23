
/* 2026-12-23 수학 1학기 여섯 단원 + 한 단계씩 읽는 풀이 — index.html 을 새로 만들어도 지워지지 않게 여기에 둠
   · 문제와 풀이 만드는 코드: qb-@HASH@.js (만드는 원본은 dotworld/tools/m1 폴더)
   · 단원 번호 11~16 = 1학기 1~6단원. 일일 퀘스트에는 12/24부터 섞임, 배움터·평가에는 바로 나옴 */
if(typeof qzLoad==='function'&&typeof QZ_U==='object'&&QZ_U.math&&!QZ_U.math.some(u=>+u[0]===11))(()=>{
 const FILE='qb-@HASH@.js',FROM='2026-12-24';
 QZ_U.math.unshift([11,'자연수의 혼합 계산'],[12,'약수와 배수'],[13,'규칙과 대응'],[14,'약분과 통분'],[15,'분수의 덧셈과 뺄셈'],[16,'다각형의 둘레와 넓이']);
 const st=document.createElement('style');st.textContent='.kc{display:inline-block;margin:0 7px 0 0;padding:0 7px;border:1px solid rgba(120,95,40,.45);border-radius:4px;font-size:13px;font-weight:700;line-height:1.55;color:#6b5220;background:rgba(255,255,255,.55)}.wl{display:grid!important;grid-template-columns:22px minmax(0,1.1fr) minmax(0,1fr);gap:4px 10px;align-items:center;padding:7px 0;border-top:1px solid rgba(120,95,40,.16);font-size:15.5px;line-height:1.5;color:#4a3f26;text-align:left}.wl:first-of-type{margin-top:8px}.wl>i{font-style:normal;width:20px;height:20px;border-radius:50%;background:#e14b4b;color:#fff;font-size:12px;font-weight:700;line-height:20px;text-align:center}.wl>span{min-width:0;word-break:keep-all;overflow-wrap:anywhere}.wl>b,.qz-exp .wl>b,.dqw .wl>b{min-width:0;margin:0;color:#2b2b33;font-weight:700;word-break:keep-all;overflow-wrap:anywhere}.wl.e{grid-template-columns:74px minmax(0,1fr);align-items:baseline}.wl.e>span{color:#8a7a52;font-weight:700;font-size:14px}.wl.e>b,.qz-exp .wl.e>b,.dqw .wl.e>b{font-weight:500}.wl.e:first-of-type>b{font-weight:700}.wl .frac{font-size:.92em}.qz-it:not(:has(.qz-ch)) .wl.ot,.dqw .wl.ot{display:none!important}.dqw .r.wy{display:block}.dqw .r.wy>b{display:none}@media (max-width:640px){.wl{grid-template-columns:22px minmax(0,1fr)}.wl>b{grid-column:2}.wl.e{grid-template-columns:66px minmax(0,1fr)}.wl.e>b{grid-column:auto}}.qz-ct{white-space:nowrap}';document.head.appendChild(st);
 /* 문제 받기: 원래 문제를 받은 뒤 1학기 문제와 풀이를 더함 */
 const L0=qzLoad;let ld=null;
 const more=()=>window.__MP?Promise.resolve():new Promise(ok=>{const s=document.createElement('script');s.src=FILE;s.async=true;s.onload=ok;s.onerror=ok;document.head.appendChild(s);});
 qzLoad=function(){if(window.__QB&&window.__QB.__mp)return Promise.resolve(window.__QB);if(ld)return ld;return ld=Promise.all([L0(),more()]).then(([B])=>{try{if(window.__MP)window.__MP.enrich(B);}catch(e){console.warn('풀이',e);}ld=null;return B;}).catch(e=>{ld=null;throw e;});};
 /* 풀이 글: 줄마다 한 칸 */
 const W0=whyH;whyH=function(t){t=String(t==null?'':t);if(!t.includes('\t'))return W0(t);let n=0;return t.split('\n').map(l=>{const e=l[0]==='*',[a,b]=(e?l.slice(1):l).split('\t');return '<span class="wl'+(e?' e'+(a==='다른 보기'?' ot':''):'')+'">'+(e?'':'<i>'+(++n)+'</i>')+'<span>'+W0(a)+'</span><b>'+W0(b||'').replace(/¶/g,'<br>')+'</b></span>';}).join('');};
 const dot=()=>document.querySelectorAll('#qzL .qz-exp').forEach(x=>{if(x.querySelector('.wl')&&/ · <span class="wl/.test(x.innerHTML))x.innerHTML=x.innerHTML.replace(' · <span class="wl','<span class="wl');});
 [['evRender'],['qzRender']].forEach(([k])=>{const f=window[k];if(typeof f==='function')window[k]=function(){const r=f.apply(this,arguments);try{dot();}catch(e){}return r;};});
 /* 팁에는 답을 알 수 있는 풀이 대신 예전 한 줄을 씀 */
 if(typeof dqRow==='function'){const R0=dqRow;dqRow=function(s,key){const R=R0(s,key);if(R){const [k,i]=String(key).split(':'),r=qzRows(s,k)[+i];if(r&&r.w0!=null)R.w0=r.w0;}return R;};}
 if(typeof dqTip==='function'){const T0=dqTip;dqTip=function(s,R){return T0(s,R&&R.w0!=null?Object.assign({},R,{why:R.w0}):R);};}
 if(typeof dqKeys==='function'){const K0=dqKeys;let on=null;dqKeys=function(s){const L=K0(s);if(s!=='math')return L;const o=dayKey()>=FROM;if(on!==null&&on!==o)DQ.ord={};on=o;return o?L:L.filter(k=>+String(k).split(':')[0]<11);};}
 /* 사회: 교과서 차시별 핵심 개념 95개를 하나씩 돌아가며 냄. 직접 쓰기는 핵심 낱말만. 문제 풀기·평가 뽑기는 바로, 일일 퀘스트는 12/24부터 */
 const qn=()=>dayKey()>=FROM,HD=q=>!!(window.__MP&&window.__MP.hard&&window.__MP.hard.has(q));let inQz=false,tcon=null;
 const rot=(L,co,sh)=>{const G={};let t=0;sh(L.slice(),t++).forEach(k=>{const c=co(k);(G[c]=G[c]||[]).push(k);});const out=[];let last=[],gs=Object.keys(G);while(gs.length){gs=sh(gs,t++);const tail=new Set(last.slice(-14));gs=gs.filter(g=>!tail.has(g)).concat(gs.filter(g=>tail.has(g)));gs.forEach(g=>out.push(G[g].pop()));last=gs.slice();gs=gs.filter(g=>G[g].length);}return out;};
 const cok=k=>{const [a,b]=String(k).split(':'),r=qzRows('soc',a)[+b];return r&&r.co||k;};
 if(typeof dqKeys==='function'){const K0=dqKeys;let on=null;dqKeys=function(s){const L=K0(s);if(s!=='soc')return L;const o=qn();if(on!==null&&on!==o)DQ.ord={};on=o;return L.filter(k=>{const [a,b]=String(k).split(':'),r=qzRows(s,a)[+b];return !!r&&(o?!r.hd&&(!tcon||r.co===tcon):!r.ez);});};}
 /* 다시 풀 때 나오는 닮은 문제: 틀린 문제와 같은 핵심 개념에서(없으면 같은 단원에서) */
 if(typeof dqView==='function'){const V0=dqView;dqView=function(H,i){if(!H||H.ph!=='r'||!H.e||H.e.s!=='soc'||!qn())return V0(H,i);let V;tcon=cok(H.e.keys[i]);try{V=V0(H,i);}finally{tcon=null;}if(!V.tw&&!V.T&&H.vc){delete H.vc[i+'|'+(H.d.rn||0)];V=V0(H,i);}return V;};}
 /* 퀘스트 순서: 95개 개념을 한 번씩 다 돈 뒤 다음 바퀴(바퀴마다 다른 문제, 문제가 모자란 개념은 처음 것부터 다시) */
 if(typeof dqOrder==='function'){const O0=dqOrder;dqOrder=function(s,round){if(s!=='soc'||!qn())return O0(s,round);const L=dqKeys(s),id=s+'|'+round+'|'+NET.no+'|c';if(DQ.ord[id])return DQ.ord[id];const G={};dqShuf(L.slice(),'dq|'+id).forEach(k=>{const c=cok(k);(G[c]=G[c]||[]).push(k);});const cs=Object.keys(G),mx=Math.max(1,...cs.map(c=>G[c].length)),out=[];let last=[];for(let t=0;t<mx;t++){let g=dqShuf(cs.slice(),'dq|'+id+'|'+t);const tail=new Set(last.slice(-16));g=g.filter(c=>!tail.has(c)).concat(g.filter(c=>tail.has(c)));g.forEach(c=>out.push(G[c][t%G[c].length]));last=g;}return DQ.ord[id]=out;};}
 if(typeof dqPick==='function'){const P0=dqPick;dqPick=function(D,s){if(s==='soc'&&qn()&&D.w&&Array.isArray(D.w.soc))D.w.soc=D.w.soc.filter(k=>{const [a,b]=String(k).split(':'),r=qzRows(s,a)[+b];return !!r&&!r.hd;});return P0.apply(this,arguments);};}
 if(typeof dqTy==='function'){const T0=dqTy;dqTy=function(s,x){const T=T0(s,x);return T&&s==='soc'&&(inQz||qn())&&window.__MP&&window.__MP.core&&!(T.t==='w'&&window.__MP.core.has(T.v))?null:T;};}
 /* 문제 한 장 10개: 개념이 서로 다르게, 직접 쓰기가 되는 문제 4개는 넣음 */
 if(typeof qzMake==='function'){const M0=qzMake;qzMake=function(I){if(I.s!=='soc')return M0.apply(this,arguments);inQz=true;try{const key=qzKey(I.s,I.k),R=qzRows(I.s,I.k),co=i=>R[i].co||i,ty=i=>!!dqTy('soc',evRow(R[i])),all=R.map((r,i)=>r.hd?-1:i).filter(i=>i>=0);if(!all.length)return M0.apply(this,arguments);
  const more=()=>{QZ.deck[key]=rot(all,co,a=>shuf(a)).reverse().concat(QZ.deck[key]||[]);};if(!QZ.deck[key]||!QZ.deck[key].length)more();const L=[],used=new Set();let nt=0;
  while(L.length<QZ_N){const want=QZ_N-L.length<=4-nt;let j=-1;for(let g=0;g<2&&j<0;g++){const D=QZ.deck[key];for(let q=D.length-1;q>=0;q--)if(!used.has(co(D[q]))&&(!want||ty(D[q]))){j=q;break;}if(j<0&&!g)more();}const D=QZ.deck[key];if(j<0)for(let q=D.length-1;q>=0;q--)if(!used.has(co(D[q]))){j=q;break;}if(j<0)j=D.length-1;const i=D.splice(j,1)[0];used.add(co(i));if(ty(i))nt++;L.push(qzQ('soc',I.k,i));if(!D.length)more();}
  shuf(L);shuf(L.map((q,i)=>i)).filter(i=>(L[i].T0=dqTy('soc',[L[i].q,L[i].opts[+L[i].a]]))).slice(0,QZ_TY).forEach(i=>{L[i].T=L[i].T0;});return L;}finally{inQz=false;}};}
 if(typeof evPool==='function'){const E0=evPool;evPool=function(s){const L=E0.apply(this,arguments);return s==='soc'?L.filter(x=>!HD(x[0])):L;};}
 if(typeof evDrawPart==='function'){const V0=evDrawPart;evDrawPart=function(s,k,n){const P=V0(s,k,n),C=window.__MP&&window.__MP.coq;if(s!=='soc'||!C||!P||!P.d)return P;const m=P.d.length,L=rot(P.d.concat(P.pool||[]),x=>C.get(x[0])||x[0],a=>shuf(a));P.d=L.slice(0,m);P.pool=L.slice(m);return P;};}
 /* 풀이 앞의 ⟦핵심 개념⟧ 을 이름표로 */
 {const W1=whyH;whyH=function(t){t=String(t==null?'':t);const m=/^⟦([^⟧]+)⟧/.exec(t);return m?'<span class="kc">'+W1(m[1])+'</span>'+W1(t.slice(m[0].length)):W1(t);};}
 /* 단원 이름 */
 const nm=t=>typeof t==='string'?t.replace(/(^|[^\d])1([1-6])~1([1-6])단원/g,'$11학기 $2~$3단원').replace(/(^|[^\d])1([1-6])단원/g,'$11학기 $2단원'):t,two=t=>nm(t).replace(/^([1-6])단원/,'2학기 $1단원');
 ['evShort','dqUN'].forEach(k=>{const f=window[k];if(typeof f==='function')window[k]=function(){return nm(f.apply(this,arguments));};});
 if(typeof evUnits==='function'){const f=evUnits;evUnits=function(s){const L=f(s);return s==='math'?L.map(([k,n])=>[k,two(n)]):L;};}
 if(typeof qzSheetInfo==='function'){const f=qzSheetInfo;qzSheetInfo=function(k){const I=f(k);if(I&&I.s==='math')I.un=two(I.un);return I;};}
 if(typeof qzPick==='function'){const f=qzPick;qzPick=function(s){const r=f.apply(this,arguments);if(s==='math')document.querySelectorAll('#qzPk [data-qz^="math"] b').forEach(b=>{const m=two(b.textContent).match(/^(.*?)([12]학기 [1-6]단원) (.+)$/);if(m){b.textContent=m[1]+m[3];if(!b.parentElement.querySelector('.qz-ct'))b.insertAdjacentHTML('beforebegin','<small class="qz-ct">'+m[2]+'</small>');}});return r;};}
})();
