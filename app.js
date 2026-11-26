(function(){
var $=function(s){return document.querySelector(s)};
var S={e:{},b:{},m:[],l:[],me:{},set:{}},U=null,tm;
function save(){if(!U)return;var okS=true;try{localStorage.setItem("odat:"+U,JSON.stringify(S))}catch(e){okS=false}var el=$("#saved");el.textContent=okS?"Saved":"Storage is full. Remove some photos.";el.classList.add("on");clearTimeout(tm);tm=setTimeout(function(){el.classList.remove("on")},1100)}
function esc(s){var d=document.createElement("div");d.textContent=s==null?"":s;return d.innerHTML}
function iso(d){return new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
var today=iso(new Date()),day=today,cm={y:+today.slice(0,4),m:+today.slice(5,7)-1},pg=0,year=cm.y;
function opts(s){return s.split(";").map(function(x){var a=x.split("|");return{e:a[0],v:a[1],c:a[2]}})}
var LV="😌|Low;🙂|Mild;😟|Moderate;😰|High;😱|Severe";
var F=[
{k:"rate",t:"Rate my day",s:"1 is the lowest, 5 is the highest.",o:"😞|1;😕|2;😐|3;🙂|4;😄|5"},
{k:"mood",t:"Mood tracker",s:"What best describes your mood today?",o:"😄|Great|#4E9E72;🙂|Good|#98C26E;😐|Okay|#E2C34F;🙁|Bad|#E39A5A;😢|Sad|#6C8EBF;😠|Angry|#C9605B"},
{k:"anx",t:"Anxiety tracker",s:"How anxious did you feel?",o:LV},
{k:"str",t:"Stress tracker",s:"How stressed did you feel?",o:"🌿|Low;🍃|Mild;🌥️|Moderate;🌩️|High;🌪️|Severe"},
{k:"en",t:"Energy tracker",s:"How much energy did you have?",o:"🪫|Low;🔋|Medium;⚡|High"},
{k:"health",t:"A year of health",s:"How did your body feel today? Your year fills in below.",o:"💚|Well|#6FB382;😴|Tired|#A99BCB;🤒|Sick|#B9A53F;🩹|In pain|#C9605B;🌟|Energetic|#E4A24A"},
{k:"sleep",t:"Sleep tracker",s:"How long did you sleep last night?",o:"🌑|<4 hours;🌘|4-5 hours;🌗|5-6 hours;🌖|6-7 hours;🌕|7-8 hours;⭐|8-9 hours;✨|9+ hours"},
{k:"steps",t:"Steps tracker",s:"About how many steps did you take?",o:"🐢|<2,000;🚶|2,000-4,000;🥾|4,000-6,000;🏃|6,000-8,000;🏅|8,000+"},
{k:"wx",t:"Weather tracker",s:"What was the weather like?",o:"☀️|Sunny;☁️|Cloudy;🌧️|Rainy;⛈️|Thunder"},
{k:"temp",t:"Temperature tracker",s:"How warm was it outside, in °C?",ty:"n"},
{k:"food",t:"Food of the day",s:"What did you eat?",ty:"x"},
{k:"money",t:"Money spent",s:"About how much did you spend today?",o:"🪙|<100;💵|100-300;💰|300-500;💸|500+"},
{k:"music",t:"Music of the day",s:"Your top 3 songs today.",ty:"mu"},
{k:"hi",t:"Highlight of the day",s:"What was the best part, even if it was small?",ty:"a"},
{k:"q",t:"5 questions of the day",s:"Answer what you feel like. Skipping is okay.",ty:"qs"},
{k:"note",t:"Note",s:"Anything else on your mind.",ty:"a"},
{k:"pieces",t:"Pieces Of Today",s:"Collect small fragments of your everyday life.",ty:"ph"}];
F.forEach(function(f){f.t=tc(f.t);if(f.o)f.O=opts(f.o)});
var QS=["What is one thing that went okay today?","What drained your energy today?","What are you grateful for right now?","Who or what helped you today?","What would you like to let go of?"];
var P=[{id:"about",t:"About me"}].concat(F.filter(function(f){return f.k!=="pieces"}).map(function(f){return{id:f.k,t:f.t,f:f}}),[{id:"yc",t:"A Year In Color"},{id:"bingo",t:"Monthly Bingo"},{id:"movies",t:"Movies"},{id:"letter",t:"Letter To My Future Self"},{id:"pieces",t:"Pieces Of Today",f:fo("pieces")}]);P.forEach(function(p){p.t=tc(p.t)});
function fo(k){return F.filter(function(f){return f.k===k})[0]}
function ent(){return S.e[day]||(S.e[day]={})}
function mark(f,id){var e=S.e[id],v=e&&e[f.k];if(!v||(f.ty==="mu"&&!v.join("")))return"";if(f.ty==="qs"&&!v.join(""))return"";
if(f.O){var o=f.O.filter(function(x){return x.v===v})[0];return o?'<b class="ea'+ek(o.e)+'">'+o.e+"</b>":""}
if(f.ty==="ph")return"📷";if(f.ty==="n")return v+"°";return"✎"}
var MN=["January","February","March","April","May","June","July","August","September","October","November","December"];
function dlabel(){return new Date(day+"T00:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"})}
function dayRight(f){
var e=ent(),h='<div class="date">'+dlabel()+"</div><h2>"+f.t+'</h2><p class="sub">'+f.s+"</p>";
if(f.ty==="ph")return h+phPage(e);
if(f.O){var cur=e[f.k],co=f.O.filter(function(x){return x.v===cur})[0];
h+='<div class="chips" role="group" aria-label="'+f.t+'">'+f.O.map(function(o){return'<button type="button" class="chip" data-k="'+f.k+'" data-v="'+esc(o.v)+'" style="--cc:'+(o.c||"")+'" aria-pressed="'+(cur===o.v)+'"><span class="em ea'+ek(o.e)+'">'+o.e+"</span><span>"+esc(o.v)+"</span></button>"}).join("")+'</div><div class="cap" id="cap">'+(co?'<span class="big ea'+ek(co.e)+' w-'+co.v.replace(/\W/g,"")+'">'+co.e+"</span> "+esc(co.v):"")+"</div>"+(f.k==="health"?'<div style="margin-top:18px">'+ygrid("","health")+"</div>":"")}
else if(f.ty==="n")h+='<div class="cap" id="tdisp">'+(e.temp?tstr(e.temp):"Slide to set the temperature")+'</div><input type="range" id="trg" min="0" max="45" value="'+(e.temp||28)+'" aria-label="Temperature slider"><div class="f" style="margin-top:14px"><label for="tn">Or type it (°C)</label><input id="tn" type="number" data-i="temp" min="-20" max="60" inputmode="decimal" value="'+esc(e.temp)+'" placeholder="e.g. 30"></div>';
else if(f.ty==="x")h+='<input type="text" data-i="food" aria-label="Food of the day" value="'+esc(e.food)+'" placeholder="Rice, egg, coffee (separate with commas)"><div class="fch" id="fch">'+fchips(e.food)+"</div>";
else if(f.ty==="a")h+='<div class="f"><textarea data-i="'+f.k+'" aria-label="'+f.t+'" style="min-height:200px">'+esc(e[f.k])+"</textarea></div>";
else if(f.ty==="mu"){var m=e.music||[];h+=[0,1,2].map(function(i){return'<div class="song'+(m[i]?" on":"")+'"><div class="disc" aria-hidden="true"></div><div class="f"><label for="mu'+i+'">Song '+(i+1)+'</label><input id="mu'+i+'" type="text" data-m="'+i+'" value="'+esc(m[i])+'"></div></div>'}).join("")}
else if(f.ty==="qs"){var q=e.q||[];h+=QS.map(function(x,i){return'<div class="f"><label for="q'+i+'">'+x+'</label><textarea id="q'+i+'" data-q="'+i+'" style="min-height:60px">'+esc(q[i])+"</textarea></div>"}).join("")}
return h}
function ygrid(title,key){
var f=fo(key),map={};f.O.forEach(function(o){map[o.v]=o.c});
var h=(title?'<h2>'+title+'</h2>':"")+'<div style="display:flex;gap:8px;align-items:center;margin:6px 0 12px"><button class="sm" id="py" aria-label="Previous year">‹</button><h3>'+year+'</h3><button class="sm" id="ny" aria-label="Next year">›</button></div><div class="yg" role="img" aria-label="'+title+' '+year+'"><b></b>'+Array.from({length:31},function(_,i){return"<b>"+((i+1)%5===0||i===0?i+1:"")+"</b>"}).join("");
for(var m=0;m<12;m++){h+="<b>"+MN[m].slice(0,3)+"</b>";var dim=new Date(year,m+1,0).getDate();
for(var d=1;d<=31;d++){if(d>dim){h+="<span></span>";continue}
var id=year+"-"+String(m+1).padStart(2,"0")+"-"+String(d).padStart(2,"0"),v=S.e[id]&&S.e[id][key];
h+="<i"+(v&&map[v]?' style="background:'+map[v]+'" title="'+id+": "+v+'"':"")+"></i>"}}
return h+'</div><div class="lg">'+Object.keys(map).map(function(k){return'<span style="--c:'+map[k]+'">'+k+"</span>"}).join("")+"</div>"}
var BING=["Drank enough water","Went outside","Talked to someone I trust","Moved my body","Ate a proper meal","Did something kind for myself","Took a break from my phone","Slept before midnight","Laughed","Tidied a small space","Listened to a favorite song","Said no to something","Wrote in my journal","Asked for help","Tried something new","Rested without guilt"];
function bingo(){var ym=today.slice(0,7),b=S.b[ym]||[];
return"<h2>Monthly Bingo</h2><p class=\"sub\">"+MN[+ym.slice(5)-1]+". Tap a square when you’ve done it. Small things count.</p><div class=\"bingo\">"+BING.map(function(t,i){return'<button type="button" data-b="'+i+'" aria-pressed="'+(b.indexOf(i)>-1)+'">'+t+"</button>"}).join("")+'</div><p class="cap">'+b.length+" of 16 done</p>"}
function movies(){
var h='<h2>Movies</h2><p class="sub">Your watchlist and ratings.</p><div class="row"><input type="text" id="mt" aria-label="Movie title" placeholder="Movie title"><select id="ms" aria-label="Status"><option>Watchlist</option><option>Watched</option></select></div><p><button class="pri" id="madd">Add movie</button></p>';
if(!S.m.length)h+='<p class="hint">Nothing here yet. Add a movie you’d like to watch.</p>';
S.m.forEach(function(m,i){h+='<div class="item"><div><strong>'+esc(m.t)+'</strong><br><span class="hint">'+m.s+"</span></div><div>"+(m.s==="Watched"?'<span class="stars" role="group" aria-label="Rating">'+[1,2,3,4,5].map(function(r){return'<button type="button" class="star'+(m.r>=r?" on":"")+'" data-ms="'+i+":"+r+'" aria-label="'+r+' star">★</button>'}).join("")+"</span>":'<button class="sm" data-mw="'+i+'">Mark watched</button>')+' <button class="sm" data-md="'+i+'" aria-label="Remove '+esc(m.t)+'">Remove</button></div></div>'});
return h}
function letter(){
var h='<h2>Letter To My Future Self</h2><p class="sub">Write it now. It stays sealed until the day you choose.</p><div class="f"><label for="lt">Your letter</label><textarea id="lt" style="min-height:140px" placeholder="Dear future me,"></textarea></div><div class="f"><label for="ld">Open on</label><input type="date" id="ld" min="'+today+'"></div><button class="pri" id="ladd">Seal letter</button><div style="margin-top:14px">';
if(!S.l.length)h+='<p class="hint">Sealed letters will appear here.</p>';
S.l.forEach(function(l,i){var ok=l.d<=today;h+='<div class="item" style="align-items:flex-start"><div><strong>'+(ok?"Ready to read":"Sealed until "+l.d)+'</strong><br><span class="hint">Written '+l.w+"</span>"+(ok&&l.o?'<p style="white-space:pre-wrap">'+esc(l.t)+"</p>":"")+"</div><div>"+(ok&&!l.o?'<button class="sm" data-lo="'+i+'">Open</button> ':"")+'<button class="sm" data-ld="'+i+'">Delete</button></div></div>'});
return h+"</div>"}
function bars(rows,max,col){return rows.map(function(r){return'<div class="bar"><span>'+esc(r[0])+'</span><span class="t"><i style="width:'+Math.round(r[1]/max*100)+"%;"+(r[3]||col?"--c:"+(r[3]||col):"")+'"></i></span><span>'+r[2]+"</span></div>"}).join("")}
function idx(k,v){var f=fo(k);for(var i=0;i<f.O.length;i++)if(f.O[i].v===v)return i;return -1}
function groupAvg(k){var g={};Object.keys(S.e).forEach(function(d){var e=S.e[d];if(e[k]&&e.rate){(g[e[k]]=g[e[k]]||[]).push(+e.rate)}});
return fo(k).O.filter(function(o){return g[o.v]}).map(function(o){var a=g[o.v];return{v:o.v,avg:a.reduce(function(x,y){return x+y},0)/a.length,n:a.length}})}
function insights(){
var ks=Object.keys(S.e).filter(function(k){return Object.keys(S.e[k]).length}).sort();
var h="<h2>Insights</h2>";
if(ks.length<3)return h+'<p class="sub">Patterns show up after a few days of writing.</p><div class="note">You have logged '+ks.length+" day"+(ks.length===1?"":"s")+" so far. Come back after 3 or more days and this page will fill in.</div>";
h+='<p class="sub">Gentle patterns from your own entries. They are observations, not verdicts.</p>';
var rs=ks.filter(function(k){return S.e[k].rate}).map(function(k){return+S.e[k].rate}),avg=rs.length?(rs.reduce(function(a,b){return a+b},0)/rs.length).toFixed(1):"-";
var st=0,dd=new Date(today+"T00:00");if(!S.e[today]||!Object.keys(S.e[today]).length)dd.setDate(dd.getDate()-1);
while(S.e[iso(dd)]&&Object.keys(S.e[iso(dd)]).length){st++;dd.setDate(dd.getDate()-1)}
h+='<div class="stats"><div class="st"><b>'+ks.length+'</b>days written</div><div class="st"><b>'+st+'</b>day streak</div><div class="st"><b>'+avg+'</b>avg day rating</div></div><div class="cols"><div><h3>Moods</h3>';
var mf=fo("mood"),mc={};ks.forEach(function(k){var v=S.e[k].mood;if(v)mc[v]=(mc[v]||0)+1});
var mx=Math.max.apply(null,Object.keys(mc).map(function(k){return mc[k]}).concat([1]));
h+=bars(mf.O.filter(function(o){return mc[o.v]}).map(function(o){return[o.v,mc[o.v],mc[o.v],o.c]}),mx)||'<p class="hint">No moods logged yet.</p>';
h+="<h3 style=\"margin-top:14px\">Average anxiety and stress</h3>";
var lv=[];["anx","str"].forEach(function(k){var a=ks.map(function(d){return idx(k,S.e[d][k])}).filter(function(i){return i>=0});if(a.length){var m=a.reduce(function(x,y){return x+y},0)/a.length+1;lv.push([k==="anx"?"Anxiety":"Stress",m,m.toFixed(1)+"/5"])}});
h+=(bars(lv,5)||'<p class="hint">Nothing logged yet.</p>')+"</div><div><h3>Day rating by sleep</h3>";
var sl=groupAvg("sleep");h+=(bars(sl.map(function(x){return[x.v,x.avg,x.avg.toFixed(1)]}),5)||'<p class="hint">Log sleep and a day rating to see this.</p>');
h+='<h3 style="margin-top:14px">Day rating by weather</h3>';var wx=groupAvg("wx");h+=(bars(wx.map(function(x){return[x.v,x.avg,x.avg.toFixed(1)]}),5)||'<p class="hint">Log weather and a day rating to see this.</p>')+"</div></div>";
var W=["Sundays","Mondays","Tuesdays","Wednesdays","Thursdays","Fridays","Saturdays"],ws={};
ks.forEach(function(k){var i=idx("str",S.e[k].str);if(i>=0){var w=new Date(k+"T00:00").getDay();(ws[w]=ws[w]||[]).push(i+1)}});
var notes=[],best=sl.slice().sort(function(a,b){return b.avg-a.avg})[0];
if(sl.length>1&&best)notes.push("Your best-rated days tend to follow sleep of "+best.v+" ("+best.avg.toFixed(1)+" out of 5).");
var bw=wx.slice().sort(function(a,b){return b.avg-a.avg})[0];if(wx.length>1&&bw)notes.push(bw.v+" days have felt best to you so far.");
var wk=Object.keys(ws).map(function(w){return[w,ws[w].reduce(function(a,b){return a+b},0)/ws[w].length]}).sort(function(a,b){return b[1]-a[1]})[0];
if(Object.keys(ws).length>1&&wk)notes.push(W[wk[0]]+" tend to be your most stressful days.");
notes.push("Progress isn’t a straight line. Writing on a hard day counts too.");
return h+'<div style="margin-top:14px">'+notes.map(function(n){return'<div class="note">'+n+"</div>"}).join("")+"</div>"}
var B=$("#book");
function render(anim,dir){
var p=P[pg],h="",full=false;
if(p.f)h='<div class="pg l"><div class="calw">'+calInner(p.f)+'</div><p class="hint" style="margin-top:12px">Tap a date to write or look back at that day.</p></div><div class="pg r">'+dayRight(p.f)+"</div>";
else{full=true;h='<div class="pg full">'+({about:about,yc:function(){return ygrid("A Year In Color","mood")},bingo:bingo,movies:movies,letter:letter})[p.id]()+"</div>"}
B.innerHTML=h;B.className="book"+(full?" fullb":"");fx(B);dec(B);glow(p);
if(anim){B.style.setProperty("--d",dir>0?"24px":"-24px");B.style.setProperty("--r",dir>0?"-5deg":"5deg");void B.offsetWidth;B.classList.add("turn")}
$("#toc").value=pg;$("#pv").disabled=pg===0;$("#nx").innerHTML=pg===P.length-1?"Lock "+LOCKS:"Next ›";$("#nx").disabled=false}
$("#toc").innerHTML=P.map(function(p,i){return'<option value="'+i+'">'+(i+1)+". "+p.t+"</option>"}).join("");
function go(n){if(n<0||n>=P.length)return;var d=n-pg;pg=n;render(true,d);window.scrollTo(0,0)}
$("#pv").onclick=function(){go(pg-1)};$("#nx").onclick=function(){pg===P.length-1?finishJ():go(pg+1)};$("#toc").onchange=function(){go(+this.value)};
function refreshCal(){var c=$(".calw");if(c&&P[pg].f)c.innerHTML=calInner(P[pg].f)}
B.addEventListener("click",function(ev){
var t=ev.target.closest("button");if(!t)return;var d=t.dataset,e,f;
if(d.pdel!==undefined){var pb=ent().pieces||[];pb.splice(+d.pdel,1);if(!pb.length)delete ent().pieces;save();render(false)}else if(d.edu!==undefined){S.me.edu=S.me.edu===d.edu?"":d.edu;save();t.parentNode.querySelectorAll(".chip").forEach(function(c){c.setAttribute("aria-pressed",c===t&&S.me.edu===d.edu)});updIdc();burst(t,t.querySelector(".em").textContent)}else if(d.ms){var q=d.ms.split(":"),mi=+q[0],rv=+q[1];S.m[mi].r=+S.m[mi].r===rv?0:rv;save();t.parentNode.querySelectorAll(".star").forEach(function(s,k){s.classList.toggle("on",k<S.m[mi].r)});anim(t,"spinx");if(S.m[mi].r)burst(t,"⭐")}else if(d.k){f=fo(d.k);e=ent();var on=e[d.k]===d.v;if(on)delete e[d.k];else e[d.k]=d.v;save();
t.parentNode.querySelectorAll(".chip").forEach(function(c){c.setAttribute("aria-pressed",!on&&c===t)});
if(!on){t.classList.remove("pop");void t.offsetWidth;t.classList.add("pop")}
var o=f.O.filter(function(x){return x.v===d.v})[0];$("#cap").innerHTML=on?"":'<span class="big ea'+ek(o.e)+' w-'+o.v.replace(/\W/g,"")+'">'+o.e+"</span> "+esc(o.v);refreshCal();anim(B.querySelector(".cd.s .m"),"mpop");if(!on)burst(t,o.e);glow(P[pg])}
else if(d.cn==="0"){day=today;cm={y:+today.slice(0,4),m:+today.slice(5,7)-1};render(false)}else if(d.cn){var dr=+d.cn;cm.m+=dr;if(cm.m<0){cm.m=11;cm.y--}if(cm.m>11){cm.m=0;cm.y++}refreshCal();anim($(".calw"),dr>0?"slr":"sll")}
else if(d.cd){day=d.cd;render(false)}
else if(d.b!==undefined){var ym=today.slice(0,7),b=S.b[ym]||(S.b[ym]=[]),i=+d.b,p=b.indexOf(i);p>-1?b.splice(p,1):b.push(i);save();render(false);if(p<0)burst(B.querySelector('[data-b="'+i+'"]'),"✨")}
else if(t.id==="py"){year--;render(false)}else if(t.id==="ny"){year++;render(false)}
else if(t.id==="madd"){var v=$("#mt").value.trim();if(!v){$("#mt").focus();return}S.m.unshift({t:v,s:$("#ms").value});save();render(false)}
else if(d.mw!==undefined){S.m[+d.mw].s="Watched";save();render(false)}
else if(d.md!==undefined){S.m.splice(+d.md,1);save();render(false)}
else if(t.id==="ladd"){var x=$("#lt").value.trim(),y=$("#ld").value;if(!x||!y){alert("Write your letter and pick a date to open it.");return}S.l.unshift({t:x,d:y,w:today});save();render(false)}
else if(d.lo!==undefined){S.l[+d.lo].o=1;save();render(false)}
else if(d.ld!==undefined){if(confirm("Delete this letter? This can’t be undone.")){S.l.splice(+d.ld,1);save();render(false)}}});
B.addEventListener("input",function(ev){var t=ev.target,d=t.dataset,e;
if(t.id==="trg"){e=ent();e.temp=t.value;save();var tn=B.querySelector("#tn");if(tn)tn.value=t.value;tdisp(t.value);refreshCal();return}
if(d.pc!==undefined){var pa=ent().pieces;if(pa&&pa[+d.pc]){pa[+d.pc].c=t.value;saveD()}return}
upw(t);if(d.me){S.me[d.me]=t.value;save();updIdc()}
else if(d.i){e=ent();e[d.i]=t.value;save();if(d.i==="temp"){tdisp(t.value);var rg=B.querySelector("#trg");if(rg&&t.value!=="")rg.value=t.value}refreshCal()}
else if(d.m!==undefined){e=ent();e.music=e.music||["","",""];e.music[+d.m]=t.value;save();t.closest(".song").classList.toggle("on",!!t.value.trim());refreshCal()}
else if(d.q!==undefined){e=ent();e.q=e.q||[];e.q[+d.q]=t.value;save();refreshCal()}});
B.addEventListener("change",function(ev){var t=ev.target;if(t.id==="phf"){addFiles(t.files);t.value="";return}if(t.dataset.mr!==undefined){S.m[+t.dataset.mr].r=t.value;save()}});
function logo(s){var g="lg"+s;return'<svg class="logo" width="'+s+'" height="'+s+'" viewBox="0 0 48 48" role="img" aria-label="One Day at a Time logo"><defs><linearGradient id="'+g+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC371"/><stop offset="1" stop-color="#FF7A8A"/></linearGradient></defs><rect width="48" height="48" rx="14" fill="var(--acc)"/><g class="sun"><g class="rays" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"><path d="M24 6v3M13 11l2 2M35 11l-2 2M8 19h3M37 19h3"/></g><circle cx="24" cy="19" r="7" fill="url(#'+g+')"/></g><path d="M9 39c5-3 10-3 15 0 5-3 10-3 15 0V29c-5-3-10-3-15 0-5-3-10-3-15 0z" fill="#fff"/><path d="M24 29v9" stroke="var(--acc)" stroke-width="1.6"/></svg>'}
var IO=null;
function io(){return IO||(IO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("on");IO.unobserve(e.target)}})},{threshold:.05}))}
function fx(root){var pc=new Map();root.querySelectorAll(".chip,.cd,.fc,.ic,.sc,.hc,.st,.item,.wk>div,.bingo button,.f,.authc").forEach(function(el){var p=el.parentNode,n=pc.get(p)||0;pc.set(p,n+1);el.style.setProperty("--i",Math.min(n,14));el.classList.add("rv");if(!window.IntersectionObserver){el.classList.add("on");return}io().observe(el)})}
function anim(el,c){if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c)}
function burst(el,ch){if(navigator.vibrate)try{navigator.vibrate(12)}catch(e){}if(!el||matchMedia("(prefers-reduced-motion: reduce)").matches)return;var r=el.getBoundingClientRect();
for(var i=0;i<9;i++){var s=document.createElement("span"),a=i/9*Math.PI*2+Math.random()*.5,k=50+Math.random()*50;s.className="bp";s.textContent=ch;
s.style.cssText="left:"+(r.left+r.width/2)+"px;top:"+(r.top+r.height/2)+"px;--dx:"+Math.cos(a)*k+"px;--dy:"+Math.sin(a)*k+"px;font-size:"+(12+Math.random()*10)+"px";document.body.appendChild(s);setTimeout(function(x){x.remove()},800,s)}}
function glow(p){var o=p&&p.f&&p.f.O&&p.f.O.filter(function(x){return x.v===ent()[p.f.k]})[0];B.style.setProperty("--glow",o?(o.c||"var(--acc)"):"var(--acc)")}
function cnt(){document.querySelectorAll(".st b").forEach(function(b){var t=b.textContent,v=parseFloat(t);if(isNaN(v)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;var dc=(t.split(".")[1]||"").length,t0=null;
function step(ts){t0=t0||ts;var k=Math.min((ts-t0)/800,1),e=1-Math.pow(1-k,3);b.textContent=(v*e).toFixed(dc);if(k<1)requestAnimationFrame(step)}requestAnimationFrame(step)})}
function tstr(v){v=+v;var e=v<15?"🥶":v<24?"🌤️":v<31?"☀️":"🔥";return'<span class="big ea'+ek(e)+'">'+e+"</span> "+v+"°C"}
function tdisp(v){var x=$("#tdisp");if(x)x.innerHTML=v===""?"Slide to set the temperature":tstr(v)}
document.addEventListener("pointermove",function(ev){var el=ev.target.closest?ev.target:null;if(!el)return;
var t=el.closest(".fw"),c=t&&t.querySelector(".cv");
if(c){var r=t.getBoundingClientRect();c.style.setProperty("--ry",((ev.clientX-r.left)/r.width-.5)*18+"deg");c.style.setProperty("--rx",-((ev.clientY-r.top)/r.height-.5)*14+"deg")}
else document.querySelectorAll(".fw .cv").forEach(function(x){x.style.removeProperty("--ry");x.style.removeProperty("--rx")});
var s=el.closest(".fc,.ic,.sc,.st,.hc,.authc");if(s){var q=s.getBoundingClientRect();s.style.setProperty("--mx",ev.clientX-q.left+"px");s.style.setProperty("--my",ev.clientY-q.top+"px")}});
var EK={"☀️":2,"⛈️":4,"⚡":4,"🌧️":5,"☁️":5,"🔥":8,"😴":5,"😱":4,"😢":9,"🤒":4,"🏃":0,"🐢":5,"💚":8,"🌟":3,"✨":3,"🌑":3,"🌕":3};
function ek(e){if(EK[e]!=null)return EK[e];var s=0;for(var i=0;i<e.length;i++)s+=e.charCodeAt(i);return s%10}
function tc(s){return s.replace(/(^|\s)(\S)/g,function(m,a,b){return a+b.toUpperCase()})}
var EYE='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
var EYE2='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.9 17.9A10.1 10.1 0 0 1 12 19C5.6 19 2 12 2 12a18 18 0 0 1 4.1-5.1M9.9 5.2A9.7 9.7 0 0 1 12 5c6.4 0 10 7 10 7a18 18 0 0 1-2.2 3.2"/><path d="M1 1l22 22"/></svg>';
var EDU=[["🎒","Elementary"],["📘","High School"],["📚","Senior High"],["🎓","College"],["🧑‍🎓","Graduate School"],["💼","Other"]];
function zodiac(m,d){var A=[["♑","Capricorn"],["♒","Aquarius"],["♓","Pisces"],["♈","Aries"],["♉","Taurus"],["♊","Gemini"],["♋","Cancer"],["♌","Leo"],["♍","Virgo"],["♎","Libra"],["♏","Scorpio"],["♐","Sagittarius"]],C=[20,19,21,20,21,21,23,23,23,23,22,22],a=A[(m-1+(d>=C[m-1]?1:0))%12];return[a[0]+"\uFE0F",a[1]]}
function idc(){
var m=S.me,n=(m.name||"").trim(),ini=n?n.split(/\s+/).filter(Boolean).slice(0,2).map(function(w){return w[0].toUpperCase()}).join(""):"?",hue=0,age="",nx="",zd=null;
for(var i=0;i<n.length;i++)hue=(hue*31+n.charCodeAt(i))%360;
var bd=m.bd?new Date(m.bd+"T00:00"):null;
if(bd&&!isNaN(bd)){var t=new Date(today+"T00:00"),a=t.getFullYear()-bd.getFullYear();if(new Date(t.getFullYear(),bd.getMonth(),bd.getDate())>t)a--;
var nb=new Date(t.getFullYear(),bd.getMonth(),bd.getDate());if(nb<t)nb.setFullYear(t.getFullYear()+1);var dd=Math.round((nb-t)/864e5);
age=a+" years old";nx=dd===0?"Happy birthday! 🎂":dd+" day"+(dd===1?"":"s")+" until your birthday";zd=zodiac(bd.getMonth()+1,bd.getDate())}
var ed=EDU.filter(function(x){return x[1]===m.edu})[0];
return'<div class="av" style="--h:'+hue+'"><span>'+esc(ini)+"</span></div><h3>"+esc(n||"Your full name")+"</h3>"+(age?'<p class="ag"><b>'+age+'</b></p><p class="hint">'+nx+"</p>":'<p class="hint">Add your birthday to see your age.</p>')+(zd?'<p class="zd"><span class="big ea'+ek(zd[0])+'">'+zd[0]+"</span> "+zd[1]+"</p>":"")+(ed||m.school?'<p class="eb">'+(ed?'<span class="big ea'+ek(ed[0])+'" style="font-size:1.8rem">'+ed[0]+"</span> "+ed[1]:"")+(m.school?"<br>"+esc(m.school):"")+"</p>":'<p class="hint">Add your education to complete your card.</p>')}
function updIdc(){var c=$("#idc");if(c)c.innerHTML=idc()}
function about(){var m=S.me;
return'<div class="ab"><div class="idc" id="idc">'+idc()+'</div><div><h2>About Me</h2><p class="sub">Tell your journal who it belongs to.</p><div class="f"><label for="me_name">Full Name</label><input id="me_name" type="text" data-me="name" autocomplete="name" value="'+esc(m.name)+'" placeholder="e.g. Maria Santos Cruz"></div><div class="f"><label for="me_bd">Birthday</label><input id="me_bd" type="date" data-me="bd" max="'+today+'" value="'+esc(m.bd)+'"></div><div class="f"><div class="l">Educational Background</div><div class="chips" role="group" aria-label="Education level">'+EDU.map(function(x){return'<button type="button" class="chip" data-edu="'+x[1]+'" aria-pressed="'+(m.edu===x[1])+'"><span class="em ea'+ek(x[0])+'">'+x[0]+"</span>"+x[1]+"</button>"}).join("")+'</div><input type="text" data-me="school" aria-label="School or program" style="margin-top:10px" value="'+esc(m.school)+'" placeholder="School or program, e.g. BS Psychology"></div></div></div>'}
function calInner(f){
var y=cm.y,m=cm.m,first=new Date(y,m,1).getDay(),dim=new Date(y,m+1,0).getDate(),lg=0;
var h='<div class="calh"><button class="sm" data-cn="-1" aria-label="Previous month">‹</button><h3>'+MN[m]+" "+y+'</h3><button class="sm" data-cn="1" aria-label="Next month">›</button></div><div class="cg">'+"SMTWTFS".split("").map(function(c){return"<b>"+c+"</b>"}).join("");
for(var i=0;i<first;i++)h+="<span></span>";
for(var d=1;d<=dim;d++){var id=y+"-"+String(m+1).padStart(2,"0")+"-"+String(d).padStart(2,"0"),mk=mark(f,id);if(mk)lg++;
h+='<button class="cd'+(id===day?" s":"")+(id===today?" t":"")+(mk?" has":"")+'" style="--i:'+d+'" data-cd="'+id+'"'+(id>today?" disabled":"")+' aria-label="'+id+'">'+d+'<span class="m">'+mk+"</span></button>"}
return h+'</div><div class="prog"><i style="width:'+Math.round(lg/dim*100)+'%"></i></div><p class="hint cs"><span>'+lg+" of "+dim+' days logged</span><button class="sm" data-cn="0">Today</button></p>'}
var icm={y:+today.slice(0,4),m:+today.slice(5,7)-1};
function ical(f){
var y=icm.y,m=icm.m,first=new Date(y,m,1).getDay(),dim=new Date(y,m+1,0).getDate(),pi=P.map(function(p){return p.id}).indexOf(f.k);
var h='<div class="ical">'+"SMTWTFS".split("").map(function(c){return"<b>"+c+"</b>"}).join("");
for(var i=0;i<first;i++)h+="<span></span>";
for(var d=1;d<=dim;d++){var id=y+"-"+String(m+1).padStart(2,"0")+"-"+String(d).padStart(2,"0"),mk=mark(f,id),st="--i:"+d;
if(mk){var o=f.O&&f.O.filter(function(x){return x.v===S.e[id][f.k]})[0];st+=";background:color-mix(in srgb,"+(o&&o.c?o.c:"var(--acc)")+" 34%,var(--soft))"}
h+='<button class="icell" style="'+st+'" data-ij="'+pi+":"+id+'"'+(id>today?" disabled":"")+' aria-label="'+id+(mk?" logged":"")+'"><small>'+d+'</small><span class="v">'+mk+"</span></button>"}
return h+"</div>"}
function wc(s){return(String(s).trim().match(/\S+/g)||[]).length}
function setwc(t){var n=wc(t.value),w=t.parentNode.querySelector(".wc");if(w)w.textContent=n+(n===1?" word":" words");t.parentNode.classList.toggle("filled",n>0)}
function dec(root){root.querySelectorAll("textarea[data-i],textarea[data-q]").forEach(function(t){var p=t.parentNode;if(p.querySelector(".wc"))return;var s=document.createElement("span");s.className="wc";p.appendChild(s);t.dataset.w=wc(t.value);setwc(t)})}
var FE=[["rice","🍚"],["egg","🍳"],["coffee","☕"],["tea","🍵"],["bread","🍞"],["chicken","🍗"],["fish","🐟"],["noodle","🍜"],["pasta","🍝"],["pizza","🍕"],["burger","🍔"],["salad","🥗"],["apple","🍎"],["banana","🍌"],["fruit","🍓"],["milk","🥛"],["soup","🍲"],["cake","🍰"],["ice cream","🍨"],["water","💧"]];
function fchips(s){return String(s||"").split(",").map(function(x){return x.trim()}).filter(Boolean).map(function(x){var l=x.toLowerCase(),em="🍽️";for(var i=0;i<FE.length;i++)if(l.indexOf(FE[i][0])>-1){em=FE[i][1];break}return'<span class="fc2"><span class="ea'+ek(em)+'">'+em+"</span> "+esc(x)+"</span>"}).join("")}
function upw(t){var d=t.dataset;
if(t.matches("textarea[data-i],textarea[data-q]")){var o=+d.w||0,n;setwc(t);n=wc(t.value);d.w=n;if(o<10&&n>=10)burst(t,"✨");if(o<40&&n>=40)burst(t,"🎉")}
if(d.i==="food"){var x=$("#fch");if(x)x.innerHTML=fchips(t.value)}}
(function(){var x0=0,y0=0,ok=false,b=$("#book");
b.addEventListener("touchstart",function(e){ok=!e.target.closest("input,textarea,select,.yg,.ical");x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
b.addEventListener("touchend",function(e){if(!ok)return;var c=e.changedTouches[0],dx=c.clientX-x0,dy=c.clientY-y0;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*2){if(dx<0){if(pg<P.length-1)go(pg+1)}else go(pg-1)}},{passive:true})})();
var MAXP=6,newPc=-1,LOCK='<svg class="lock" viewBox="0 0 64 76" width="52" height="62" aria-hidden="true"><defs><linearGradient id="lkg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9A3"/><stop offset="1" stop-color="#C99A2E"/></linearGradient></defs><path class="shk" d="M18 36V24a14 14 0 0 1 28 0v12" fill="none" stroke="url(#lkg)" stroke-width="7" stroke-linecap="round"/><rect class="lbd" x="8" y="34" width="48" height="38" rx="10" fill="url(#lkg)"/><circle cx="32" cy="50" r="5" fill="#2B1B5E"/><rect x="30" y="52" width="4" height="10" rx="2" fill="#2B1B5E"/></svg>',LOCKS='<svg class="lk16" viewBox="0 0 64 76" width="15" height="18" aria-hidden="true"><path class="shk" d="M18 36V24a14 14 0 0 1 28 0v12" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><rect x="8" y="34" width="48" height="38" rx="10" fill="currentColor"/></svg>';
function toast(m){var el=$("#saved");el.textContent=m;el.classList.add("on");clearTimeout(tm);tm=setTimeout(function(){el.classList.remove("on")},2400)}
var sdt;function saveD(){clearTimeout(sdt);sdt=setTimeout(save,450)}
function pcard(p,i){return'<figure class="pc'+(i===newPc?" dev":"")+'" style="--r:'+((i*37%9)-4)+'deg"><span class="tp"></span><img src="'+p.s+'" alt="Piece of today, tap to enlarge"><input type="text" data-pc="'+i+'" maxlength="60" value="'+esc(p.c)+'" placeholder="How did it feel?" aria-label="Caption for piece '+(i+1)+'"><button type="button" class="px" data-pdel="'+i+'" aria-label="Remove this piece">✕</button></figure>'}
function phPage(e){var a=e.pieces||[],full=a.length>=MAXP;
var h='<p class="story">Sometimes, a single photo can capture how your day felt, what you experienced, or a small moment worth remembering.</p><label class="drop'+(full?" full":"")+'" id="drop"><input type="file" accept="image/*" id="phf" class="vh" multiple><span class="dz">📷</span><b>'+(full?"Your day is full":"Add a piece")+'</b><small>'+(full?"Remove one to add another.":"Tap to choose or take a photo, or drop one here")+'</small></label><div class="pcs" id="pcs">'+a.map(pcard).join("")+'</div><p class="hint center" id="pcm">'+(a.length?a.length+" of "+MAXP+" pieces for this day.":"No pieces yet. Your first one can be tiny.")+"</p>";
newPc=-1;return h}
function addFiles(fl){
var e=ent(),a=e.pieces||(e.pieces=[]),room=MAXP-a.length,list=Array.prototype.slice.call(fl).filter(function(f){return/^image\//.test(f.type)}).slice(0,Math.max(room,0)),done=0;
if(!list.length){toast(room<=0?"You can keep up to "+MAXP+" pieces a day.":"Please choose a photo.");if(!a.length)delete e.pieces;return}
function fin(){if(++done<list.length)return;if(!a.length)delete e.pieces;newPc=a.length-1;save();render(false);burst($("#drop")||B,"📸")}
list.forEach(function(f){var fr=new FileReader();fr.onerror=function(){toast("That photo couldn’t be read.");fin()};
fr.onload=function(){var im=new Image();im.onerror=function(){toast("That photo format isn’t supported.");fin()};
im.onload=function(){var k=Math.min(1,640/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);a.push({s:c.toDataURL("image/jpeg",.62),c:""});fin()};
im.src=fr.result};fr.readAsDataURL(f)})}
function lightbox(src){var d=document.createElement("div");d.className="lb";d.innerHTML='<img src="'+src+'" alt="Piece of today"><button type="button" aria-label="Close">✕</button>';d.onclick=function(){d.remove()};document.body.appendChild(d)}
(function(){var b=$("#book");
b.addEventListener("click",function(ev){var im=ev.target.closest(".pc img");if(im)lightbox(im.src)});
b.addEventListener("dragover",function(ev){var z=ev.target.closest("#drop");if(z){ev.preventDefault();z.classList.add("hot")}});
b.addEventListener("dragleave",function(ev){var z=ev.target.closest("#drop");if(z)z.classList.remove("hot")});
b.addEventListener("drop",function(ev){var z=ev.target.closest("#drop");if(z){ev.preventDefault();z.classList.remove("hot");addFiles(ev.dataTransfer.files)}})})();
function finishJ(){
var o=$("#cout");pg=0;o.classList.remove("fade");o.hidden=false;
o.innerHTML='<div class="cvwrap"><div class="cv closing">'+magic()+'<div class="lab">'+logo(56)+'<h1>One Day at a Time</h1><p>See you tomorrow</p></div><div class="lockw">'+LOCK+'</div></div><p class="bye">Locked and safe. See you tomorrow 🌙</p></div>';
$("#nb").classList.add("shut");
setTimeout(function(){burst(o.querySelector(".lockw"),"✨")},2250);
setTimeout(function(){o.classList.add("fade")},3900);
setTimeout(function(){o.hidden=true;o.innerHTML="";$("#nb").classList.remove("shut");view="dash";shell()},4600)}
function magic(){return'<i class="spk a1">✦</i><i class="spk a2">✧</i><i class="spk a3">✦</i><i class="spk a4">✧</i><i class="moon"></i>'}
async function gate(t){var p=$("#dpw"),er=$("#derr"),u=lj("odat_users",{})[U];
if(!p.value){er.textContent="Enter your password first.";p.focus();anim(p,"nope");return}
if(!u||(await hx(u.s+p.value))!==u.h){er.textContent="That password isn’t right.";anim(p,"nope");return}
er.textContent="";t.dataset.ok=1;t.click();delete t.dataset.ok}
function blank(){return{e:{},b:{},m:[],l:[],me:{},set:{}}}
function norm(){var b=blank();for(var k in b)if(!S[k])S[k]=b[k]}
var V=$("#view"),TOP=$("#top"),view="landing",tab="reg",hq="",hm="",irg="30",hshow=40;
function lj(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function sj(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var ACC={plum:["#6D5BD0","#A99BFF","#3A3270"],ocean:["#2F7DD1","#7DB6F2","#1E4F86"],sage:["#2E9E7A","#7FD3B4","#17604A"],rose:["#D1527A","#F09AB6","#7A2A44"]};
function theme(t){var r=document.documentElement;if(t==="light"||t==="dark")r.setAttribute("data-theme",t);else r.removeAttribute("data-theme");sj("odat_theme",t||"system")}
function accent(a){var c=ACC[a]||ACC.plum,s=$("#accst");if(!s){s=document.createElement("style");s.id="accst";document.head.appendChild(s)}
s.textContent=":root{--acc:"+c[0]+";--cover:"+c[0]+"}@media(prefers-color-scheme:dark){:root:not([data-theme=\"light\"]){--acc:"+c[1]+";--cover:"+c[2]+"}}:root[data-theme=\"dark\"]{--acc:"+c[1]+";--cover:"+c[2]+"}"}
function isDark(){var t=document.documentElement.getAttribute("data-theme");return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches}
function hx(s){if(window.crypto&&crypto.subtle)return crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("")});return Promise.resolve(btoa(unescape(encodeURIComponent(s))))}
function hv(e,f){var v=e&&e[f.k];if(v==null)return false;if(Array.isArray(v))return v.join("").trim()!=="";return String(v).trim()!==""}
function dkeys(){return Object.keys(S.e).filter(function(k){return F.some(function(f){return hv(S.e[k],f)})}).sort()}
function streak(){var set={};dkeys().forEach(function(k){set[k]=1});var n=0,d=new Date(today+"T00:00");if(!set[today])d.setDate(d.getDate()-1);while(set[iso(d)]){n++;d.setDate(d.getDate()-1)}return n}
function mean(a){return a.reduce(function(x,y){return x+y},0)/a.length}
function top(){
var h='<button class="brand" data-v="'+(U?"dash":"landing")+'">'+logo(36)+"<span>One Day at a Time</span></button>";
if(U)h+='<nav class="mnav" aria-label="Main">'+[["dash","Dashboard","🏠"],["hist","History","📖"],["ins","Insights","📊"],["set","Settings","⚙️"]].map(function(x){return'<button data-v="'+x[0]+'"'+(view===x[0]?' aria-current="page"':"")+'><i class="ni">'+x[2]+"</i><span>"+x[1]+"</span></button>"}).join("")+"</nav>";
h+='<div class="tools">'+(U?"":'<button data-v="auth" data-t="in">Log in</button>')+'<button id="thm" aria-label="Switch between dark and light mode">'+(isDark()?"☀️":"🌙")+"</button>"+(U?'<button data-v="out">Log out</button>':"")+"</div>";
document.body.classList.toggle("hasnav",!!U);TOP.innerHTML=h}
function shell(){
if(!U&&["dash","hist","ins","set"].indexOf(view)>-1)view="auth";
$("#nb").hidden=true;V.hidden=false;TOP.hidden=false;top();
V.innerHTML=({landing:landing,auth:auth,dash:dash,hist:hist,ins:insP,set:setP})[view]();window.scrollTo(0,0);V.classList.remove("vin");void V.offsetWidth;V.classList.add("vin");fx(V);cnt()}
function nav(v,t){if(v==="out"){U=null;sj("odat_sess","");S=blank();view="landing"}else view=v;if(t)tab=t;shell()}
function landing(){
var G=[["💭","Check in","Rate your day, track your mood, anxiety, stress and energy."],["🛌","Your body","Health, sleep and steps, with a year of health to look back on."],["🌦️","Your day","Weather, temperature, food, spending and your top 3 songs."],["✍️","Reflect","A highlight, 5 gentle questions and a free note."],["🎨","Over time","A Year In Color, a history of every page and insights per feature."],["🎁","Extras","Monthly Bingo, a movies list and a letter to your future self."]];
return'<section class="hero"><div class="ht"><h1>Some days are harder than others.</h1><p class="lead">You don’t have to figure everything out today. One Day at a Time is a private journal for sorting through your thoughts, one small page at a time.</p><p><button class="pri" data-v="auth" data-t="reg">Create my journal</button> <button class="pri alt" data-v="auth" data-t="in">Log in</button></p></div><div class="fw"><div class="float"><div class="cv mini" aria-hidden="true">'+magic()+'<div class="lab">'+logo(56)+'<h1>One Day at a Time</h1></div></div></div></div></section><div class="fgrid">'+G.map(function(g){return'<div class="fc"><h3>'+g[0]+" "+g[1]+"</h3><p>"+g[2]+"</p></div>"}).join("")+'</div><p class="hint center">Your journal is stored only on this device. If you need urgent help, use the “Need support now?” button.</p>'}
function inp(id,l,t,ac){var i='<input id="a_'+id+'" name="'+id+'" type="'+t+'" autocomplete="'+ac+'">';return'<div class="f"><label for="a_'+id+'">'+l+'</label>'+(t==="password"?'<div class="pw">'+i+'<button type="button" class="eye" data-eye="a_'+id+'" aria-label="Show password">'+EYE+"</button></div>":i)+"</div>"}
function auth(){var r=tab==="reg";
return'<section class="authc"><div class="center">'+logo(52)+'</div><div class="tabs" style="margin-top:12px"><button data-t="reg" aria-pressed="'+r+'">Register</button><button data-t="in" aria-pressed="'+!r+'">Log in</button></div><h2>'+(r?"Start your journal":"Welcome back")+'</h2><form id="af" novalidate>'+(r?inp("n","Your name","text","given-name"):"")+inp("em","Email","email","email")+inp("pw","Password","password",r?"new-password":"current-password")+(r?inp("pc","Confirm password","password","new-password"):"")+'<p id="err" class="err" role="alert"></p><button class="pri" type="submit">'+(r?"Create account":"Log in")+'</button></form><p class="hint">Accounts live only in this browser. There is no password reset, and your entries do not sync to other devices.</p></section>'}
function fail(m){$("#err").textContent=m}
function userIn(em){U=em;sj("odat_sess",em);S=lj("odat:"+em,blank());norm();var s=S.set;if(!S.me.name&&s.name)S.me.name=s.name;theme(s.theme||lj("odat_theme","system"));accent(s.accent);view="dash";shell()}
async function doReg(f){
var n=f.n.value.trim(),em=f.em.value.trim().toLowerCase(),pw=f.pw.value,us=lj("odat_users",{});
if(!n||!/^\S+@\S+\.\S+$/.test(em))return fail("Enter your name and a valid email.");
if(pw.length<6)return fail("Use a password with at least 6 characters.");
if(pw!==f.pc.value)return fail("The two passwords don’t match.");
if(us[em])return fail("That email already has an account. Try logging in.");
var salt=Math.random().toString(36).slice(2),h=await hx(salt+pw),first=!Object.keys(us).length;
us[em]={s:salt,h:h};sj("odat_users",us);
var d=(first&&lj("odat",null))||blank();d.set=d.set||{};d.set.name=n;sj("odat:"+em,d);userIn(em)}
async function doLog(f){
var em=f.em.value.trim().toLowerCase(),u=lj("odat_users",{})[em];
if(!u||(await hx(u.s+f.pw.value))!==u.h)return fail("That email or password isn’t right.");userIn(em)}
function dash(){
var ks=dkeys(),rs=ks.filter(function(k){return S.e[k].rate}).map(function(k){return+S.e[k].rate}),av=rs.length?mean(rs).toFixed(1):"-",
te=S.e[today]||{},nf=F.filter(function(f){return hv(te,f)}).length,hr=new Date().getHours(),
g=hr<12?"Good morning":hr<18?"Good afternoon":"Good evening",nm=S.set.name||"friend",mf=fo("mood"),wk="";
for(var i=6;i>=0;i--){var d=new Date(today+"T00:00");d.setDate(d.getDate()-i);var id=iso(d),v=S.e[id]&&S.e[id].mood,o=v&&mf.O.filter(function(x){return x.v===v})[0];
wk+="<div>"+d.toLocaleDateString("en-US",{weekday:"short"})+"<span>"+(o?o.e:"·")+"</span></div>"}
return'<section class="dash"><div><h1>'+g+", "+esc(nm)+'.</h1><p class="lead">'+(nf?"You’ve filled "+nf+" of "+F.length+" pages today. Add more, or stop here. Both are fine.":"Nothing written today yet. One page is enough.")+'</p><div class="stats"><div class="st"><b>'+ks.length+'</b>days written</div><div class="st"><b>'+streak()+'</b>day streak</div><div class="st"><b>'+av+'</b>avg day rating</div></div><h3>This Week’s Moods</h3><div class="wk">'+wk+'</div><p><button class="pri" data-oj="1">Write today’s page</button> <button class="pri alt" data-v="hist">Look back</button></p></div><div class="fw"><div class="float"><button class="cv" id="cv" aria-label="Open your notebook">'+magic()+'<div class="lab">'+logo(56)+'<h1>One Day at a Time</h1><p>'+esc(nm)+'’s journal</p></div><div class="tap">tap to open</div></button></div></div></section>'}
function openJ(p,d){
if(d)day=d;if(p!=null)pg=p;
function show(){V.hidden=true;TOP.hidden=true;var n=$("#nb");n.hidden=false;n.classList.remove("in");void n.offsetWidth;n.classList.add("in");cm={y:+day.slice(0,4),m:+day.slice(5,7)-1};render(false);setTimeout(function(){burst(B,"✨")},350)}
var cv=$("#cv");if(cv){cv.classList.add("go");setTimeout(show,850)}else show()}
function disp(e,f){var v=e[f.k];if(f.ty==="ph")return"<br>"+v.map(function(p){return'<span class="pth"><img src="'+p.s+'" alt="">'+(p.c?"<i>"+esc(p.c)+"</i>":"")+"</span>"}).join("");
if(f.ty==="mu")return esc(v.filter(Boolean).join(" · "));
if(f.ty==="qs")return"\n"+v.map(function(a,i){return a&&a.trim()?QS[i]+"\n"+esc(a):""}).filter(Boolean).join("\n");
return esc(v)+(f.ty==="n"?"°C":"")}
function card(k){
var e=S.e[k],lb=new Date(k+"T00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric",year:"numeric"}),
em=F.filter(function(f){return f.O&&e[f.k]}).map(function(f){var o=f.O.filter(function(x){return x.v===e[f.k]})[0];return o?'<span title="'+f.t+": "+esc(o.v)+'">'+o.e+"</span>":""}).join(""),
dt=F.filter(function(f){return hv(e,f)}).map(function(f){return"<div><b>"+f.t+":</b> "+disp(e,f)+"</div>"}).join("");
return'<details class="hc"><summary><span class="hd">'+lb+'</span><span class="he">'+em+'</span></summary><div class="hb">'+dt+'<p><button class="sm" data-ed="'+k+'">Edit in notebook</button> <button class="sm" data-del="'+k+'">Delete</button></p></div></details>'}
function histList(){
var q=hq.toLowerCase(),all=dkeys(),ks=all.slice().reverse().filter(function(k){return(!hm||k.indexOf(hm)===0)&&(!q||JSON.stringify(S.e[k],function(a,b){return a==="s"?undefined:b}).toLowerCase().indexOf(q)>-1)});
if(!ks.length)return'<p class="hint">'+(all.length?"No pages match that search.":"No pages yet. Open your notebook and write your first one.")+"</p>";
return ks.slice(0,hshow).map(card).join("")+(ks.length>hshow?'<p><button class="sm" id="more">Show more</button></p>':"")}
function hist(){
var ms={};dkeys().forEach(function(k){ms[k.slice(0,7)]=1});
return'<section><h1>Journal History</h1><p class="lead">Every page you’ve written, newest first. Open a day to read it, or edit it in the notebook.</p><div class="hf"><input type="text" id="hq" aria-label="Search entries" placeholder="Search your words" value="'+esc(hq)+'" style="max-width:260px"><select id="hm" aria-label="Month" style="max-width:200px"><option value="">All months</option>'+Object.keys(ms).sort().reverse().map(function(m){return'<option value="'+m+'"'+(hm===m?" selected":"")+">"+MN[+m.slice(5)-1]+" "+m.slice(0,4)+"</option>"}).join("")+'</select></div><div id="hl">'+histList()+"</div></section>"}
var IC={rate:"⭐",mood:"🙂",anx:"😟",str:"🌩️",en:"🔋",health:"💚",sleep:"🌙",steps:"👣",wx:"⛅",temp:"🌡️",food:"🍽️",money:"🪙",music:"🎵",hi:"✨",q:"❓",note:"📝",pieces:"📸"};
var ORD={anx:1,str:1,en:1,sleep:1,steps:1,money:1},STOP="and the with for from some had was ate got have just that this".split(" ");
function wd(s){return(String(s).toLowerCase().match(/[a-zñ']+/g)||[])}
function gA(k,ks){var g={};ks.forEach(function(d){var e=S.e[d];if(e[k]&&e.rate)(g[e[k]]=g[e[k]]||[]).push(+e.rate)});
return fo(k).O.filter(function(o){return g[o.v]}).map(function(o){return{v:o.v,avg:mean(g[o.v])}})}
function fcard(f,ks){
var vs=ks.filter(function(k){return hv(S.e[k],f)}),n=vs.length,t="",b="";
if(n){
if(f.O){var c={};vs.forEach(function(k){var v=S.e[k][f.k];c[v]=(c[v]||0)+1});
var rows=f.O.filter(function(o){return c[o.v]}).map(function(o){return[o.v,c[o.v],c[o.v],o.c]}),tp=rows.slice().sort(function(a,b){return b[1]-a[1]})[0];
b=bars(rows,tp[1]);
if(f.k==="rate"){var av=mean(vs.map(function(k){return+S.e[k].rate}));t="Average <b>"+av.toFixed(1)+"/5</b> across "+n+" days.";
if(n>=4){var h=Math.floor(n/2),a1=mean(vs.slice(0,h).map(function(k){return+S.e[k].rate})),a2=mean(vs.slice(h).map(function(k){return+S.e[k].rate})),df=a2-a1;t+=df>.3?" Recent days are rated higher than earlier ones.":df<-.3?" Recent days are rated lower. Be gentle with yourself.":" Your ratings have been steady."}}
else{t="Most common: <b>"+tp[0]+"</b> ("+tp[1]+" of "+n+" days).";
if(ORD[f.k]){var ix=mean(vs.map(function(k){return idx(f.k,S.e[k][f.k])}));t+=" On average: <b>"+f.O[Math.round(ix)].v+"</b>."}
var ga=gA(f.k,ks).sort(function(a,b){return b.avg-a.avg});if(ga.length>1)t+=" Your day rating is highest on <b>"+ga[0].v+"</b> days ("+ga[0].avg.toFixed(1)+"/5)."}}
else if(f.ty==="n"){var a=vs.map(function(k){return+S.e[k].temp}).filter(function(x){return!isNaN(x)});t="Average <b>"+mean(a).toFixed(1)+"°C</b>, from "+Math.min.apply(null,a)+"° to "+Math.max.apply(null,a)+"°. "+a.filter(function(x){return x>=30}).length+" day(s) at 30° or warmer."}
else if(f.ty==="x"||f.ty==="mu"){var cc={};vs.forEach(function(k){var v=S.e[k][f.k];(f.ty==="mu"?v.map(function(s){return s.trim().toLowerCase()}).filter(Boolean):wd(v).filter(function(w){return w.length>2&&STOP.indexOf(w)<0})).forEach(function(w){cc[w]=(cc[w]||0)+1})});
var r2=Object.keys(cc).map(function(w){return[w,cc[w],cc[w]]}).sort(function(a,b){return b[1]-a[1]}).slice(0,5);
t=n+" day(s) logged."+(r2.length&&r2[0][1]>1?" Most repeated: <b>"+esc(r2[0][0])+"</b>.":"");b=r2.length?bars(r2,r2[0][1]):""}
else if(f.ty==="ph"){var pc=vs.map(function(k){return S.e[k].pieces.length});t=n+" day(s) with a piece saved, "+pc.reduce(function(x,y){return x+y},0)+" pieces in total. Most in one day: "+Math.max.apply(null,pc)+"."}else{var w=vs.map(function(k){var v=S.e[k][f.k];return wd(Array.isArray(v)?v.join(" "):v).length});t=n+" day(s) written, "+w.reduce(function(x,y){return x+y},0)+" words in total. Longest entry: "+Math.max.apply(null,w)+" words."+(f.ty==="qs"?" Average answered: "+mean(vs.map(function(k){return S.e[k].q.filter(function(x){return x&&x.trim()}).length})).toFixed(1)+" of 5.":"")}}
return'<div class="ic"><h3>'+IC[f.k]+" "+f.t+"</h3>"+(n?"<p>"+t+"</p>"+b:'<p class="hint">Nothing logged in this range yet.</p>')+ical(f)+"</div>"}
function insP(){
var ks=dkeys();if(irg!=="all"){var c=new Date(today+"T00:00");c.setDate(c.getDate()-(+irg-1));var cs=iso(c);ks=ks.filter(function(k){return k>=cs})}
var bm=(S.b[today.slice(0,7)]||[]).length,bt=Object.keys(S.b).reduce(function(a,k){return a+S.b[k].length},0),
wm=S.m.filter(function(m){return m.s==="Watched"}),rt=wm.filter(function(m){return m.r}).map(function(m){return+m.r}),
ls=S.l.filter(function(l){return l.d>today}).length,lr=S.l.filter(function(l){return l.d<=today}).length;
return'<section><h1>Insights</h1><p class="lead">Each feature has its own card. These are patterns in your own entries, not verdicts.</p><div class="chips rng" role="group" aria-label="Date range">'+[["7","Last 7 days"],["30","Last 30 days"],["all","All time"]].map(function(x){return'<button class="chip" data-rg="'+x[0]+'" aria-pressed="'+(irg===x[0])+'">'+x[1]+"</button>"}).join("")+'</div><div class="calh imn"><button class="sm" data-im="-1" aria-label="Previous month">‹</button><h3>'+MN[icm.m]+" "+icm.y+'</h3><button class="sm" data-im="1" aria-label="Next month">›</button></div><p class="hint">'+ks.length+" day(s) written in this range."+(ks.length<3?" Patterns get clearer after a few days.":"")+'</p><div class="ig">'+F.map(function(f){return fcard(f,ks)}).join("")+
'<div class="ic"><h3>🎨 A Year In Color</h3><p>'+Object.keys(S.e).filter(function(k){return k.indexOf(year)===0&&S.e[k].mood}).length+" mood days colored in "+year+".</p></div><div class=\"ic\"><h3>🎯 Monthly Bingo</h3><p>"+bm+" of 16 squares this month. "+bt+" squares in total.</p></div><div class=\"ic\"><h3>🎬 Movies</h3><p>"+wm.length+" watched"+(rt.length?", average rating "+mean(rt).toFixed(1)+"/5":"")+". "+(S.m.length-wm.length)+" on your watchlist.</p></div><div class=\"ic\"><h3>💌 Letters To My Future Self</h3><p>"+ls+" sealed, "+lr+" ready to read.</p></div></div></section>"}
function setP(){
var s=S.set,th=s.theme||"system",ac=s.accent||"plum";
return'<section class="sp"><h1>Settings</h1><div class="sc"><h2>Profile</h2><div class="f"><label for="sn">Display name</label><input id="sn" type="text" value="'+esc(s.name)+'"></div><p class="hint">Signed in as '+esc(U)+'</p></div><div class="sc"><h2>Appearance</h2><div class="l">Theme</div><div class="chips" role="group" aria-label="Theme">'+[["system","💻","System"],["light","☀️","Light"],["dark","🌙","Dark"]].map(function(x){return'<button class="chip" data-th="'+x[0]+'" aria-pressed="'+(th===x[0])+'"><span class="em">'+x[1]+"</span>"+x[2]+"</button>"}).join("")+'</div><div class="l" style="margin-top:14px">Notebook color</div><div class="chips" role="group" aria-label="Notebook color">'+Object.keys(ACC).map(function(k){return'<button class="chip" data-ac="'+k+'" style="--cc:'+ACC[k][0]+'" aria-pressed="'+(ac===k)+'"><span class="em">●</span>'+k+"</button>"}).join("")+'</div></div><div class="sc"><h2>Your Data</h2><p class="hint">Entries are stored only on this device. Copy your data to back it up or move it.</p><div class="f"><label for="dpw">Enter your password first</label><div class="pw"><input id="dpw" type="password" autocomplete="current-password" placeholder="Your password"><button type="button" class="eye" data-eye="dpw" aria-label="Show password">'+EYE+'</button></div><p id="derr" class="err" role="alert"></p></div><p><button class="sm" id="exp">Show and copy my data</button> <button class="sm" id="imp">Import pasted data</button></p><textarea id="dt" aria-label="Your Data" hidden style="min-height:120px"></textarea><p><button class="sm" id="clr">Clear all entries</button> <button class="sm" id="dac">Delete my account</button></p></div></section>'}
document.addEventListener("click",function(ev){
if(ev.target.closest("#nb"))return;
var t=ev.target.closest("button");if(!t)return;var d=t.dataset;
if(["exp","imp","clr","dac"].indexOf(t.id)>-1&&!d.ok){gate(t);return}
if(t.id==="thm"){var n=isDark()?"light":"dark";S.set.theme=n;theme(n);save();top();return}
if(d.eye){var pi=$("#"+d.eye),sh=pi.type==="password";pi.type=sh?"text":"password";t.innerHTML=sh?EYE2:EYE;t.setAttribute("aria-label",sh?"Hide password":"Show password");anim(t,"mpop")}else if(d.v){nav(d.v,d.t)}else if(d.t){tab=d.t;shell()}
else if(t.id==="cv"){openJ(null)}else if(d.oj){openJ(1,today)}
else if(d.ed){openJ(1,d.ed)}else if(d.ij){var qq=d.ij.split(":");openJ(+qq[0],qq[1])}else if(d.im){var sy=window.scrollY;icm.m+=+d.im;if(icm.m<0){icm.m=11;icm.y--}if(icm.m>11){icm.m=0;icm.y++}shell();window.scrollTo(0,sy)}
else if(d.del){if(confirm("Delete this day’s entry? This can’t be undone.")){delete S.e[d.del];save();shell()}}
else if(t.id==="more"){hshow+=40;$("#hl").innerHTML=histList();fx($("#hl"))}
else if(d.rg){irg=d.rg;shell()}
else if(d.th){S.set.theme=d.th;theme(d.th);save();shell()}
else if(d.ac){S.set.accent=d.ac;accent(d.ac);save();shell()}
else if(t.id==="exp"){var a=$("#dt"),j=JSON.stringify(S);a.hidden=false;a.value=j;a.select();try{navigator.clipboard.writeText(j).catch(function(){})}catch(e){}}
else if(t.id==="imp"){var a2=$("#dt");if(a2.hidden||!a2.value.trim()){a2.hidden=false;a2.focus();a2.placeholder="Paste exported data here, then tap Import again.";return}
try{var o=JSON.parse(a2.value);if(!o||typeof o.e!=="object")throw 0;if(!confirm("Replace everything in this journal with the pasted data?"))return;var nm=S.set;S=o;norm();S.set=Object.assign({},S.set,{name:S.set.name||nm.name});save();shell()}catch(e){alert("That doesn’t look like exported journal data.")}}
else if(t.id==="clr"){if(confirm("Clear every journal entry? This can’t be undone.")){S.e={};save();shell()}}
else if(t.id==="dac"){if(confirm("Delete your account and all of its data? This can’t be undone.")){var us=lj("odat_users",{});delete us[U];sj("odat_users",us);try{localStorage.removeItem("odat:"+U)}catch(e){}nav("out")}}});
document.addEventListener("input",function(ev){var t=ev.target;
if(t.id==="hq"){hq=t.value;hshow=40;$("#hl").innerHTML=histList();fx($("#hl"))}
else if(t.id==="sn"){S.set.name=t.value;S.me.name=t.value;save()}});
document.addEventListener("change",function(ev){if(ev.target.id==="hm"){hm=ev.target.value;hshow=40;$("#hl").innerHTML=histList();fx($("#hl"))}});
document.addEventListener("submit",function(ev){ev.preventDefault();var f=ev.target.elements;tab==="reg"?doReg(f):doLog(f)});
$("#cls").onclick=function(){view="dash";shell()};
theme(lj("odat_theme","system"));accent("plum");
var sess=lj("odat_sess","");if(sess&&lj("odat_users",{})[sess])userIn(sess);else shell();

$("#sos").onclick=function(){$("#dlg").showModal()};$("#dclose").onclick=function(){$("#dlg").close()};
})();
