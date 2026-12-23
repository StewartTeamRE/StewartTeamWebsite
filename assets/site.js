/* Stewart Team website: shared script for every page.
   Each block only runs when its element is on the current page. */
{
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$'+Math.round(n).toLocaleString('en-US');

/* ---------- leads: every form posts here (Google Apps Script web app -> "Website Leads" sheet + email) ----------
   Paste the web app URL from scripts/leads-apps-script.gs below. While it is empty, forms run in preview mode. */
const LEADS_URL='https://script.google.com/a/macros/kevinstewartteam.com/s/AKfycbwwgWpQ3GNDgcXxqBVGpRBx9k3TsdB6AHJm2M2eKg2_uaFPN_d7GG-7g89opakGUk9W/exec';
const CONSENT_HTML='<div class="full"><label class="chk"><input type="checkbox" name="consent" value="yes"><span>I agree to receive calls and texts from Stewart Team Real Estate Partners about my request. Message and data rates may apply. Reply STOP to opt out.</span></label></div><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">';
const val=(f,sel)=>{const el=f.querySelector(sel);return el?el.value.trim():''};
function sendLead(f,lead,done){
  const data=Object.assign({page:location.href,website:val(f,'.hp'),consent:!!(f.querySelector('[name=consent]')||{}).checked},lead);
  const btn=f.querySelector('button[type=submit]');
  if(!LEADS_URL){done(true,true);return}
  if(btn){btn.disabled=true;btn.dataset.t=btn.textContent;btn.textContent='Sending…'}
  fetch(LEADS_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data)})
   .then(()=>done(true,false)).catch(()=>done(false,false))
   .finally(()=>{if(btn){btn.disabled=false;btn.textContent=btn.dataset.t}});
}

/* ---------- mobile menu ---------- */
const mb=$('.menuBtn');
if(mb)mb.addEventListener('click',()=>{const h=$('header'),o=h.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'});

/* ---------- drawn placeholder "photos" (replaced by real photos over time) ---------- */
const rnd=seed=>{let s=seed%2147483647||7;return()=>(s=s*16807%2147483647)/2147483647};
const skies=[['#4f3b56','#c99ac9','#f6d3b8'],['#6e8fb8','#bcd3ea','#f3e8df'],['#3c2c4a','#8e6aa3','#f0b48e'],['#7fa6c9','#d7e6f2','#fbf3ea']];
const sidings=['#efe9e2','#d9d2c9','#8a8f98','#5b4e62','#e7dccb','#b9a99a','#f4f1ec','#6d7b74'];
const roofs=['#3a3340','#4a4048','#2f3337','#5a4a42'];
function scene(seed,o={}){
  const r=rnd(seed*97+13),id='g'+seed+(o.k||''),sk=skies[o.sky??Math.floor(r()*4)],dusk=sk[0]==='#4f3b56'||sk[0]==='#3c2c4a';
  const W=800,H=600,gy=470;
  const side=sidings[Math.floor(r()*sidings.length)],roof=roofs[Math.floor(r()*roofs.length)];
  const kind=o.kind||['colonial','ranch','modern'][Math.floor(r()*3)];
  const win=dusk?'#f3c56b':'#9fb3c4',wx=dusk?'url(#w'+id+')':'#a9bccb';
  let t=[];
  for(let i=0;i<7;i++){const x=i*130-40+r()*40,h=150+r()*110;t.push(`<ellipse cx="${x}" cy="${gy-h/2+20}" rx="${70+r()*30}" ry="${h/2}" fill="${dusk?'#2d2234':'#5f7a5c'}" opacity="${.55+r()*.25}"/>`)}
  let house='';
  if(kind==='colonial'){
    house=`<rect x="230" y="250" width="340" height="220" fill="${side}"/><rect x="230" y="250" width="340" height="12" fill="#000" opacity=".12"/>
    <polygon points="210,256 400,150 590,256" fill="${roof}"/><polygon points="400,150 590,256 560,256" fill="#000" opacity=".2"/>
    <rect x="510" y="140" width="28" height="70" fill="#7a5a52"/>
    ${[260,330,450,520].map(x=>`<rect x="${x}" y="285" width="34" height="50" fill="${wx}"/><rect x="${x-6}" y="285" width="6" height="50" fill="${roof}"/><rect x="${x+34}" y="285" width="6" height="50" fill="${roof}"/>`).join('')}
    ${[260,330,450,520].map(x=>`<rect x="${x}" y="380" width="34" height="50" fill="${wx}"/>`).join('')}
    <rect x="380" y="378" width="40" height="92" fill="${roof}"/><rect x="384" y="382" width="14" height="30" fill="${win}" opacity=".7"/>
    <polygon points="360,372 400,345 440,372" fill="${roof}"/>`;
  }else if(kind==='ranch'){
    house=`<rect x="150" y="330" width="500" height="140" fill="${side}"/><polygon points="120,336 260,250 540,250 680,336" fill="${roof}"/><polygon points="540,250 680,336 640,336" fill="#000" opacity=".2"/>
    <rect x="470" y="370" width="150" height="100" fill="${dusk?'#3a3040':'#cfd4d8'}"/>${[0,1,2,3].map(i=>`<rect x="470" y="${380+i*22}" width="150" height="2" fill="#000" opacity=".15"/>`).join('')}
    ${[190,260,350].map(x=>`<rect x="${x}" y="365" width="46" height="46" fill="${wx}"/>`).join('')}
    <rect x="410" y="372" width="38" height="98" fill="${roof}"/>`;
  }else if(kind==='modern'){
    house=`<rect x="200" y="300" width="250" height="170" fill="${side}"/><rect x="430" y="220" width="200" height="250" fill="${sidings[(sidings.indexOf(side)+3)%8]}"/>
    <rect x="190" y="288" width="270" height="14" fill="${roof}"/><rect x="420" y="208" width="220" height="14" fill="${roof}"/>
    <rect x="460" y="250" width="140" height="80" fill="${wx}"/><rect x="460" y="360" width="140" height="80" fill="${wx}"/><rect x="530" y="250" width="3" height="190" fill="${roof}"/>
    <rect x="230" y="330" width="110" height="70" fill="${wx}"/><rect x="370" y="360" width="40" height="110" fill="${roof}"/>`;
  }
  const front=Array.from({length:4},(_,i)=>{const x=[90,700,40,760][i],h=120+r()*80;return `<rect x="${x-5}" y="${gy-30}" width="10" height="40" fill="#3b2c2a"/><ellipse cx="${x}" cy="${gy-30-h/2}" rx="${45+r()*15}" ry="${h/2}" fill="${dusk?'#241b2b':'#4f6b4c'}"/>`}).join('');
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" class="ph" aria-hidden="true">
  <defs><linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sk[0]}"/><stop offset=".6" stop-color="${sk[1]}"/><stop offset="1" stop-color="${sk[2]}"/></linearGradient>
  <linearGradient id="w${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3a3"/><stop offset="1" stop-color="#e9a94f"/></linearGradient>
  <linearGradient id="l${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dusk?'#3b4a35':'#7d9a62'}"/><stop offset="1" stop-color="${dusk?'#232b20':'#5d7a47'}"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#s${id})"/>${dusk?`<circle cx="${560+r()*160}" cy="${90+r()*60}" r="3" fill="#fff" opacity=".8"/><circle cx="${120+r()*200}" cy="${70+r()*50}" r="2" fill="#fff" opacity=".7"/>`:''}
  ${t.join('')}<rect y="${gy}" width="${W}" height="${H-gy}" fill="url(#l${id})"/>
  <ellipse cx="400" cy="${gy+6}" rx="300" ry="14" fill="#000" opacity=".18"/>${house}
  <polygon points="380,${gy} 420,${gy} 470,${H} 330,${H}" fill="${dusk?'#5b5160':'#cfc8bd'}"/>${front}</svg>`;
}
/* any element with data-scene="seed,kind,sky" gets a drawn picture */
$$('[data-scene]').forEach((el,i)=>{const [seed,kind,sky]=el.dataset.scene.split(',');el.innerHTML=scene(+seed,{kind:kind||undefined,sky:sky===undefined||sky===''?undefined:+sky,k:'d'+i})});
if($('#heroArt'))$('#heroArt').outerHTML=scene(4,{kind:'colonial',sky:2,k:'h'}).replace('class="ph"','id="heroArt"');

/* ---------- shared data (sample until the Realcomp IDX feed is connected) ---------- */
const towns=['Rochester','Rochester Hills','Oakland Twp','Shelby Township','Washington Twp','Lake Orion','Plymouth','Livonia','Northville','Canton'];
const townSlug={'Rochester':'rochester','Rochester Hills':'rochester-hills','Oakland Twp':'oakland-twp','Shelby Township':'shelby-township','Washington Twp':'washington-twp','Lake Orion':'lake-orion','Plymouth':'plymouth','Livonia':'livonia','Northville':'northville','Canton':'canton'};
const moreTowns=['Armada','Auburn Hills','Berkley','Birmingham','Bloomfield Hills','Clarkston','Troy','Utica','Sterling Heights','Macomb'];
const L=[
 {id:1,st:'Walnut Blvd',city:'Rochester',p:529900,bd:4,ba:2.5,sf:2410,t:'House',ours:1,k:'colonial'},
 {id:2,st:'Parkdale Ave',city:'Rochester',p:389000,bd:3,ba:2,sf:1680,t:'House',ours:0,k:'ranch'},
 {id:3,st:'Stoney Creek Ct',city:'Oakland Twp',p:874500,bd:5,ba:4.5,sf:4120,t:'House',ours:1,k:'modern'},
 {id:4,st:'Crooks Rd',city:'Rochester Hills',p:279900,bd:2,ba:2,sf:1290,t:'Condo',ours:0,k:'modern'},
 {id:5,st:'Brewster Rd',city:'Rochester Hills',p:615000,bd:4,ba:3.5,sf:3050,t:'House',ours:1,k:'colonial'},
 {id:6,st:'Romeo Plank Rd',city:'Washington Twp',p:459900,bd:4,ba:2.5,sf:2560,t:'House',ours:0,k:'ranch'},
 {id:7,st:'Indianwood Rd',city:'Lake Orion',p:199000,bd:0,ba:0,sf:0,ac:2.4,t:'Land',ours:0,k:'land'},
 {id:8,st:'Hamlin Rd',city:'Shelby Township',p:349900,bd:3,ba:2,sf:1840,t:'House',ours:0,k:'ranch'},
 {id:9,st:'Main St',city:'Rochester',p:449000,bd:2,ba:2.5,sf:1720,t:'Condo',ours:1,k:'modern'},
 {id:10,st:'Orion Rd',city:'Oakland Twp',p:725000,bd:4,ba:3.5,sf:3480,t:'House',ours:0,k:'colonial'},
 {id:11,st:'Gunn Rd',city:'Oakland Twp',p:325000,bd:0,ba:0,sf:0,ac:5.1,t:'Land',ours:1,k:'land'},
 {id:12,st:'Northville Rd',city:'Northville',p:569000,bd:4,ba:3,sf:2780,t:'House',ours:0,k:'colonial'},
 {id:13,st:'Livernois Rd',city:'Troy',p:499900,bd:4,ba:2.5,sf:2350,t:'House',ours:0,k:'colonial'},
 {id:14,st:'Adams Rd',city:'Bloomfield Hills',p:1249000,bd:5,ba:5.5,sf:5200,t:'House',ours:0,k:'modern'},
 {id:15,st:'Sashabaw Rd',city:'Clarkston',p:415000,bd:3,ba:2,sf:1950,t:'House',ours:0,k:'ranch'},
 {id:16,st:'Van Dyke Ave',city:'Sterling Heights',p:299900,bd:3,ba:1.5,sf:1420,t:'House',ours:0,k:'ranch'},
 {id:17,st:'Maple Rd',city:'Birmingham',p:689000,bd:3,ba:3,sf:2100,t:'Condo',ours:0,k:'modern'},
 {id:18,st:'Ann Arbor Trl',city:'Plymouth',p:539000,bd:4,ba:2.5,sf:2480,t:'House',ours:0,k:'colonial'},
 {id:19,st:'Lapeer Rd',city:'Lake Orion',p:365000,bd:3,ba:2,sf:1760,t:'House',ours:0,k:'ranch'},
 {id:20,st:'Haggerty Rd',city:'Canton',p:259900,bd:2,ba:2,sf:1240,t:'Condo',ours:0,k:'modern'},
 {id:21,st:'26 Mile Rd',city:'Macomb',p:579900,bd:4,ba:3.5,sf:3100,t:'House',ours:0,k:'colonial'},
 {id:22,st:'Auburn Rd',city:'Rochester Hills',p:339000,bd:3,ba:2,sf:1580,t:'House',ours:0,k:'ranch'}
];
/* listing brokerage, shown on every listing as the MLS requires. Samples until the Realcomp feed is live. */
L.forEach(x=>x.office=x.ours?'Stewart Team Real Estate Partners':'another brokerage (sample)');
/* sample open houses: listing id, days from today, time.
   Dates are set relative to today so the preview always has open houses this weekend.
   On the live site this list comes from the Realcomp feed: every open house from every brokerage. */
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today0=(()=>{const d=new Date();d.setHours(12,0,0,0);return d})();
const dayPlus=n=>{const d=new Date(today0);d.setDate(d.getDate()+n);return d};
const toSat=(6-today0.getDay()+7)%7; /* days until Saturday (0 when today is Saturday) */
const wkSat=today0.getDay()===0?-1:toSat, wkSun=wkSat+1;
function startMin(t){const m=t.match(/(\d+):(\d+)\s*(AM|PM)?/);const ap=m[3]||(t.match(/AM|PM/)||['PM'])[0];return (+m[1]%12+(ap==='PM'?12:0))*60+ +m[2]}
const OH=[
 [1,wkSat,'1:00 – 3:00 PM'],[13,wkSat,'11:00 AM – 1:00 PM'],[15,wkSat,'12:00 – 2:00 PM'],[17,wkSat,'2:00 – 4:00 PM'],
 [21,wkSat,'1:00 – 3:00 PM'],[5,wkSun,'12:00 – 2:00 PM'],[14,wkSun,'1:00 – 4:00 PM'],[19,wkSun,'11:00 AM – 1:00 PM'],[22,wkSun,'2:00 – 4:00 PM'],
 [2,wkSun,'1:00 – 3:00 PM'],[16,wkSat+7,'1:00 – 3:00 PM'],[18,wkSat+7,'12:00 – 2:00 PM'],[9,wkSat+7,'11:00 AM – 1:00 PM'],[20,wkSun+7,'1:00 – 3:00 PM'],[10,wkSun+7,'12:00 – 2:00 PM'],[3,wkSun+7,'1:00 – 3:00 PM']
].filter(([,n])=>n>=0).map(([id,n,t])=>({id,d:ymd(dayPlus(n)),t,n})).sort((a,b)=>a.d.localeCompare(b.d)||startMin(a.t)-startMin(b.t));
const opt=(a,blank)=>`<option value="">${blank}</option>`+a.map(([v,l])=>`<option value="${v}">${esc(l)}</option>`).join('');
const prices=[[300000,'$300k'],[400000,'$400k'],[500000,'$500k'],[700000,'$700k'],[1000000,'$1M']];
const beds=[[1,'1+'],[2,'2+'],[3,'3+'],[4,'4+'],[5,'5+']];
const cities=[...new Set([...towns,...L.map(x=>x.city)])].map(c=>[c,c]);
const fill=(sel,html)=>$$(sel).forEach(e=>e.innerHTML=html);
fill('#hsArea,#fArea',opt(cities,'Any city'));
fill('#hsMax,#fMax',opt(prices,'No max'));
fill('#hsBeds,#fBeds',opt(beds,'Any'));
function landArt(seed){return scene(seed,{k:'x',kind:'none'})}
const art=(x,k='c')=>x.k==='land'?landArt(x.id*7):scene(x.id*7,{kind:x.k,k:k+x.id});
const card=x=>`<button class="lc" type="button" data-id="${x.id}">
   <div class="pw">${art(x)}${x.ours?'<span class="tag">Stewart Team listing</span>':''}</div>
   <div class="b"><div class="pr">${money(x.p)}</div><div>${esc(x.st)}, ${esc(x.city)}</div>
   <div class="meta">${x.t==='Land'?x.ac+' acres · vacant land':`${x.bd} bd · ${x.ba} ba · ${x.sf.toLocaleString()} sq ft`}</div></div></button>`;

/* ---------- toast + modal ---------- */
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),5200)}
const ov=$('#ov');
function openModal(html,focusSel){$('#md').innerHTML=html;ov.classList.add('open');const c=$('#cl');c.addEventListener('click',closeModal);(focusSel?$(focusSel):c).focus()}
function closeModal(){ov.classList.remove('open')}
ov.addEventListener('click',e=>{if(e.target===ov)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
function openL(id){
  const x=L.find(z=>z.id===id);if(!x)return;
  openModal(`<div class="pw">${art(x,'m')}</div><div class="b"><button class="x" type="button" aria-label="Close" id="cl">×</button>
  <div class="pr" style="font-size:32px">${money(x.p)}</div><h3 id="mdTitle">${esc(x.st)}, ${esc(x.city)}, MI</h3>
  ${x.t==='Land'?`<p class="mut">${x.ac} acres of vacant land. Talk to us about building with HAUS Custom Homes.</p>`:`<div class="facts"><div><b>${x.bd}</b>beds</div><div><b>${x.ba}</b>baths</div><div><b>${x.sf.toLocaleString()}</b>sq ft</div></div>`}
  <form class="form" id="leadForm" style="margin-top:4px">
   <div class="full"><label for="lName">Name</label><input id="lName" required autocomplete="name"></div>
   <div><label for="lEmail">Email</label><input id="lEmail" type="email" required autocomplete="email"></div>
   <div><label for="lPhone">Phone</label><input id="lPhone" type="tel" autocomplete="tel"></div>
   ${CONSENT_HTML}
   <div class="full"><button class="btn fill" type="submit" style="width:100%">Request a private showing</button></div>
  </form><p class="note">Sample listing for this preview.</p></div>`);
  $('#leadForm').addEventListener('submit',e=>{e.preventDefault();const f=e.target;
    sendLead(f,{form:'Private showing request',name:val(f,'#lName'),email:val(f,'#lEmail'),phone:val(f,'#lPhone'),property:`${x.st}, ${x.city} (${money(x.p)})`,details:'Asked for a private showing'},(ok,preview)=>{
      if(ok){closeModal();toast(preview?'Preview mode: this request is not sent yet.':'Thank you! An agent will reach out shortly to set up your showing.')}else toast('Sorry, something went wrong. Please call us at (248) 759-5474.')})});
}
document.addEventListener('click',e=>{const c=e.target.closest('.lc');if(c)openL(+c.dataset.id)});

/* ---------- home: featured homes ---------- */
if($('#featured'))$('#featured').innerHTML=L.filter(x=>x.t!=='Land').slice(0,6).map(card).join('');

/* ---------- buy page: search ---------- */
if($('#grid')){
  let set='all';
  const q=new URLSearchParams(location.search);
  [['area','#fArea'],['max','#fMax'],['beds','#fBeds']].forEach(([k,s])=>{if(q.get(k))$(s).value=q.get(k)});
  if($('#grid').dataset.area){const a=$('#grid').dataset.area;if(![...$('#fArea').options].some(o=>o.value===a))$('#fArea').insertAdjacentHTML('beforeend',`<option value="${esc(a)}">${esc(a)}</option>`);$('#fArea').value=a}
  const render=()=>{
    const a=$('#fArea').value,ty=$('#fType').value,mx=+$('#fMax').value||Infinity,b=+$('#fBeds').value||0;
    const rows=L.filter(x=>(set==='all'||x.ours)&&(!a||x.city===a)&&(!ty||x.t===ty)&&x.p<=mx&&(x.t==='Land'||x.bd>=b));
    $('#grid').innerHTML=rows.length?rows.map(card).join('')
     :`<div class="empty"><p>No homes match those filters yet.</p><p class="note" style="margin-top:6px">Set up a listing alert and we'll email you new matches the day they list.</p><a class="btn" href="listing-alerts.html" style="margin-top:14px">Create a listing alert</a></div>`;
    $('#count').textContent=rows.length+(rows.length===1?' home':' homes');
  };
  render();
  $$('.tabs button').forEach(bt=>bt.addEventListener('click',()=>{set=bt.dataset.set;$$('.tabs button').forEach(z=>z.setAttribute('aria-pressed',z===bt));render()}));
  ['#fArea','#fType','#fMax','#fBeds'].forEach(s=>$(s).addEventListener('change',render));
}

/* ---------- open houses ---------- */
const ohDate=d=>new Date(d+'T12:00:00');
const ohCard=o=>{const x=L.find(z=>z.id===o.id),dt=ohDate(o.d);
  return `<article class="oh"><div class="ohdate"><span>${dt.toLocaleDateString('en-US',{weekday:'short'})}</span><b>${dt.getDate()}</b><span>${dt.toLocaleDateString('en-US',{month:'short'})}</span></div>
  <button class="lc ohpic" type="button" data-id="${x.id}" aria-label="View ${esc(x.st)}"><div class="pw">${art(x,'o')}</div></button>
  <div class="ohb"><p class="ohtime">${esc(o.t)}</p><div class="pr">${money(x.p)}</div><p>${esc(x.st)}, ${esc(x.city)}</p>
  <p class="meta mut">${x.bd} bd · ${x.ba} ba · ${x.sf.toLocaleString()} sq ft</p>
  <p class="courtesy">${x.ours?'Listed by Stewart Team':'Listing courtesy of '+esc(x.office)}</p>
  <button class="btn fill rsvp" type="button" data-oh="${OH.indexOf(o)}">RSVP</button></div></article>`};
if($('#ohTeaser'))$('#ohTeaser').innerHTML=OH.slice(0,3).map(ohCard).join('');
if($('#ohList')){
  /* open houses page: every open house in the MLS, filtered by when, where, price, size and type */
  fill('#oArea',opt([...new Set(OH.map(o=>L.find(z=>z.id===o.id).city))].sort().map(c=>[c,c]),'Any city'));
  fill('#oMin',opt([[200000,'$200k'],[300000,'$300k'],[400000,'$400k'],[500000,'$500k'],[700000,'$700k']],'No min'));
  fill('#oMax',opt(prices,'No max'));
  fill('#oBeds',opt(beds,'Any'));
  fill('#oBaths',opt([[1,'1+'],[2,'2+'],[3,'3+'],[4,'4+']],'Any'));
  let when='weekend';
  const q=new URLSearchParams(location.search);
  [['area','#oArea'],['min','#oMin'],['max','#oMax'],['beds','#oBeds'],['baths','#oBaths'],['type','#oType']].forEach(([k,s])=>{if(q.get(k))$(s).value=q.get(k)});
  if(q.get('ours'))$('#oOurs').checked=true;
  if(['weekend','week','all'].includes(q.get('when')))when=q.get('when');
  const dayHead=d=>{const dt=ohDate(d),n=Math.round((dt-today0)/864e5);
    const lbl=dt.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
    return n===0?'Today, '+lbl.split(', ')[1]:n===1?'Tomorrow, '+lbl.split(', ')[1]:lbl};
  const render=()=>{
    const a=$('#oArea').value,mn=+$('#oMin').value||0,mx=+$('#oMax').value||Infinity,b=+$('#oBeds').value||0,ba=+$('#oBaths').value||0,ty=$('#oType').value,ours=$('#oOurs').checked;
    const rows=OH.filter(o=>{const x=L.find(z=>z.id===o.id);
      return (when==='all'||(when==='week'?o.n<=7:o.n<=wkSun))&&(!a||x.city===a)&&x.p>=mn&&x.p<=mx&&x.bd>=b&&x.ba>=ba&&(!ty||x.t===ty)&&(!ours||x.ours)});
    const days=[...new Set(rows.map(o=>o.d))];
    $('#ohList').innerHTML=rows.length?days.map(d=>`<h2 class="ohday">${esc(dayHead(d))}</h2><div class="ohgrid">${rows.filter(o=>o.d===d).map(ohCard).join('')}</div>`).join('')
      :`<div class="empty"><p>No open houses match those filters${when==='weekend'?' this weekend':''}.</p>${when!=='all'?'<button class="btn" type="button" id="ohAll" style="margin-top:14px">See all upcoming open houses</button>':''}<p class="note" style="margin-top:14px">Or set up a listing alert and we'll email you new homes that match.</p><a class="btn" href="listing-alerts.html" style="margin-top:10px">Create a listing alert</a></div>`;
    $('#ohCount').textContent=rows.length+(rows.length===1?' open house':' open houses')+(when==='weekend'?' this weekend':when==='week'?' in the next 7 days':' coming up');
    $$('#ohWhen button').forEach(z=>z.setAttribute('aria-pressed',z.dataset.when===when));
    const all=$('#ohAll');if(all)all.addEventListener('click',()=>{when='all';render()});
  };
  render();
  $$('#ohWhen button').forEach(bt=>bt.addEventListener('click',()=>{when=bt.dataset.when;render()}));
  ['#oArea','#oMin','#oMax','#oBeds','#oBaths','#oType','#oOurs'].forEach(s=>$(s).addEventListener('change',render));
  $('#oReset').addEventListener('click',()=>{['#oArea','#oMin','#oMax','#oBeds','#oBaths','#oType'].forEach(s=>$(s).value='');$('#oOurs').checked=false;render()});
}
document.addEventListener('click',e=>{const b=e.target.closest('.rsvp');if(!b)return;
  const o=OH[+b.dataset.oh],x=L.find(z=>z.id===o.id),dt=ohDate(o.d);
  openModal(`<div class="pw">${art(x,'r')}</div><div class="b"><button class="x" type="button" aria-label="Close" id="cl">×</button>
  <p class="ohtime">${dt.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})} · ${esc(o.t)}</p>
  <h3 id="mdTitle">Open house: ${esc(x.st)}, ${esc(x.city)}</h3>
  <form class="form" id="rsvpForm" style="margin-top:4px">
   <div class="full"><label for="rName">Name</label><input id="rName" required autocomplete="name"></div>
   <div><label for="rEmail">Email</label><input id="rEmail" type="email" required autocomplete="email"></div>
   <div><label for="rPhone">Phone</label><input id="rPhone" type="tel" autocomplete="tel"></div>
   <div><label for="rGuests">Guests</label><select id="rGuests"><option>Just me</option><option>2</option><option>3</option><option>4+</option></select></div>
   <div><label for="rAgent">Working with an agent?</label><select id="rAgent"><option>No</option><option>Yes</option></select></div>
   ${CONSENT_HTML}
   <div class="full"><button class="btn fill" type="submit" style="width:100%">Save my spot</button></div>
  </form><p class="note">Sample open house for this preview.</p></div>`,'#rName');
  $('#rsvpForm').addEventListener('submit',ev=>{ev.preventDefault();const f=ev.target;
    sendLead(f,{form:'Open house RSVP',name:val(f,'#rName'),email:val(f,'#rEmail'),phone:val(f,'#rPhone'),property:`${x.st}, ${x.city}`,details:`${dt.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}, ${o.t}. Guests: ${val(f,'#rGuests')}. Working with an agent: ${val(f,'#rAgent')}`},(ok,preview)=>{
      if(ok){closeModal();toast(preview?'Preview mode: this RSVP is not sent yet.':'You are on the list! We will see you at the open house.')}else toast('Sorry, something went wrong. Please call us at (248) 759-5474.')})});
});

/* ---------- page forms ---------- */
const pageForms={
  valForm:f=>({form:'Home value request',name:val(f,'#vName'),email:val(f,'#vEmail'),phone:val(f,'#vPhone'),property:val(f,'#vAddr'),details:'Planning to sell: '+val(f,'#vWhen')}),
  ctForm:f=>({form:'Contact form',name:val(f,'#cName'),email:val(f,'#cEmail'),phone:val(f,'#cPhone'),details:'Looking to: '+val(f,'#cHelp'),message:val(f,'#cMsg')}),
  agentForm:f=>({form:'Agent page message',name:val(f,'#gName'),email:val(f,'#gEmail'),phone:val(f,'#gPhone'),details:'For: '+f.dataset.agent,message:val(f,'#gMsg')}),
  alertForm:f=>({form:'Listing alert signup',name:(val(f,'#aFirst')+' '+val(f,'#aLast')).trim(),email:val(f,'#aEmail'),phone:val(f,'#aPhone'),message:val(f,'#aNotes'),details:['Towns: '+([...[...f.querySelectorAll('[name=town]:checked')].map(i=>i.value),...(val(f,'#aOther')?[val(f,'#aOther')]:[])].join(', ')||'Any'),'Price: '+f.querySelector('#aMin').selectedOptions[0].text+' to '+f.querySelector('#aMax').selectedOptions[0].text,'Beds: '+f.querySelector('#aBeds').selectedOptions[0].text,'Baths: '+f.querySelector('#aBaths').selectedOptions[0].text,'Type: '+val(f,'#aType'),'Emails: '+val(f,'#aFreq')].join('. ')}),
};
const thanks={
  valForm:['Thank you{n}!','An agent will prepare your custom market analysis and reach out soon.','Request another home value'],
  ctForm:['Thanks{n}, your message is on its way!','The right agent will reach out to you shortly.','Send another message'],
  agentForm:['Thanks{n}, your message is on its way!','We\'ll get back to you shortly.','Send another message'],
  alertForm:["You're all set{n}!","Your listing alert is set up. One of our agents will reach out soon to learn more about what you're looking for, then new listings that match will start coming to your inbox.",'Set up another alert']};
function confirmBox(f,id,name){const [h,p,again]=thanks[id];
  const box=document.createElement('div');box.className='confirm';box.setAttribute('role','status');box.tabIndex=-1;
  box.innerHTML=`<span class="ck" aria-hidden="true">✓</span><h3>${esc(h.replace('{n}',name?', '+name.split(' ')[0]:''))}</h3><p class="mut">${esc(p)}</p><button class="btn ghost" type="button">${esc(again)}</button>`;
  f.hidden=true;f.after(box);box.focus();
  box.querySelector('button').addEventListener('click',()=>{box.remove();f.hidden=false;f.reset();(f.querySelector('input:not(.hp)')||f).focus()})}
Object.entries(pageForms).forEach(([id,build])=>{const f=document.getElementById(id);if(!f)return;
  const btn=f.querySelector('button[type=submit]');if(btn&&!f.querySelector('[name=consent]'))btn.closest('div').insertAdjacentHTML('beforebegin',CONSENT_HTML);
  f.addEventListener('submit',e=>{e.preventDefault();sendLead(f,build(f),(ok,preview)=>{
    if(ok){if(preview){f.reset();toast('Preview mode: this form is not sent yet.')}else{const nm=(build(f).name||'');confirmBox(f,id,nm)}}else toast('Sorry, something went wrong. Please call us at (248) 759-5474.')})})});

/* listing alerts: town chips */
if($('#aTowns'))$('#aTowns').innerHTML=[...towns,...moreTowns].map((c,i)=>`<label class="chip"><input type="checkbox" name="town" value="${esc(c)}"${i<2?' checked':''}><span>${esc(c)}</span></label>`).join('');
const alertPrices=[100,150,200,250,300,350,400,450,500,550,600,650,700,750,800,900,1000,1250,1500,1750,2000,2500,3000,4000,5000].map(k=>[k*1000,k<1000?'$'+k+'k':'$'+(k/1000)+'M']);
if($('#aMin'))$('#aMin').innerHTML=opt(alertPrices,'No min');
if($('#aMax'))$('#aMax').innerHTML=opt(alertPrices,'No max');
if($('#aBaths'))$('#aBaths').innerHTML=opt([[1,'1+'],[1.5,'1.5+'],[2,'2+'],[2.5,'2.5+'],[3,'3+'],[3.5,'3.5+'],[4,'4+']],'Any');
if($('#aBeds'))$('#aBeds').innerHTML=opt(beds,'Any');

/* ---------- mortgage calculator ---------- */
if($('#calc')){
  const v=id=>parseFloat($(id).value)||0;
  const parts=[['Principal & interest','pi','var(--lav)'],['Property taxes','tax','#d9b26a'],['Home insurance','ins','#8fb3a8'],['HOA','hoa','#c48b9f']];
  const run=()=>{
    const price=v('#cPrice'),dpPct=v('#cDown'),rate=v('#cRate')/100/12,n=v('#cTerm')*12;
    const down=price*dpPct/100,loan=Math.max(price-down,0);
    const pi=rate?loan*rate*(1+rate)**n/((1+rate)**n-1):loan/n;
    const m={pi,tax:price*v('#cTax')/100/12,ins:v('#cIns')/12,hoa:v('#cHoa')};
    const total=Object.values(m).reduce((a,b)=>a+b,0);
    $('#cDownAmt').textContent=money(down);
    $('#cTotal').textContent=money(total);
    $('#cBars').innerHTML=parts.filter(([,k])=>m[k]>0).map(([l,k,c])=>`<div class="crow"><span>${l}</span><div class="cbar"><i style="width:${(m[k]/total*100).toFixed(1)}%;background:${c}"></i></div><b>${money(m[k])}</b></div>`).join('');
    $('#cLoan').textContent=money(loan);
    $('#cInt').textContent=money(Math.max(pi*n-loan,0));
  };
  $$('#calc input,#calc select').forEach(i=>i.addEventListener('input',run));
  run();
}

/* ---------- communities ---------- */
if($('#comms')){
  const slug=c=>townSlug[c]||c.toLowerCase().replace(/ /g,'-');
  const tile=(c,i,ph)=>`<a class="cm" href="community-${slug(c)}.html">${ph?`<img src="${esc(ph.url)}" alt="${esc(ph.alt)}" loading="lazy">`:scene(100+i*11,{k:'t'+i})}<span>${esc(c)}</span></a>`;
  const draw=(by={})=>{
    $('#comms').innerHTML=[...towns,...moreTowns].map((c,i)=>tile(c,i,by[slug(c)])).join('');
  };
  draw();
  fetch('data/communities.json',{cache:'no-cache'}).then(r=>r.json()).then(D=>{
    const by={};D.forEach(d=>by[d.slug]=d.photo);draw(by);
    if($('#credits'))$('#credits').innerHTML='Town photos via Wikimedia Commons: '+D.filter(d=>d.photo).map(d=>`${esc(d.name)} by <a href="${esc(d.photo.source)}">${esc(d.photo.artist)}</a> (${esc(d.photo.license)})`).join('; ')+'.';
  }).catch(()=>{});
}

/* ---------- team ---------- */
const team=[['Kevin Stewart','Broker & Owner','(586) 255-0480','img/kevin.jpg','kevin'],['Molly Winget','Senior Sales Partner','(248) 408-9684','img/molly.jpg','molly'],['Brody Parker','Sales Partner','(248) 703-2513','img/brody.jpg','brody'],['Summar Elia','Sales Partner','(248) 872-8095','img/summar.jpg','summar'],['Adriana Dostine','Director of Operations','(586) 530-2203','img/adriana.jpg','adriana']];
if($('#teamGrid'))$('#teamGrid').innerHTML=team.map(([n,r,p,img,em])=>`<article class="pp"><a class="ph2" href="agent-${em}.html"><img src="${img}" alt="${esc(n)}" loading="lazy" width="640" height="800"></a><h3><a href="agent-${em}.html">${esc(n)}</a></h3><p class="mut">${esc(r)}</p><p><a href="tel:${p.replace(/\D/g,'')}">${p}</a><br><a href="mailto:${em}@stewartteam.com">${em}@stewartteam.com</a><br><a class="ppmore" href="agent-${em}.html">Bio &amp; reviews →</a></p></article>`).join('');

/* ---------- reviews (from Google, Nov 2026) ---------- */
const reviews=[["Aaron Jerome","2 weeks ago","We worked with Kevin and Summar to sell, and purchase, a new home this past summer. From beginning to end the experience was absolutely delightful. They listened attentively to our needs in our unique situation, laid out a plan and followed it perfectly. While the whole team was great, a special shout out to Summar for being amazing during the whole process. As our agent, she showed us so many houses, but what we were really grateful for was how she really got to know our family, how we thought, and what we were looking for. This helped her find the perfect house for us and we couldn’t be happier."],["Frank Pierce","2 months ago","I walked in to Stewart office and two hours later Molly Winget had made arrangements for us to review several homes. We suggested a couple others that could be interesting.\n\nEverything was perfect and exactly what we wanted to see.\n\nNow the difficult part!!!! We liked three of the places that Molly shared with us.\n\nNo pressure is what made it such a pleasure.\n\nWell we decided on one made the offer and actually closed on it is less than 3 weeeks.\n\nFor you Molly. We are still thinking about the other two.\n\nWe are having a great time getting our new home ready for moving the rest of our stuff in!"],["P M","3 months ago","We worked with Summar and could not have asked for a better realtor. From start to finish, she went above and beyond to make sure our deal came together. She was always responsive, proactive, and willing to do whatever it took to keep things moving forward.\n\nHer communication, attention to detail, and commitment to our best interests were truly outstanding. We felt like we had someone in our corner every step of the way even after closing.\n\nIf you’re looking for a realtor who genuinely cares about their clients and will go the extra mile to get the job done, I highly recommend calling Summar!"],["Chris Atallah","5 months ago","We recently purchased a home with the help of the Stewart Team and we couldn’t have asked for a better experience. The entire team was wonderful to work with and truly went the extra mile. In particular, Molly, Adriana, and Kevin did an incredible job. They were all thorough, attentive, responsive, patient and knowledgeable.\n\nOur agent, Molly, was supportive and kept us informed every step of the way. She was always available to answer questions, and help us navigate decisions with confidence - even after hours. She knew exactly what we were looking for. She made the negotiation seamless and stress free, but what really set her apart was how much she genuinely cared about helping us find the right home.\n\nAt every showing, negotiation, and milestone, it felt like Molly was treating our home search as if it were her own. She celebrated the exciting moments with us and consistently went above and beyond to make sure everything stayed on track.\n\nIf you’re looking for a realtor who is knowledgeable, responsive, trustworthy, and genuinely cares about their clients, I cannot recommend Molly and the entire Stewart Team highly enough!"],["Jacob Fulton","5 months ago","Molly and the Stewart team were an absolute pleasure to work with! From first consultation to the final closing Molly went above and beyond to keep us on the right track and help us find our first home. She really cared about the details and listened to what our wants and needs were. Would highly recommend her and her team!"]];
const rvRow=$('#rvRow');
if(rvRow){
  rvRow.innerHTML=reviews.map(([n,w,t])=>`<article class="rv"><span class="stars" aria-label="5 out of 5 stars">★★★★★</span><blockquote>${esc(t)}</blockquote><button class="more" type="button" hidden>Read more</button><footer><b>${esc(n)}</b>Google review · ${esc(w)}</footer></article>`).join('');
  const fit=()=>rvRow.querySelectorAll('.rv').forEach(a=>{const q=a.querySelector('blockquote'),b=a.querySelector('.more');if(!a.classList.contains('open'))b.hidden=q.scrollHeight<=q.clientHeight+2});
  fit();const rvRo=new ResizeObserver(fit);rvRo.observe(rvRow);
  rvRow.addEventListener('click',e=>{const b=e.target.closest('.more');if(!b)return;const a=b.closest('.rv');a.classList.toggle('open');b.textContent=a.classList.contains('open')?'Show less':'Read more'});
  let rvI=0;
  const rvGo=i=>{const n=reviews.length;rvI=(i+n)%n;const c=rvRow.children[rvI];rvRow.scrollTo({left:c.offsetLeft-rvRow.offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});$('#rvCount').textContent=(rvI+1)+' / '+n;fit()};
  $('#rvPrev').addEventListener('click',()=>rvGo(rvI-1));$('#rvNext').addEventListener('click',()=>rvGo(rvI+1));
  rvRow.addEventListener('keydown',e=>{if(e.key==='ArrowRight')rvGo(rvI+1);if(e.key==='ArrowLeft')rvGo(rvI-1)});
  let rvX=null;rvRow.addEventListener('touchstart',e=>{rvX=e.touches[0].clientX},{passive:true});
  rvRow.addEventListener('touchend',e=>{if(rvX===null)return;const d=e.changedTouches[0].clientX-rvX;if(Math.abs(d)>40)rvGo(rvI+(d<0?1:-1));rvX=null});
  window.addEventListener('resize',()=>rvGo(rvI));
  $('#rvCount').textContent='1 / '+reviews.length;
}
}
