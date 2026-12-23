"use strict";
const C=window.OKRA;
let lang=localStorage.getItem("okra-lang")||"en";
let tab="guide";
const T={
en:{title:"Okra BD — ঢেঁড়স",sub:"Offline bilingual guide to okra (dherosh) in Bangladesh — BBS production, BARI varieties, growing, planners, harvest log and quiz. No prices, no spray doses, no medical claims.",
tabs:{guide:"Guide",types:"Varieties",grow:"Grow",planner:"Planner",log:"Harvest log",quiz:"Quiz"},
search:"Search varieties…",all:"All",bari:"BARI releases",named:"Named by BAMIS",trial:"Trial entries",empty:"No variety matches. Try another search.",
source:"Source",field:"Field planner",decimal:"Land (decimal / শতক)",price:"Your price (Tk/kg, optional)",band:"Yield band",
bands:{national:"National average 8.4 t/ha (BBS 2024-25)",bari1:"BARI Dherosh-1, 14-16 t/ha (handbook)",bari2:"BARI Dherosh-2, 17-21 t/ha (handbook)"},
calc:"Calculate",kitchen:"Kitchen planner",dish:"Dish",dishes:{bhaji:"Bhaji (fried, 125 g/person)",curry:"Curry / torkari (100 g/person)",siddho:"Siddho / boiled (150 g/person)"},
people:"People",sow:"Sowing → first pick",sowDate:"Sowing date",variety:"Variety",vars:{bari1:"BARI Dherosh-1",bari2:"BARI Dherosh-2",other:"Other / unknown"},
err:"Please check the highlighted values — land must be above 0, people a whole number 1-200, price not negative.",
ha:"hectares",yieldKg:"expected yield",perDec:"per decimal",value:"value at your price",grams:"okra needed",pods:"pods (at 13-16 g each, BARI Dherosh-2 average)",
flower:"First flower",pick:"First pick (then every other day)",note:"Bands are published figures, not a promise for your field. Prices are yours to enter — this app ships none.",
logT:"Harvest log (saved on this device only)",date:"Date",kg:"Picked (kg)",noteL:"Note (optional, max 120 chars)",add:"Add entry",export:"Export JSON",import:"Import JSON",erase:"Erase all",eraseHint:"Type DELETE to erase",total:"entries",emptyLog:"No entries yet. Add your first picking above.",badLog:"Entry rejected: valid date and kg above 0 required.",
quizT:"Quiz — 8 questions",score:"Best score",check:"Check answers",again:"Try again",foot:"Okra BD · factory run #726 · works fully offline · facts verified 2026-12-23, sources on every card."},
bn:{title:"ঢেঁড়স BD — Okra",sub:"বাংলাদেশে ঢেঁড়সের অফলাইন দ্বিভাষিক গাইড — BBS উৎপাদন, বারি জাত, চাষ, প্ল্যানার, তোলার লগ ও কুইজ। দাম নেই, ওষুধের মাত্রা নেই, চিকিৎসার দাবি নেই।",
tabs:{guide:"গাইড",types:"জাত",grow:"চাষ",planner:"প্ল্যানার",log:"তোলার লগ",quiz:"কুইজ"},
search:"জাত খুঁজুন…",all:"সব",bari:"বারির মুক্ত জাত",named:"BAMIS-এর নাম দেওয়া",trial:"পরীক্ষার জাত",empty:"কোনো জাত মেলেনি। অন্য শব্দে খুঁজুন।",
source:"সূত্র",field:"জমির প্ল্যানার",decimal:"জমি (শতক / decimal)",price:"আপনার দাম (টাকা/কেজি, ঐচ্ছিক)",band:"ফলনের ব্যান্ড",
bands:{national:"জাতীয় গড় ৮.৪ টন/হেক্টর (BBS ২০২৪-২৫)",bari1:"বারি ঢেঁড়স-১, ১৪-১৬ টন/হেক্টর (হাতবই)",bari2:"বারি ঢেঁড়স-২, ১৭-২১ টন/হেক্টর (হাতবই)"},
calc:"হিসাব করুন",kitchen:"রান্নাঘরের প্ল্যানার",dish:"পদ",dishes:{bhaji:"ভাজি (জনপ্রতি ১২৫ গ্রাম)",curry:"তরকারি (জনপ্রতি ১০০ গ্রাম)",siddho:"সিদ্ধ (জনপ্রতি ১৫০ গ্রাম)"},
people:"লোকসংখ্যা",sow:"বপন → প্রথম তোলা",sowDate:"বপনের তারিখ",variety:"জাত",vars:{bari1:"বারি ঢেঁড়স-১",bari2:"বারি ঢেঁড়স-২",other:"অন্য / অজানা"},
err:"মানগুলো যাচাই করুন — জমি ০-এর বেশি, লোকসংখ্যা ১-২০০ পূর্ণ সংখ্যা, দাম ঋণাত্মক নয়।",
ha:"হেক্টর",yieldKg:"সম্ভাব্য ফলন",perDec:"শতকপ্রতি",value:"আপনার দামে মূল্য",grams:"ঢেঁড়স লাগবে",pods:"ফল (প্রতিটি ১৩-১৬ গ্রাম ধরে, বারি ঢেঁড়স-২-এর গড়)",
flower:"প্রথম ফুল",pick:"প্রথম তোলা (তারপর একদিন পরপর)",note:"ব্যান্ডগুলো প্রকাশিত সংখ্যা, আপনার জমির প্রতিশ্রুতি নয়। দাম আপনার দেওয়া — অ্যাপে কোনো দাম নেই।",
logT:"তোলার লগ (শুধু এই ডিভাইসে সংরক্ষিত)",date:"তারিখ",kg:"তুলেছেন (কেজি)",noteL:"নোট (ঐচ্ছিক, সর্বোচ্চ ১২০ অক্ষর)",add:"যোগ করুন",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",eraseHint:"মুছতে DELETE লিখুন",total:"এন্ট্রি",emptyLog:"এখনো এন্ট্রি নেই। প্রথম তোলা উপরে যোগ করুন।",badLog:"এন্ট্রি বাতিল: সঠিক তারিখ ও ০-এর বেশি কেজি লাগবে।",
quizT:"কুইজ — ৮ প্রশ্ন",score:"সেরা স্কোর",check:"উত্তর যাচাই",again:"আবার চেষ্টা",foot:"Okra BD · ফ্যাক্টরি রান #726 · সম্পূর্ণ অফলাইন · তথ্য যাচাই ২০২৬-১২-২৩, প্রতি কার্ডে সূত্র।"}
};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const num=v=>lang==="bn"?C.bnNum(v):String(v);
function card(x){const d=x[lang];return `<article class="card"><h3>${esc(d.t)}</h3><p>${esc(d.b)}</p><p class="src">${T[lang].source}: ${esc(d.s)}</p></article>`;}
function render(){
  const t=T[lang];
  document.documentElement.lang=lang==="bn"?"bn":"en";
  $("title").textContent=t.title;$("subtitle").textContent=t.sub;$("foot").textContent=t.foot;
  $("langBtn").textContent=lang==="en"?"বাংলা":"English";
  $("tabs").innerHTML=Object.keys(t.tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${tab===k}" class="${tab===k?"on":""}">${t.tabs[k]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
  const app=$("app");
  if(tab==="guide"){app.innerHTML=`<div class="grid">${C.FACTS.map(card).join("")}</div>`;}
  else if(tab==="types"){
    app.innerHTML=`<div class="bar"><input id="q" type="search" placeholder="${t.search}" aria-label="${t.search}">
    <select id="kind" aria-label="kind"><option value="">${t.all}</option><option value="bari">${t.bari}</option><option value="named">${t.named}</option><option value="trial">${t.trial}</option></select></div><div id="list" class="grid"></div>`;
    const draw=()=>{const q=$("q").value.toLowerCase(),k=$("kind").value;
      const rows=C.TYPES.filter(x=>(!k||x.kind===k)&&(!q||(x.en.n+" "+x.bn.n+" "+x.en.d+" "+x.bn.d).toLowerCase().includes(q)));
      $("list").innerHTML=rows.length?rows.map(x=>`<article class="card"><h3>${esc(x[lang].n)}</h3><p>${esc(x[lang].d)}</p></article>`).join(""):`<p class="empty">${t.empty}</p>`;};
    $("q").oninput=draw;$("kind").onchange=draw;draw();
  }
  else if(tab==="grow"){app.innerHTML=`<div class="grid">${C.GROW.map(card).join("")}</div>`;}
  else if(tab==="planner"){
    app.innerHTML=`<section class="card"><h3>${t.field}</h3>
    <label>${t.decimal}<input id="dec" type="number" min="0" step="any" value="100"></label>
    <label>${t.price}<input id="price" type="number" min="0" step="any" value="0"></label>
    <label>${t.band}<select id="band">${Object.keys(t.bands).map(k=>`<option value="${k}">${t.bands[k]}</option>`).join("")}</select></label>
    <button id="fBtn" type="button">${t.calc}</button><div id="fOut" class="out"></div></section>
    <section class="card"><h3>${t.kitchen}</h3>
    <label>${t.dish}<select id="dish">${Object.keys(t.dishes).map(k=>`<option value="${k}">${t.dishes[k]}</option>`).join("")}</select></label>
    <label>${t.people}<input id="people" type="number" min="1" max="200" step="1" value="4"></label>
    <button id="kBtn" type="button">${t.calc}</button><div id="kOut" class="out"></div></section>
    <section class="card"><h3>${t.sow}</h3>
    <label>${t.sowDate}<input id="sowDate" type="date" value="2027-03-15"></label>
    <label>${t.variety}<select id="variety">${Object.keys(t.vars).map(k=>`<option value="${k}">${t.vars[k]}</option>`).join("")}</select></label>
    <button id="sBtn" type="button">${t.calc}</button><div id="sOut" class="out"></div></section>
    <p class="src">${t.note}</p>`;
    $("fBtn").onclick=()=>{const r=C.fieldCalc(parseFloat($("dec").value),parseFloat($("price").value||"0"),$("band").value);
      $("fOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<p>${num(r.ha)} ${t.ha} · ${t.yieldKg}: <b>${num(r.yieldLow.toLocaleString("en-IN"))}–${num(r.yieldHigh.toLocaleString("en-IN"))} kg</b> · ${num(r.perDecimalLow)}–${num(r.perDecimalHigh)} kg ${t.perDec}${r.valueHigh?` · ${t.value}: Tk ${num(r.valueLow.toLocaleString("en-IN"))}–${num(r.valueHigh.toLocaleString("en-IN"))}`:""}</p>`;};
    $("kBtn").onclick=()=>{const r=C.kitchenCalc($("dish").value,Number($("people").value));
      $("kOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<p>${t.grams}: <b>${num(r.grams)} g</b> · ≈ ${num(r.podsLow)}–${num(r.podsHigh)} ${t.pods}</p>`;};
    $("sBtn").onclick=()=>{const r=C.harvestWindow($("sowDate").value,$("variety").value);
      $("sOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<p>${t.flower}: <b>${num(r.firstFlower[0])} → ${num(r.firstFlower[1])}</b><br>${t.pick}: <b>${num(r.firstPick[0])} → ${num(r.firstPick[1])}</b></p>`;};
  }
  else if(tab==="log"){
    let list=[];try{list=JSON.parse(localStorage.getItem("okra-log")||"[]");}catch(e){list=[];}
    const save=()=>localStorage.setItem("okra-log",JSON.stringify(list));
    app.innerHTML=`<section class="card"><h3>${t.logT}</h3>
    <label>${t.date}<input id="lDate" type="date"></label>
    <label>${t.kg}<input id="lKg" type="number" min="0" step="any"></label>
    <label>${t.noteL}<input id="lNote" type="text" maxlength="120"></label>
    <button id="lAdd" type="button">${t.add}</button><div id="lMsg" class="out"></div>
    <div id="lList"></div>
    <div class="bar"><button id="lExp" type="button">${t.export}</button>
    <label class="file">${t.import}<input id="lImp" type="file" accept="application/json"></label></div>
    <div class="bar"><input id="lDel" type="text" placeholder="${t.eraseHint}" aria-label="${t.eraseHint}"><button id="lErase" type="button">${t.erase}</button></div></section>`;
    const draw=()=>{const tot=C.logTotals(list);
      $("lList").innerHTML=list.length?`<p><b>${num(tot.count)} ${t.total} · ${num(tot.kg)} kg</b></p>`+list.map((e,i)=>`<p class="row">${num(e.date)} · ${num(e.kg)} kg ${e.note?"· "+esc(e.note):""} <button type="button" data-del="${i}" aria-label="delete">×</button></p>`).join(""):`<p class="empty">${t.emptyLog}</p>`;
      document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{list.splice(Number(b.dataset.del),1);save();draw();});};
    draw();
    $("lAdd").onclick=()=>{const e={date:$("lDate").value,kg:parseFloat($("lKg").value),note:$("lNote").value.trim()};
      if(C.validateLog(e).error){$("lMsg").innerHTML=`<p class="err">${t.badLog}</p>`;return;}
      list.push(e);save();$("lMsg").innerHTML="";draw();};
    $("lExp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(list,null,2)],{type:"application/json"}));a.download="okra-harvest-log.json";a.click();};
    $("lImp").onchange=ev=>{const f=ev.target.files[0];if(!f)return;f.text().then(txt=>{try{const arr=JSON.parse(txt);
      if(!Array.isArray(arr)||arr.some(e=>C.validateLog(e).error))throw new Error("bad");
      list=arr;save();draw();}catch(e){$("lMsg").innerHTML=`<p class="err">${t.badLog}</p>`;}});};
    $("lErase").onclick=()=>{if($("lDel").value!=="DELETE"){$("lMsg").innerHTML=`<p class="err">${t.eraseHint}</p>`;return;}list=[];save();draw();};
  }
  else if(tab==="quiz"){
    const best=localStorage.getItem("okra-quiz-best");
    app.innerHTML=`<section class="card"><h3>${t.quizT}${best!==null?` · ${t.score}: ${num(best)}/${num(C.QUIZ.length)}`:""}</h3>
    ${C.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(q[lang].q)}</legend>${q[lang].o.map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}<p class="why" id="why${i}" hidden></p></fieldset>`).join("")}
    <button id="qBtn" type="button">${t.check}</button> <button id="qAgain" type="button">${t.again}</button><div id="qOut" class="out"></div></section>`;
    $("qBtn").onclick=()=>{let score=0;C.QUIZ.forEach((q,i)=>{const sel=document.querySelector(`input[name="q${i}"]:checked`);
      const ok=sel&&Number(sel.value)===q.answer;if(ok)score++;
      const w=$("why"+i);w.hidden=false;w.textContent=(ok?"✓ ":"✗ ")+q[lang].why;w.className="why "+(ok?"good":"bad");});
      const prev=Number(localStorage.getItem("okra-quiz-best")||-1);
      if(score>prev)localStorage.setItem("okra-quiz-best",String(score));
      $("qOut").innerHTML=`<p><b>${num(score)}/${num(C.QUIZ.length)}</b></p>`;};
    $("qAgain").onclick=render;
  }
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("okra-lang",lang);render();};
render();
