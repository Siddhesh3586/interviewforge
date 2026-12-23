"use strict";
const BANK=[
{id:"js1",cat:"JavaScript",diff:"Medium",q:"What is a closure in JavaScript? Give a real example.",hint:"Function + uske bahar ke variables ka connection socho.",points:["A closure is a function that remembers variables from its outer scope even after that outer function has finished","Classic example: a counter factory where count stays private and only increment() can change it","Used in event handlers, debounce/throttle, and data privacy patterns"],tip:"💡 Ek chhota code example bolna answer ko strong banata hai."},
{id:"js2",cat:"JavaScript",diff:"Easy",q:"Difference between var, let and const?",hint:"Scope, hoisting aur reassignment — teen angles.",points:["var is function-scoped and hoisted with undefined; let/const are block-scoped and in the temporal dead zone before declaration","const cannot be reassigned, but objects/arrays inside it can still be mutated","Modern practice: const by default, let when reassignment is needed, avoid var"],tip:"💡 TDZ ka naam lena bonus point hai."},
{id:"js3",cat:"JavaScript",diff:"Medium",q:"Explain event delegation and why it is useful.",hint:"Ek parent listener, bahut saare children.",points:["Attach one listener on a parent instead of many on children; events bubble up to the parent","Use event.target (or closest()) to find which child was clicked","Works for dynamically added elements and uses less memory"],tip:"💡 Todo list / table rows ka example do."},
{id:"js4",cat:"JavaScript",diff:"Hard",q:"How does the JavaScript event loop work?",hint:"Call stack, microtasks, macrotasks ka order.",points:["JS is single-threaded: synchronous code runs on the call stack first","Promises queue microtasks, which run before timers (macrotasks) like setTimeout","So Promise.then runs before setTimeout(...,0) even if the timer was set first"],tip:"💡 Ek order-prediction example ready rakho: console.log, setTimeout, Promise."},
{id:"js5",cat:"JavaScript",diff:"Easy",q:"== vs === — what is the difference?",hint:"Type coercion yaad karo.",points:["== compares after type conversion (loose equality): 5 == '5' is true","=== compares value and type (strict): 5 === '5' is false","Prefer === to avoid surprising coercion bugs"],tip:"💡 null == undefined true hai, par === false — ye trick aksar poochte hain."},
{id:"js6",cat:"JavaScript",diff:"Medium",q:"What are Promises and how is async/await different?",hint:"Callback hell se shuru karo.",points:["A Promise represents a future value with pending/fulfilled/rejected states",".then/.catch chain async steps; async/await is syntax sugar that reads like synchronous code","Errors: try/catch with await, .catch with chains; unhandled rejections are bugs"],tip:"💡 fetch() ka example sabse relatable hai."},
{id:"js7",cat:"JavaScript",diff:"Medium",q:"map, filter and reduce — when do you use each?",hint:"Transform, select, combine.",points:["map transforms every item and returns a new array of the same length","filter keeps only items passing a test","reduce folds an array into one value — sum, grouping, building an object"],tip:"💡 Ek hi data pe teeno ka example do, jaise prices list."},
{id:"js8",cat:"JavaScript",diff:"Hard",q:"How would you debounce a search input?",hint:"Har keystroke pe API call kyun bura hai?",points:["Wait until the user stops typing for e.g. 300ms before firing the search","Implement with a timer: clearTimeout on each keystroke, setTimeout to run the handler","Reduces API calls, avoids race conditions and flickering results"],tip:"💡 Throttle se difference bhi batao: throttle = fixed interval pe chalao."},
{id:"py1",cat:"Python",diff:"Easy",q:"List vs tuple in Python?",hint:"Mutability sabse bada fark hai.",points:["Lists are mutable (changeable), tuples are immutable","Tuples are slightly faster and can be dictionary keys / set members","Use tuples for fixed data like coordinates, lists for collections that change"],tip:"💡 'Immutable isliye hashable' — ye line impress karti hai."},
{id:"py2",cat:"Python",diff:"Medium",q:"What is a decorator in Python?",hint:"Function ko wrap karna bina badle.",points:["A decorator takes a function and returns an enhanced version of it","Syntax: @decorator above the function definition","Used for logging, timing, authentication checks, caching"],tip:"💡 Ek timing decorator ka structure bol ke dikhao."},
{id:"py3",cat:"Python",diff:"Medium",q:"Explain list comprehensions with an example.",hint:"Ek line mein loop + filter.",points:["Compact syntax: [x*x for x in range(10) if x % 2 == 0]","More readable and usually faster than an equivalent for-loop with append","Also dict/set comprehensions and generator expressions for lazy evaluation"],tip:"💡 Bahut complex comprehension readability kharab karti hai — ye caveat bolo."},
{id:"py4",cat:"Python",diff:"Easy",q:"What does if __name__ == '__main__' do?",hint:"File run vs import ka fark.",points:["Code under it runs only when the file is executed directly, not when imported","Lets a file work both as a reusable module and a runnable script","Prevents test/demo code from running on import"],tip:"💡 Har Python project mein ye dikhna chahiye."},
{id:"py5",cat:"Python",diff:"Hard",q:"How does Python handle memory / garbage collection?",hint:"Reference counting pehle, phir cycle collector.",points:["Objects are freed mainly by reference counting — when count hits zero, memory is released","A cyclic garbage collector handles reference cycles that counting cannot","You rarely manage memory manually, but watch for leaks via global caches and cycles"],tip:"💡 GIL ka naam yahan mat ghusao, woh alag topic hai."},
{id:"py6",cat:"Python",diff:"Medium",q:"Difference between *args and **kwargs?",hint:"Positional vs keyword, kitne bhi.",points:["*args collects extra positional arguments into a tuple","**kwargs collects extra keyword arguments into a dict","Useful for flexible APIs and wrapper functions/decorators"],tip:"💡 Order yaad rakho: normal, *args, **kwargs."},
{id:"sql1",cat:"SQL",diff:"Easy",q:"INNER JOIN vs LEFT JOIN?",hint:"Matching rows vs saari left rows.",points:["INNER JOIN returns only rows that match in both tables","LEFT JOIN returns all rows from the left table, with NULLs where the right side has no match","Use LEFT JOIN for 'customers with or without orders' type questions"],tip:"💡 Ek customers/orders example se samjhao."},
{id:"sql2",cat:"SQL",diff:"Medium",q:"WHERE vs HAVING?",hint:"Group se pehle ya baad?",points:["WHERE filters rows before grouping and cannot use aggregate functions","HAVING filters groups after GROUP BY and can use COUNT/SUM etc.","Example: WHERE status='paid' GROUP BY city HAVING COUNT(*) > 10"],tip:"💡 Query execution order bolna extra strong hai: FROM → WHERE → GROUP BY → HAVING → SELECT."},
{id:"sql3",cat:"SQL",diff:"Medium",q:"What is an index and when does it hurt?",hint:"Book ke index jaisa socho.",points:["An index is a data structure (usually B-tree) that speeds up lookups on a column","Trade-off: faster reads but slower writes and extra storage","Too many indexes, or indexing low-cardinality columns, can hurt more than help"],tip:"💡 Primary key pe index automatic hota hai."},
{id:"sql4",cat:"SQL",diff:"Easy",q:"Primary key vs foreign key?",hint:"Identity vs relationship.",points:["Primary key uniquely identifies each row in its own table; cannot be NULL","Foreign key references a primary key in another table, enforcing relationships","Foreign keys prevent orphan records, e.g. an order for a deleted customer"],tip:"💡 Composite primary key ka naam lena bonus hai."},
{id:"sql5",cat:"SQL",diff:"Hard",q:"Find the second highest salary in a table. How?",hint:"Subquery ya window function — dono socho.",points:["Subquery way: SELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp)","Window way: DENSE_RANK() OVER (ORDER BY salary DESC) and filter rank = 2","DENSE_RANK handles ties correctly, unlike ROW_NUMBER"],tip:"💡 Interviewer aksar ties pe follow-up poochta hai — ready raho."},
{id:"sql6",cat:"SQL",diff:"Medium",q:"What is normalization? Name the first three forms.",hint:"Data duplication khatam karna.",points:["Normalization organises tables to reduce duplication and update anomalies","1NF: atomic values, no repeating groups. 2NF: no partial dependency on part of a composite key","3NF: no transitive dependency — non-key columns depend only on the key"],tip:"💡 Denormalization kab karte hain (read speed) — ye bhi batao."},
{id:"web1",cat:"Web",diff:"Easy",q:"What happens when you type a URL and press Enter?",hint:"DNS se rendering tak ka safar.",points:["Browser resolves the domain via DNS, opens a TCP/TLS connection to the server","Sends an HTTP request; server responds with HTML, then CSS/JS/images are fetched","Browser parses HTML into DOM, CSS into CSSOM, combines into render tree, paints the page"],tip:"💡 Ye classic hai — steps order mein, confidently bolo."},
{id:"web2",cat:"Web",diff:"Medium",q:"localStorage vs sessionStorage vs cookies?",hint:"Kitni der, kitna data, server ko jaata hai?",points:["localStorage: ~5MB, persists until cleared, never sent to server","sessionStorage: same but cleared when the tab closes","Cookies: ~4KB, sent with every request, can have expiry and HttpOnly flag"],tip:"💡 Tokens localStorage mein rakhne ka XSS risk mention karo."},
{id:"web3",cat:"Web",diff:"Medium",q:"What is CORS and why does it exist?",hint:"Browser ki security, server ki permission.",points:["Browsers block a page from reading responses from a different origin by default (same-origin policy)","CORS lets the server opt in via Access-Control-Allow-Origin headers","It protects users, not servers — tools like curl are not bound by it"],tip:"💡 Preflight OPTIONS request ka naam lo."},
{id:"web4",cat:"Web",diff:"Easy",q:"Semantic HTML — why does it matter?",hint:"div soup vs header/nav/main.",points:["Tags like header, nav, main, article describe meaning, not just layout","Helps screen readers (accessibility), SEO, and other developers reading the code","Buttons should be <button>, links <a> — free keyboard behaviour milta hai"],tip:"💡 Apne portfolio ka example do."},
{id:"web5",cat:"Web",diff:"Medium",q:"How do you make a website fast on mobile?",hint:"Images, JS, caching — teen bade culprits.",points:["Compress/resize images, use modern formats, lazy-load below-the-fold media","Ship less JavaScript, defer non-critical scripts, minify and cache static assets","Measure first with Lighthouse; fix the biggest bottleneck, not everything"],tip:"💡 Core Web Vitals (LCP, CLS) ke naam lo."},
{id:"web6",cat:"Web",diff:"Hard",q:"REST API design — what makes a good endpoint?",hint:"Nouns, verbs, status codes.",points:["Use nouns for resources (/users/42/orders), HTTP verbs for actions (GET/POST/PUT/DELETE)","Return correct status codes: 201 created, 400 bad input, 404 not found, 500 server error","Version the API, paginate lists, and keep responses consistent"],tip:"💡 Idempotency: GET/PUT/DELETE repeat-safe hain, POST nahi."},
{id:"web7",cat:"Web",diff:"Medium",q:"Flexbox vs Grid — when do you use which?",hint:"Ek direction ya do?",points:["Flexbox is one-dimensional: rows or columns — navbars, button groups, centering","Grid is two-dimensional: rows and columns together — page layouts, card galleries","They combine well: Grid for the page, Flexbox inside components"],tip:"💡 'Grid layout ke liye, Flex content ke liye' — ek line mein yaad rakho."},
{id:"web8",cat:"Web",diff:"Hard",q:"How would you secure a login system?",hint:"Password storage sabse pehle.",points:["Hash passwords with bcrypt/argon2 and a salt — never store plain text","Use HTTPS everywhere, HttpOnly Secure cookies for sessions, expire tokens","Rate-limit login attempts, validate input server-side, protect against SQL injection and XSS"],tip:"💡 'Kabhi apna crypto mat banao' — ye line senior lagti hai."},
{id:"hr1",cat:"HR",diff:"Easy",q:"Tell me about yourself.",hint:"Past → present → future, 90 seconds.",points:["Start with who you are and your strongest skill, then one or two proof projects with live links","Connect your story to this role: why this company, why now","End with what you want to build/learn next — forward-looking, confident"],tip:"💡 Apne live projects ki ginti aur ek flagship ka naam zaroor bolo."},
{id:"hr2",cat:"HR",diff:"Easy",q:"Why should we hire you?",hint:"Unki problem, tumhara proof.",points:["Match 2–3 job requirements to concrete things you have already built/done","Show speed of learning with an example, not just a claim","Show ownership: you ship, test, and finish — with evidence"],tip:"💡 'Main hardworking hoon' ki jagah proof do."},
{id:"hr3",cat:"HR",diff:"Medium",q:"Tell me about a difficult bug you fixed.",hint:"STAR: Situation, Task, Action, Result.",points:["Situation: what broke and who it affected","Action: how you isolated it — logs, reproduction, bisecting changes","Result: the fix, what you learned, and how you prevented it recurring"],tip:"💡 Ek asli bug ki kahani pehle se ready rakho."},
{id:"hr4",cat:"HR",diff:"Medium",q:"What is your biggest weakness?",hint:"Asli, par sudhaar ke saath.",points:["Pick a real, non-fatal weakness relevant to growth, e.g. public speaking or estimating time","Show the system you use to improve it — practice, checklists, feedback","Never say 'perfectionist' — interviewers have heard it a thousand times"],tip:"💡 Weakness + action + progress = perfect formula."},
{id:"hr5",cat:"HR",diff:"Easy",q:"Where do you see yourself in 3 years?",hint:"Growth dikhao, bhaagna nahi.",points:["Deeper technical ownership: owning features end-to-end","Growing into mentoring juniors and making design decisions","Aligned with the company's direction, not a generic dream"],tip:"💡 Company ke product se jod ke bolo."},
{id:"hr6",cat:"HR",diff:"Medium",q:"Why do you want to join our company?",hint:"Research dikhna chahiye.",points:["Name something specific: their product, users, tech, or a recent launch","Connect it to skills you want to use and grow","Avoid only salary/location reasons, even if true"],tip:"💡 Interview se pehle company ki website 10 minute dekho."},
{id:"hr7",cat:"HR",diff:"Hard",q:"A deadline is impossible. What do you do?",hint:"Chup rehna sabse bura option hai.",points:["Communicate early with facts: what is done, what remains, realistic estimate","Offer options: cut scope, phase delivery, or add help — with trade-offs","Never silently miss; stakeholders forgive early warnings, not surprises"],tip:"💡 Ek baar sach mein aisa hua ho toh woh example do."},
{id:"hr8",cat:"HR",diff:"Medium",q:"Do you have any questions for us?",hint:"Hamesha haan. Hamesha.",points:["Ask about the team: what does success look like in 3 months?","Ask about the work: biggest technical challenge right now?","Ask about growth: how is feedback/promotion handled?"],tip:"💡 Salary pehle round mein mat poochho, role samjho pehle."}
];
const CATS=["All","JavaScript","Python","SQL","Web","HR","Custom"];
const KEY="interviewforge-v1";
let state={ratings:{},custom:[],today:{},mockBest:null};
try{const raw=localStorage.getItem(KEY);if(raw)state=Object.assign(state,JSON.parse(raw));}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function allQ(){return BANK.concat(state.custom);}
let activeCat="All",filtered=[],currentId=null;
let timerSec=120,timerInt=null,timerRunning=false;
let toastT=null;
function toast(msg){const t=$("toast");t.textContent=msg;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,2600);}
function todayKey(){return new Date().toISOString().slice(0,10);}
function statusOf(id){const r=state.ratings[id];return r?r.level:null;}
function applyFilters(keepId){
  const diff=$("diffSelect").value,q=$("searchInput").value.trim().toLowerCase(),weak=$("weakOnly").checked;
  filtered=allQ().filter(item=>{
    if(activeCat!=="All"&&item.cat!==activeCat)return false;
    if(diff!=="all"&&item.diff!==diff)return false;
    if(weak&&statusOf(item.id)!=="again")return false;
    if(q&&!(item.q+" "+item.cat).toLowerCase().includes(q))return false;
    return true;
  });
  $("showing").textContent=filtered.length?("Dikha rahe hain "+filtered.length+" question"+(filtered.length>1?"s":"")+(activeCat!=="All"?" · "+activeCat:"")):"";
  $("practiceEmpty").hidden=filtered.length>0;
  $("qcard").hidden=filtered.length===0;
  if(filtered.length){
    if(!keepId||!filtered.some(f=>f.id===currentId))currentId=filtered[0].id;
    renderQuestion();
  }
  renderBank();
}
function current(){return filtered.find(f=>f.id===currentId)||filtered[0];}
function renderQuestion(){
  const item=current();if(!item)return;currentId=item.id;
  const idx=filtered.indexOf(item);
  $("qCat").textContent=item.cat;$("qDiff").textContent=item.diff;
  const st=statusOf(item.id);
  $("qStatus").textContent=st==="strong"?"💪 Strong":st==="good"?"👍 Theek tha":st==="again"?"↻ Weak — phir se":"✨ New";
  $("qPos").textContent=(idx+1)+" / "+filtered.length;
  $("qText").textContent=item.q;
  $("qHint").textContent="🧭 Hint: "+item.hint;
  $("answerBox").hidden=true;$("revealBtn").textContent="👀 Model points dekho";
  $("answerPoints").innerHTML=item.points.map(p=>"<li>"+esc(p)+"</li>").join("");
  $("answerTip").textContent=item.tip||"";
  resetTimer();
  const card=$("qcard");card.style.animation="none";void card.offsetWidth;card.style.animation="pop .45s var(--spring)";
}
function fmt(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");}
function paintTimer(){$("timerText").textContent=fmt(Math.max(0,timerSec));document.querySelector(".timer").classList.toggle("low",timerSec<=15&&timerRunning);}
function resetTimer(){clearInterval(timerInt);timerInt=null;timerRunning=false;timerSec=120;$("timerBtn").textContent="▶ Timer shuru";paintTimer();}
function toggleTimer(){
  if(timerRunning){clearInterval(timerInt);timerInt=null;timerRunning=false;$("timerBtn").textContent="▶ Aage badho";paintTimer();return;}
  if(timerSec<=0)timerSec=120;
  timerRunning=true;$("timerBtn").textContent="⏸ Ruko";paintTimer();
  timerInt=setInterval(()=>{timerSec--;paintTimer();
    if(timerSec<=0){clearInterval(timerInt);timerInt=null;timerRunning=false;$("timerBtn").textContent="↻ Timer phir se";toast("⏰ Time khatm! Ab model points se compare karo.");}
  },1000);
}
function rate(id,level){
  const prev=state.ratings[id];
  state.ratings[id]={level:level,count:(prev?prev.count:0)+1,at:Date.now()};
  const k=todayKey();state.today[k]=(state.today[k]||0)+1;
  save();renderStats();
}
function renderStats(){
  const qs=allQ(),total=qs.length;
  let mastered=0,practiced=0;const byCat={};
  qs.forEach(item=>{
    byCat[item.cat]=byCat[item.cat]||{total:0,strong:0,again:0};
    byCat[item.cat].total++;
    const st=statusOf(item.id);
    if(st)practiced++;
    if(st==="strong"){mastered++;byCat[item.cat].strong++;}
    if(st==="again")byCat[item.cat].again++;
  });
  const pct=total?Math.round(mastered/total*100):0;
  $("statTotal").textContent=total;$("statMastered").textContent=mastered;
  $("statPracticed").textContent=practiced;$("statToday").textContent=state.today[todayKey()]||0;
  $("ringPct").textContent=pct+"%";
  $("ringFg").style.strokeDashoffset=String(326.7-(326.7*pct/100));
  $("masteryFill").style.width=pct+"%";
  $("masteryBar").setAttribute("aria-valuenow",String(pct));
  let weakCat=null,weakN=0;
  Object.keys(byCat).forEach(c=>{if(byCat[c].again>weakN){weakN=byCat[c].again;weakCat=c;}});
  $("weakNote").textContent=weakCat?("🎯 Sabse weak topic: "+weakCat+" ("+weakN+" question phir se karne hain). Wahi pehle sudhaaro!"):(practiced?"🔥 Koi weak topic nahi — aise hi lage raho!":"Rate a few answers and your weakest topic will show up here.");
  $("catBars").innerHTML=Object.keys(byCat).map(c=>{
    const p=byCat[c].total?Math.round(byCat[c].strong/byCat[c].total*100):0;
    return '<div class="cat-bar"><b><span>'+esc(c)+'</span><span>'+byCat[c].strong+"/"+byCat[c].total+'</span></b><div class="track"><i style="width:'+p+'%"></i></div></div>';
  }).join("");
  const mb=$("mockBest");if(mb)mb.textContent=state.mockBest!=null?("🏆 Best mock score: "+state.mockBest+" / 10"):"Abhi tak koi mock nahi — pehla aaj hi kar lo!";
}
function renderBank(){
  $("bankGrid").innerHTML=allQ().map(item=>{
    const st=statusOf(item.id);
    const label=st==="strong"?"Strong":st==="good"?"Theek tha":st==="again"?"Weak":"New";
    return '<button class="bank-card" type="button" data-load="'+esc(item.id)+'"><span class="q">'+esc(item.q)+'</span><span class="meta"><span class="dot '+(st||"")+'"></span>'+esc(item.cat)+" · "+esc(item.diff)+" · "+label+"</span></button>";
  }).join("");
  document.querySelectorAll("[data-load]").forEach(btn=>btn.addEventListener("click",()=>{
    activeCat="All";paintChips();$("diffSelect").value="all";$("searchInput").value="";$("weakOnly").checked=false;
    currentId=btn.getAttribute("data-load");applyFilters(true);
    document.getElementById("practice").scrollIntoView({behavior:"smooth"});
    toast("📌 Question practice card mein load ho gaya.");
  }));
}
function paintChips(){
  $("catChips").innerHTML=CATS.map(c=>'<button class="chip" type="button" data-cat="'+c+'" aria-pressed="'+(c===activeCat)+'">'+(c==="All"?"🌐 All":c)+"</button>").join("");
  document.querySelectorAll("#catChips .chip").forEach(ch=>ch.addEventListener("click",()=>{activeCat=ch.getAttribute("data-cat");paintChips();applyFilters(false);}));
}
/* Practice events */
$("timerBtn").addEventListener("click",toggleTimer);
$("revealBtn").addEventListener("click",()=>{
  const box=$("answerBox");box.hidden=!box.hidden;
  $("revealBtn").textContent=box.hidden?"👀 Model points dekho":"🙈 Points chhupao";
});
$("shuffleBtn").addEventListener("click",()=>{
  if(filtered.length<2)return;
  let next=currentId;while(next===currentId)next=filtered[Math.floor(Math.random()*filtered.length)].id;
  currentId=next;renderQuestion();toast("🔀 Naya random question!");
});
function step(d){const i=filtered.indexOf(current());const n=(i+d+filtered.length)%filtered.length;currentId=filtered[n].id;renderQuestion();}
$("nextBtn").addEventListener("click",()=>step(1));
$("prevBtn").addEventListener("click",()=>step(-1));
document.querySelectorAll("#qcard .rate").forEach(btn=>btn.addEventListener("click",()=>{
  const item=current();if(!item)return;
  const level=btn.getAttribute("data-rate");
  rate(item.id,level);
  toast(level==="strong"?"💪 Strong! Ye wala pakka ho gaya.":level==="good"?"👍 Theek tha — ek baar aur practice kar lena.":"↻ Koi baat nahi, weak list mein daal diya. Phir milega!");
  if(filtered.length>1)step(1);else renderQuestion();
  renderBank();
}));
["diffSelect","weakOnly"].forEach(id=>$(id).addEventListener("change",()=>applyFilters(false)));
$("searchInput").addEventListener("input",()=>applyFilters(false));
$("clearFilters").addEventListener("click",()=>{activeCat="All";paintChips();$("diffSelect").value="all";$("searchInput").value="";$("weakOnly").checked=false;applyFilters(false);});
$("dailyBtn").addEventListener("click",()=>{
  const qs=allQ();const day=Math.floor(Date.now()/86400000);
  const item=qs[day%qs.length];
  activeCat="All";paintChips();$("diffSelect").value="all";$("searchInput").value="";$("weakOnly").checked=false;
  currentId=item.id;applyFilters(true);
  document.getElementById("practice").scrollIntoView({behavior:"smooth"});
  toast("⭐ Aaj ka question: "+item.cat+" · "+item.diff);
});
/* Mock */
let mock=null,mockInt=null;
function mockTick(){
  if(!mock)return;mock.sec++;
  $("mockClock").textContent=fmt(mock.sec);
}
$("mockStart").addEventListener("click",startMock);
function startMock(){
  const pool=allQ().slice();
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=pool[i];pool[i]=pool[j];pool[j]=t;}
  mock={list:pool.slice(0,10),idx:0,score:0,sec:0,weak:[]};
  clearInterval(mockInt);mockInt=setInterval(mockTick,1000);$("mockClock").textContent="00:00";
  renderMock();
}
function renderMock(){
  const body=$("mockBody");
  $("mockBar").setAttribute("aria-valuenow",String(mock.idx));
  $("mockFill").style.width=(mock.idx*10)+"%";
  if(mock.idx>=mock.list.length){
    clearInterval(mockInt);
    const score=Math.round(mock.score);
    if(state.mockBest==null||score>state.mockBest){state.mockBest=score;save();}
    renderStats();
    body.innerHTML='<p class="mock-result">🎉 Mock khatm! Score: <b>'+score+" / 10</b> · Time: <b>"+fmt(mock.sec)+"</b></p>"+
      (mock.weak.length?'<p class="mock-note">🎯 Weak topics: '+esc(mock.weak.join(", "))+" — practice mein 'Sirf weak wale' on karke sudhaaro.</p>":'<p class="mock-note">🔥 Ek bhi weak nahi — interview ke liye taiyaar ho!</p>')+
      '<button class="btn btn-amber" id="mockAgain" type="button">🎤 Ek aur mock</button>';
    $("mockAgain").addEventListener("click",startMock);
    return;
  }
  const item=mock.list[mock.idx];
  body.innerHTML='<p class="mock-note">Question '+(mock.idx+1)+" / 10 · "+esc(item.cat)+" · "+esc(item.diff)+'</p>'+
    '<p class="mock-q">'+esc(item.q)+'</p>'+
    '<div class="mock-points" id="mockPoints" hidden><ul>'+item.points.map(p=>"<li>"+esc(p)+"</li>").join("")+"</ul></div>"+
    '<div class="qactions"><button class="btn btn-ghost" id="mockReveal" type="button">👀 Model points</button></div>'+
    '<div class="rate-row"><span>Kaisa gaya?</span>'+
    '<button class="rate mock-rate" data-mrate="again" type="button">↻ Phir se<small>weak</small></button>'+
    '<button class="rate mock-rate" data-mrate="good" type="button">👍 Theek tha<small>half point</small></button>'+
    '<button class="rate mock-rate" data-mrate="strong" type="button">💪 Strong — agla<small>full point</small></button></div>';
  $("mockReveal").addEventListener("click",()=>{const b=$("mockPoints");b.hidden=!b.hidden;});
  /* rating clicks handled by one delegated listener on #mockBody below */
}
$("mockBody").addEventListener("click",e=>{
  const btn=e.target.closest?e.target.closest("[data-mrate]"):null;
  if(!btn||!mock||mock.idx>=mock.list.length)return;
  const item=mock.list[mock.idx];
  const level=btn.getAttribute("data-mrate");
  rate(item.id,level);
  mock.score+=level==="strong"?1:level==="good"?0.5:0;
  if(level==="again"&&mock.weak.indexOf(item.cat)<0)mock.weak.push(item.cat);
  mock.idx++;renderMock();renderBank();
});
/* Add own */
$("addForm").addEventListener("submit",e=>{
  e.preventDefault();
  const q=$("addQ").value.trim();if(!q)return;
  if(allQ().some(item=>item.q.toLowerCase()===q.toLowerCase())){$("addMsg").textContent="⚠️ Ye question pehle se bank mein hai.";return;}
  const pts=$("addPoints").value.split(",").map(s=>s.trim()).filter(Boolean);
  const item={id:"custom-"+Date.now(),cat:$("addCat").value,diff:$("addDiff").value,q:q,hint:"Tumhara apna question — zor se bolo, phir points check karo.",points:pts.length?pts:["Apna answer zor se bolo","Ek real example do","2 minute ke andar khatm karo"],tip:"💡 Interview mein poochha gaya question sona hota hai — isey strong karo!"};
  state.custom.push(item);save();
  $("addQ").value="";$("addPoints").value="";
  $("addMsg").textContent="✅ Add ho gaya! Ab bank mein "+allQ().length+" questions hain.";
  activeCat="All";paintChips();currentId=item.id;applyFilters(true);renderStats();
  toast("➕ Tumhara question bank mein add ho gaya.");
});
$("copySummary").addEventListener("click",async()=>{
  const qs=allQ();let strong=0,good=0,again=0;
  qs.forEach(i=>{const s=statusOf(i.id);if(s==="strong")strong++;else if(s==="good")good++;else if(s==="again")again++;});
  const text="InterviewForge progress: "+strong+" strong, "+good+" theek, "+again+" weak, "+(qs.length-strong-good-again)+" new (total "+qs.length+"). Best mock: "+(state.mockBest==null?"—":state.mockBest+"/10")+". Practice karo, confidently bolo!";
  try{await navigator.clipboard.writeText(text);toast("📋 Summary copy ho gayi!");}
  catch(e){toast(text);}
});
let resetArmed=false,resetT=null;
$("resetBtn").addEventListener("click",()=>{
  if(!resetArmed){resetArmed=true;$("resetHint").textContent="Pakka? Phir se click karo — ratings aur mock best saaf ho jayega (tumhare custom questions rahenge).";
    clearTimeout(resetT);resetT=setTimeout(()=>{resetArmed=false;$("resetHint").textContent="";},4000);return;}
  state.ratings={};state.today={};state.mockBest=null;save();resetArmed=false;$("resetHint").textContent="";
  applyFilters(true);renderStats();toast("🧹 Progress reset ho gaya. Fresh shuruaat!");
});
/* Count-up hero stats */
function countUps(){
  document.querySelectorAll("[data-count]").forEach(el=>{
    const target=parseInt(el.textContent,10)||0;if(!target)return;
    const t0=performance.now();
    function frame(t){const p=Math.min(1,(t-t0)/900);el.textContent=String(Math.round(target*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(frame);}
    requestAnimationFrame(frame);
  });
}
paintChips();applyFilters(false);renderStats();countUps();
