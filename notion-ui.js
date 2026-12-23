/* 章節 note 頁（全部科目）＋MCQ 練習。資料：Cadet.lnotes；冇整理好 note 嘅 chapter 由 topics＋cards 組成。 */
V2.mcq=V2.mcq||{};try{const x=JSON.parse(localStorage.getItem("cadetV2")||"null");if(x&&x.mcq)V2.mcq=x.mcq}catch(e){}
const NK={pof:"POF",agk:"AGK",perf:"PERF",nav:"NAV",met:"MET",fp:"FP",law:"AIR LAW",rt:"RT",hf:"HF",ac_da40:"DA40"};
let nLesson=null;
function tex(s){ // 簡化 LaTeX → 可讀文字
  let t=s;for(let i=0;i<4;i++)t=t.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g,"($1)/($2)");
  t=t.replace(/\\text\{([^{}]*)\}/g,"$1").replace(/\\(?:mathrm|mathbf|operatorname)\{([^{}]*)\}/g,"$1").replace(/\\times/g,"×").replace(/\\cdot/g,"·").replace(/\\rho/g,"ρ").replace(/\\theta/g,"θ").replace(/\\phi/g,"φ").replace(/\\alpha/g,"α").replace(/\\Delta/g,"Δ").replace(/\\pi/g,"π").replace(/\\sqrt\{([^{}]*)\}/g,"√($1)").replace(/\\approx/g,"≈").replace(/\\leq?/g,"≤").replace(/\\geq?/g,"≥").replace(/\\rightarrow|\\to/g,"→").replace(/\\left|\\right/g,"").replace(/\\,|\;|\\ /g," ").replace(/\\%/g,"%");
  t=t.replace(/_\{([^{}]*)\}/g,"<sub>$1</sub>").replace(/_([A-Za-z0-9])/g,"<sub>$1</sub>").replace(/\^\{([^{}]*)\}/g,"<sup>$1</sup>").replace(/\^([A-Za-z0-9])/g,"<sup>$1</sup>");
  return t.replace(/[{}]/g,"")}
function inl(s){let t=s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");const st=[];
  t=t.replace(/\$\$?([^$]+)\$\$?/g,(m,x)=>{const raw=x.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");st.push(`<span class="mth" contenteditable="false" data-tex="${esc(raw)}">${tex(x)}</span>`);return `\u0001${st.length-1}\u0002`});
  t=t.replace(/\*\*\*(.+?)\*\*\*/g,"<b><i>$1</i></b>").replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/(^|[^*])\*([^*\n]+)\*/g,"$1<i>$2</i>").replace(/`([^`]+)`/g,"<code>$1</code>")
   .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/!\[image\]\([^)]*\)/g,m=>`<span class="imgph" contenteditable="false" data-md="${esc(m)}">🖼 圖片（見 Notion 原頁）</span>`);
  return t.replace(/\u0001(\d+)\u0002/g,(m,i)=>st[i])}
const LIRE=/^(\s*)(?:(\d+)\.|-) (?:\[ \] )?(.*)$/;
function listHTML(L,i){const root=[],stack=[];
  for(;i<L.length;i++){const m=L[i].match(LIRE);if(!m)break;const d=Math.floor(m[1].length/2),tag=m[2]?"ol":"ul";
    while(stack.length&&stack[stack.length-1].d>d)stack.pop();
    let top=stack[stack.length-1];
    if(top&&top.d===d&&top.tag!==tag){stack.pop();top=stack[stack.length-1];const nw={d,tag,start:+m[2]||1,it:[]};(top?top.it[top.it.length-1].kids:root).push(nw);stack.push(nw);top=nw}
    else if(!top){top={d,tag,start:+m[2]||1,it:[]};root.push(top);stack.push(top)}
    else if(top.d<d){const nw={d,tag,start:+m[2]||1,it:[]};top.it[top.it.length-1].kids.push(nw);stack.push(nw);top=nw}
    top.it.push({h:inl(m[3]),kids:[]})}
  const out=l=>`<${l.tag}${l.tag==="ol"&&l.start!==1?` start="${l.start}"`:""}>${l.it.map(x=>`<li>${x.h}${x.kids.map(out).join("")}</li>`).join("")}</${l.tag}>`;
  return {h:root.map(out).join(""),i}}
function figHTML(cap,src){const [p,w]=src.split("#"),a=p.match(/^asset:([\w.-]+)$/);
  return `<figure class="fig" contenteditable="false" data-src="${esc(src)}"${w?` data-w="${esc(w)}"`:""}>${a?`<img data-asset="${esc(a[1])}" alt="">`:`<img src="${esc(p)}" loading="lazy" alt="">`}<figcaption>${inl(cap)}</figcaption></figure>`}
function md2html(md){const L=md.replace(/\r/g,"").split("\n"),o=[];let i=0;
  while(i<L.length){const ln=L[i];
    if(/^\s*\|/.test(ln)){const rows=[];while(i<L.length&&/^\s*\|/.test(L[i])){rows.push(L[i].trim().replace(/^\||\|$/g,"").split("|").map(c=>c.trim()));i++}
      o.push(`<div class="tblw"><table>${rows.map((r,j)=>`<tr>${r.map(c=>j===0?`<th>${inl(c)}</th>`:`<td>${inl(c)}</td>`).join("")}</tr>`).join("")}</table></div>`);continue}
    if(LIRE.test(ln)){const r=listHTML(L,i);o.push(r.h);i=r.i;continue}
    let m;
    if(m=ln.match(/^!\[(.*)\]\(((?:img\/|asset:)[^)]+)\)\s*$/))o.push(figHTML(m[1],m[2]));
    else if(m=ln.match(/^(#{1,3}) (.*)$/)){const lv=m[1].length+1;o.push(`<h${lv} class="nh">${inl(m[2])}</h${lv}>`)}
    else if(m=ln.match(/^\s*▸ (.*)$/)){o.push(`<div class="tgl">▸ ${inl(m[1])}</div>`)}
    else if(/^> ?(.*)$/.test(ln)){o.push(`<blockquote class="qt">${inl(ln.replace(/^> ?/,""))}</blockquote>`)}
    else if(/^---+$/.test(ln.trim()))o.push("<hr>");
    else if(ln.trim()==="```"){let b=[];i++;while(i<L.length&&L[i].trim()!=="```"){b.push(L[i]);i++}o.push(`<pre>${inl(b.join("\n"))}</pre>`)}
    else if(ln.trim())o.push(`<p>${inl(ln)}</p>`);
    i++}
  return o.join("")}
const ND=()=>Cadet.lnotes||[];
/* 每個 chapter 一篇 note：有整理好嘅 note 就放前面，後面係由 topics＋card 組成嘅全部重點；冇嘅就只用後者。 */
function chapTopics2(n){const S=SUBJ(n.k);return (S.topics||[]).filter(t=>gname(t)===n.g&&!t.todo&&(S.optional||impOf(t.id)<=IMPLV()))}
function chapNotes(n){const S=SUBJ(n.k),x=s=>String(s).replace(/\*/g,"∗").replace(/\s*\n\s*/g," "),by={};
  (S.cards||[]).forEach(c=>{if(c.topic&&!c._del&&c.st!=="todo")(by[c.topic]=by[c.topic]||[]).push(c)});
  const md=chapTopics2(n).map((t,i)=>[`## ${i+1}. ${x(t.t)}${impOf(t.id)===1?" ★":""}`,t.check?"> ⚠️ 未確認，以官方文件為準":"",x(t.d||""),(t.pts||[]).map(p=>"- "+x(p)).join("\n"),(by[t.id]||[]).map(c=>`- **${x(c.q)}** ${x(c.a)}`).join("\n")].filter(Boolean).join("\n\n")).join("\n\n");
  return n.base?n.base+"\n\n# 全部重點同 Q&A\n\n"+md:md}
(function(){const L=Cadet.lnotes=Cadet.lnotes||[];L.forEach(n=>n.base=n.notes);
  Cadet.order.forEach(k=>Cadet.groupsOf(k).forEach(g=>{if(L.some(n=>n.k===k&&n.g===g))return;const n={id:"gn."+k+"."+g.toLowerCase().replace(/[^a-z0-9]+/g,"-"),k,g,t:g.replace(/^\d+ /,""),src:[],rec:[],notes:"",sum:"",mcq:[],base:""};if(chapTopics2(n).length)L.push(n)}));
  /* data/quiz：正確答案寫第一個，用題目文字做 seed 固定洗牌成 A–D（每次載入次序一樣） */
  const mix=(q,o)=>{let h=2166136261;for(const c of q)h=Math.imul(h^c.charCodeAt(0),16777619);o=o.slice();for(let i=o.length-1;i>0;i--){h=Math.imul(h^h>>>15,2246822519);const j=(h>>>0)%(i+1);[o[i],o[j]]=[o[j],o[i]]}return o};
  Object.entries(Cadet.quizQ).forEach(([id,z])=>{const n=L.find(n=>n.id===id);if(!n)return console.warn("quiz: 冇呢個 chapter",id);
    n.mcq=n.mcq.concat(z.mc.map(([q,a,b,c,d,why,zh])=>{const o=mix(q,[a,b,c,d]);return {q,o:{A:o[0],B:o[1],C:o[2],D:o[3]},a:"ABCD"[o.indexOf(a)],why,zh}}));
    n.sc=z.sc.map(([sit,q,a,b,c,why])=>({t:"scenario",sit,q,opts:[a,b,c],a:0,why}))})})();
const notesOf=k=>{const G=Cadet.groupsOf(k);return ND().filter(n=>n.k===k).sort((a,b)=>G.indexOf(a.g)-G.indexOf(b.g))};
function renderNotes(){
  const box=$("#v-notes"),r=ND().find(x=>x.id===nLesson);if(!r){show("learn");return}
  const S=SUBJ(r.k),L=notesOf(r.k),i=L.indexOf(r),rd=!!V2.noted["n:"+r.id],ls=buildPath().filter(n=>n.x&&n.k===r.k&&n.g===r.g);
  box.innerHTML=`<div class="nav2"><button class="b g" data-nback="1">← 目錄</button> <span class="small">${S.emoji} ${esc(S.name)} · ${i+1} / ${L.length}</span></div>
  <article class="note notion" data-nid="${esc(r.id)}" style="--c:${S.color}">
   <h1 data-f="t">${esc(r.t)}</h1><div class="small">★ = Must know${r.src.length?" · 來源："+r.src.map(esc).join("、"):""}</div>
   <div class="acts"><button class="b g" data-netoggle="1">${NE.on?"✓ 完成":"✏️ 編輯"}</button><button class="b g" data-deck="${r.k}">🃏 練 card</button><button class="b g" data-nereset="1" ${r._ed?"":"hidden"}>還原原稿</button><span class="edtag" ${r._ed?"":"hidden"}>已編輯</span><span class="nesave small" id="nesave"></span></div>
   <details class="ntoc"><summary>呢頁內容</summary><div></div></details>
   <section class="ns recall ${r.rec.length?"":"isempty"}"><h2>🧠 Recall</h2><ol class="recl">${r.rec.map((x,j)=>{const l=r.rl&&r.rl[j];return `<li ${l?`data-rl="${esc(l)}"`:""}><span class="rt">${inl(x)}</span> ${l?`<button class="rlink" contenteditable="false" data-qlesson="${l}">⚡ 溫習</button>`:""}</li>`}).join("")}</ol></section>
   <section class="ns"><div class="mdb ned" data-f="notes" data-ph="喺度打字…">${md2html(r.notes)}</div></section>
   <section class="ns sumry ${r.sum?"":"isempty"}"><h2>🔑 Summary</h2><div class="mdb ned" data-f="sum" data-ph="寫低重點…">${md2html(r.sum||"")}</div></section>
   ${r.mcq.length||chapTopics2(r).length?`<section class="ns"><h2>✅ MC</h2><div class="small" style="margin-bottom:8px">先合埋 note，用英文講 3 個重點，再做 MC。</div><div id="mcqbox"><button class="b" ${r.mcq.length?`data-mcqstart="${r.id}"`:`data-rv="mc" data-nid="${esc(r.id)}"`}>開始 MC</button>${V2.mcq[r.id]?`<span class="small"> 上次：${V2.mcq[r.id].s}/${V2.mcq[r.id].n}</span>`:""}</div></section>`:""}
   ${ls.length?`<section class="ns"><h2>🎯 課堂</h2>${ls.map(n=>`<button class="nbr" data-lesson="${esc(n.x.l.id)}"><i class="sti s${LV.st.done[n.x.l.id]?3:0}"></i><span class="tt">${esc(n.x.l.title)}</span></button>`).join("")}</section>`:""}
   <div class="acts"><button class="b ${rd?"g":""}" data-nread="${esc(r.id)}">${rd?"✓ 已睇":"標記已睇"}</button><span class="small" id="rvline">${rvText(r)}</span></div>
   <div class="pn">${i>0?`<button class="b g" data-nles="${esc(L[i-1].id)}">← ${esc(L[i-1].t)}</button>`:"<span></span>"}${i<L.length-1?`<button class="b" data-nles="${esc(L[i+1].id)}">${esc(L[i+1].t)} →</button>`:""}</div></article>`;
  const hs=()=>[...box.querySelectorAll("[data-f=notes] .nh,[data-f=notes] h2,[data-f=notes] h3")],toc=box.querySelector(".ntoc");
  toc.ontoggle=()=>{toc.lastElementChild.innerHTML=hs().map((h,j)=>`<button data-j="${j}" class="${h.tagName==="H2"?"":"sub"}">${esc(h.textContent)}</button>`).join("")};
  toc.onclick=e=>{const b=e.target.closest("[data-j]");if(b)hs()[+b.dataset.j].scrollIntoView({block:"start"})};
  window.scrollTo({top:0})}
function mcqRun(id){const r=ND().find(x=>x.id===id);let qi=0,score=0;const box=$("#mcqbox");
  const show1=()=>{const q=r.mcq[qi];box.innerHTML=`<div class="small">${qi+1} / ${r.mcq.length}</div><div class="mq">${inl(q.q)}</div>`+Object.entries(q.o).map(([k,v],j)=>`<button class="opt" data-n="${j+1}" data-ok="${k===q.a?1:0}" data-k="${k}">${k}. ${inl(v)}</button>`).join("")+`<div id="mfb"></div>`;
    box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{box.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(x.dataset.ok==="1")x.classList.add("right")});const ok=b.dataset.ok==="1";if(ok)score++;else b.classList.add("wrong");missUpd([{t:"mcq",m:q}],[ok]);v2save();
      $("#mfb").innerHTML=`<div class="${ok?"fbok":"fbno"}">${ok?"✅ Correct":"❌ Correct answer: "+q.a}${q.why?`<div class="small why1">${inl(q.why)}</div>`:""}${q.zh?`<div class="small why1">💡 ${inl(q.zh)}</div>`:""}</div><button class="b" id="mnext">${qi<r.mcq.length-1?"Next":"Finish"}</button>`;$("#mnext").onclick=()=>{qi++;qi<r.mcq.length?show1():fin()}})};
  const fin=()=>{V2.mcq[r.id]={s:score,n:r.mcq.length,t:Date.now()};v2save();box.innerHTML=`<div class="done-screen"><h2>${score} / ${r.mcq.length}</h2><div class="say">${score/r.mcq.length>=.8?"Great!":"Review the notes and try again."}</div><button class="b" data-mcqstart="${r.id}">再做一次</button></div>`};show1()}
document.addEventListener("click",e=>{
  const l=e.target.closest("[data-nles]");if(l){nLesson=l.dataset.nles;if(view!=="notes")show("notes");else renderNotes();return}
  if(e.target.closest("[data-nback]")){nLesson=null;show("learn");return}
  const rd=e.target.closest("[data-nread]");if(rd){const k="n:"+rd.dataset.nread;if(V2.noted[k])delete V2.noted[k];else V2.noted[k]=Date.now();v2save();rd.textContent=V2.noted[k]?"✓ 已睇":"標記已睇";rd.classList.toggle("g",!!V2.noted[k]);$("#rvline").textContent=rvText(ND().find(x=>x.id===rd.dataset.nread));return}
  const ql=e.target.closest("[data-qlesson]");if(ql){startLesson(ql.dataset.qlesson);return}
  const m=e.target.closest("[data-mcqstart]");if(m){mcqRun(m.dataset.mcqstart)}});

applyEdits();
