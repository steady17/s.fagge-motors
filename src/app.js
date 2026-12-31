const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PHOTOS={"corolla": [["https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/2015_Toyota_Corolla_(ZRE172R)_Ascent_sedan_(2015-11-11)_01.jpg/1280px-2015_Toyota_Corolla_(ZRE172R)_Ascent_sedan_(2015-11-11)_01.jpg", "https://commons.wikimedia.org/wiki/File:2015_Toyota_Corolla_%28ZRE172R%29_Ascent_sedan_%282015-11-11%29_01.jpg"], ["https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/2015_Toyota_Corolla_(ZRE172R)_Ascent_sedan_(2015-11-11)_02.jpg/1280px-2015_Toyota_Corolla_(ZRE172R)_Ascent_sedan_(2015-11-11)_02.jpg", "https://commons.wikimedia.org/wiki/File:2015_Toyota_Corolla_%28ZRE172R%29_Ascent_sedan_%282015-11-11%29_02.jpg"], ["https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/2015_Toyota_Corolla_S_interior.jpg/1280px-2015_Toyota_Corolla_S_interior.jpg", "https://commons.wikimedia.org/wiki/File:2015_Toyota_Corolla_S_interior.jpg"]], "highlander": [["https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/2016_Toyota_Highlander_XLE_AWD_in_Ooh_La_La_Rouge_Mica,_Front_Left,_06-29-2023.jpg/1280px-2016_Toyota_Highlander_XLE_AWD_in_Ooh_La_La_Rouge_Mica,_Front_Left,_06-29-2023.jpg", "https://commons.wikimedia.org/wiki/File:2016_Toyota_Highlander_XLE_AWD_in_Ooh_La_La_Rouge_Mica%2C_Front_Left%2C_06-29-2023.jpg"], ["https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/2016_Toyota_Highlander_XLE_AWD_in_Ooh_La_La_Rouge_Mica,_Rear_Right,_06-29-2023.jpg/1280px-2016_Toyota_Highlander_XLE_AWD_in_Ooh_La_La_Rouge_Mica,_Rear_Right,_06-29-2023.jpg", "https://commons.wikimedia.org/wiki/File:2016_Toyota_Highlander_XLE_AWD_in_Ooh_La_La_Rouge_Mica%2C_Rear_Right%2C_06-29-2023.jpg"], ["https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Interior_-_2014_Toyota_Highlander_Limited_Platinum_(15295281163).jpg/1280px-Interior_-_2014_Toyota_Highlander_Limited_Platinum_(15295281163).jpg", "https://commons.wikimedia.org/wiki/File:Interior_-_2014_Toyota_Highlander_Limited_Platinum_%2815295281163%29.jpg"]], "accord": [["https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/2016_Honda_Accord_EX-L,_front_right.jpg/1280px-2016_Honda_Accord_EX-L,_front_right.jpg", "https://commons.wikimedia.org/wiki/File:2016_Honda_Accord_EX-L%2C_front_right.jpg"], ["https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/2016_Honda_Accord_EX-L,_rear_right.jpg/1280px-2016_Honda_Accord_EX-L,_rear_right.jpg", "https://commons.wikimedia.org/wiki/File:2016_Honda_Accord_EX-L%2C_rear_right.jpg"]], "rav4": [["https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/2016_Toyota_RAV4_XLE_AWD,_front_left.jpg/1280px-2016_Toyota_RAV4_XLE_AWD,_front_left.jpg", "https://commons.wikimedia.org/wiki/File:2016_Toyota_RAV4_XLE_AWD%2C_front_left.jpg"], ["https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/2016_Toyota_RAV4_XLE,_rear_left.jpg/1280px-2016_Toyota_RAV4_XLE,_rear_left.jpg", "https://commons.wikimedia.org/wiki/File:2016_Toyota_RAV4_XLE%2C_rear_left.jpg"]], "es": [["https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/2016_Lexus_ES_350_in_Satin_Cashmere_Metallic,_front_right,_2025-10-17.jpg/1280px-2016_Lexus_ES_350_in_Satin_Cashmere_Metallic,_front_right,_2025-10-17.jpg", "https://commons.wikimedia.org/wiki/File:2016_Lexus_ES_350_in_Satin_Cashmere_Metallic%2C_front_right%2C_2025-10-17.jpg"]], "sienna": [["https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/2015_Toyota_Sienna_XLE,_front_8.11.19.jpg/1280px-2015_Toyota_Sienna_XLE,_front_8.11.19.jpg", "https://commons.wikimedia.org/wiki/File:2015_Toyota_Sienna_XLE%2C_front_8.11.19.jpg"]]};
const mem={};
const store={
  get(k,d){try{const v=localStorage.getItem('sfm1_'+k);return v?JSON.parse(v):(mem[k]??d)}catch{return mem[k]??d}},
  set(k,v){mem[k]=v;try{localStorage.setItem('sfm1_'+k,JSON.stringify(v));return true}catch{return false}}
};
const car0=(id,make,model,year,type,engine,note)=>({id,make,model,year,type,engine,note,price:0,cond:'',km:0,gear:'Automatic',fuel:'Petrol',color:'',sold:false,photos:PHOTOS[id].map(p=>p[0]),credits:PHOTOS[id].map(p=>p[1])});
const SEED=[
  car0('highlander','Toyota','Highlander',2016,'SUV','3.5L V6','Three rows of seats and plenty of ground clearance.'),
  car0('corolla','Toyota','Corolla',2015,'Sedan','1.8L','A simple, economical sedan for everyday driving.'),
  car0('accord','Honda','Accord',2016,'Sedan','2.4L','A roomy sedan with a comfortable ride.'),
  car0('rav4','Toyota','RAV4',2016,'SUV','2.5L','A compact SUV that is easy to park in town.'),
  car0('es','Lexus','ES 350',2016,'Sedan','3.5L V6','A quiet, comfortable executive sedan.'),
  car0('sienna','Toyota','Sienna',2015,'Minivan','3.5L V6','A family van with sliding doors and space for luggage.')
];
const SET={phone:'0806 366 0552',wa:'2348063660552',address:'Abdullahi Bayero Road, Fagge, Kano, Nigeria'};
const TYPES=['Sedan','SUV','Minivan','Pickup','Coupe'];
const PLURAL={Sedan:'Sedans',SUV:'SUVs',Minivan:'Family vans',Pickup:'Pickups',Coupe:'Coupes'};
const CONDS=['Brand new','Foreign used','Fairly used'];

let cars=store.get('cars',SEED), cfg=store.get('cfg',SET), leads=store.get('leads',[]), saved=store.get('saved',[]), cmp=[];
let F={q:'',make:'',type:'',sort:'new'}, pick=0, inside=false, photos=[], tab0='#/cars';

const car=id=>cars.find(c=>c.id===id);
const title=c=>`${c.year} ${c.make} ${c.model}`;
const naira=n=>+n>0?'₦'+Number(n).toLocaleString('en-NG'):'Ask for price';
const wa=t=>`https://wa.me/${cfg.wa}?text=${encodeURIComponent(t)}`;
const intl=p=>'+234'+String(p).replace(/\D/g,'').replace(/^(234|0)/,'');
const tel=p=>'tel:'+intl(p);
const ask=c=>wa(`Hello S Fagge Motors, is the ${title(c)} still available?`);
const pic=(c,i=0,eager)=>c.photos[i]?`<img src="${esc(c.photos[i])}" alt="${esc(title(c))}" ${eager?'fetchpriority="high"':'loading="lazy"'}>`:'<span class="nophoto">Photo coming soon</span>';
const specs=c=>[c.cond,+c.km?Number(c.km).toLocaleString()+' km':'',c.gear,c.fuel,c.engine].filter(Boolean).map(s=>`<li>${esc(s)}</li>`).join('');

const ICON={
  home:'M3 11l9-7 9 7M5 10v10h14V10',
  cars:'M5 17v2m14-2v2M3 17h18v-5l-3-6H6l-3 6zM3 12h18M7 14.5h.01M17 14.5h.01',
  heart:'M12 20S3 14.500 3 8.500A4.500 4.500 0 0 1 12 6a4.500 4.500 0 0 1 9 2.500C21 14.500 12 20 12 20Z',
  phone:'M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z',
  chat:'M4 20l1.500-4A8.500 8.500 0 1 1 9 19zM9 9h6M9 13h4'
};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
const logo=()=>'<span class="logo"><b>S</b><span>Fagge Motors</span></span>';

const card=c=>`<article class="card">
  <a href="#/car/${c.id}" class="shot" tabindex="-1" aria-hidden="true">${pic(c)}${c.sold?'<span class="soldtag">Sold</span>':''}</a>
  <button class="heart" data-save="${c.id}" aria-pressed="${saved.includes(c.id)}" aria-label="Save ${esc(title(c))}">${icon('heart')}</button>
  <div class="label">
    <p class="yr">${c.year}</p><h3><a href="#/car/${c.id}">${esc(c.make)} ${esc(c.model)}</a></h3>
    <ul class="meta">${specs(c)}</ul>
    <div class="tear"><strong class="price">${naira(c.price)}</strong><button class="text" data-cmp="${c.id}">${cmp.includes(c.id)?'Added':'Compare'}</button></div>
    <div class="acts"><a class="btn indigo" href="#/car/${c.id}">See the car</a><a class="btn wa" href="${ask(c)}" target="_blank" rel="noopener">WhatsApp</a></div>
  </div></article>`;
const grid=l=>l.length?`<div class="grid">${l.map(card).join('')}</div>`:`<div class="empty"><h3>No car matches</h3><p>Change the search, or tell us the car you want.</p><a class="btn indigo" href="#/contact">Request a car</a></div>`;

function shell(html,on){
  const L=[['#/','Home'],['#/cars','Cars'],['#/saved','Saved'],['#/contact','Visit us']];
  return `<header><div class="wrap bar"><a href="#/" aria-label="S Fagge Motors home">${logo()}</a>
    <nav aria-label="Main">${L.map(([h,n])=>`<a href="${h}" ${on===h?'aria-current="page"':''}>${n}</a>`).join('')}</nav>
    <a class="btn sun top-call" href="${tel(cfg.phone)}">${esc(cfg.phone)}</a></div></header>
  <main>${html}</main>
  <footer><div class="wrap"><p class="sign" aria-hidden="true">S Fagge Motors</p>
    <div class="cols"><p>${esc(cfg.address)}</p><p><a href="${tel(cfg.phone)}">${esc(cfg.phone)}</a><br><a href="${wa('Hello S Fagge Motors')}" target="_blank" rel="noopener">WhatsApp</a></p><p><a href="#/cars">All cars</a><br><a href="#/admin">Staff sign in</a></p></div>
    <p class="fine">© ${new Date().getFullYear()} S Fagge Motors</p></div></footer>
  <div class="tray" aria-live="polite"></div>
  <nav class="dock" aria-label="Quick actions">
    <a href="#/" ${on==='#/'?'aria-current="page"':''}>${icon('home')}Home</a>
    <a href="#/cars" ${on==='#/cars'?'aria-current="page"':''}>${icon('cars')}Cars</a>
    <a href="#/saved" ${on==='#/saved'?'aria-current="page"':''}>${icon('heart')}Saved</a>
    <a href="${tel(cfg.phone)}">${icon('phone')}Call</a>
    <a class="go" href="${wa('Hello S Fagge Motors')}" target="_blank" rel="noopener">${icon('chat')}WhatsApp</a></nav>`;
}
const tray=()=>{const t=$('.tray');if(t)t.innerHTML=cmp.length?`<a class="btn sun" href="#/compare">Compare ${cmp.length} cars</a>`:''};

/* the forecourt: one car up front, its window sticker, and the rest in a row */
const lot=()=>{const l=cars.filter(c=>!c.sold);return l.length?l:cars};
function stage(){
  const c=lot()[pick]||lot()[0];
  return `<a class="stage-shot" href="#/car/${c.id}">${pic(c,0,true)}</a>
    <div class="sticker"><span class="yr">${c.year}</span><h2>${esc(c.make)} ${esc(c.model)}</h2><p>${naira(c.price)}</p><a class="btn indigo" href="#/car/${c.id}">See the car</a></div>`;
}
const request=()=>`<form class="box" data-form="enquiry"><h3>Tell us the car you want</h3>
  <label>Your name<input name="name" required autocomplete="name"></label>
  <label>Phone number<input name="phone" type="tel" required autocomplete="tel"></label>
  <label>Car you are looking for<input name="wanted" required placeholder="For example, Camry 2014"></label>
  <label>Budget or other details<textarea name="info" rows="3"></textarea></label>
  <button class="btn sun">Send on WhatsApp</button></form>`;
const find=()=>`<section class="find"><div class="wrap two">
  <div><h2>Find us in Fagge</h2><p class="addr">${esc(cfg.address)}</p>
    <div class="row"><a class="btn indigo" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('S Fagge Motors, '+cfg.address)}">Open in Google Maps</a><a class="btn line" href="${tel(cfg.phone)}">Call before you come</a></div></div>
  <iframe title="Map of Abdullahi Bayero Road, Fagge, Kano" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(cfg.address)}&z=15&output=embed"></iframe></div></section>`;

function home(){
  const l=lot();pick=Math.min(pick,Math.max(0,l.length-1));
  return `<section class="hero"><div class="wrap">
      <h1 class="signboard"><span>S Fagge</span><span>Motors</span></h1>
      <p class="tag">Cars for sale on Abdullahi Bayero Road, Fagge, Kano.</p>
    </div></section>
  ${l.length?`<section class="forecourt"><div class="wrap">
    <div id="stage">${stage()}</div>
    <div class="row-cars" role="group" aria-label="Choose a car to view">${l.map((c,i)=>`<button data-pick="${i}" aria-pressed="${i===pick}">${pic(c)}<span>${esc(c.model)}</span></button>`).join('')}</div></div></section>`:''}
  <section><div class="wrap"><h2>What do you need?</h2><div class="kinds">${TYPES.filter(t=>cars.some(c=>c.type===t)).map(t=>`<button data-type="${t}"><strong>${PLURAL[t]}</strong><span>${cars.filter(c=>c.type===t&&!c.sold).length} in stock</span></button>`).join('')}</div></div></section>
  <section class="floor"><div class="wrap"><div class="head"><h2>Cars in stock</h2><a class="btn line" href="#/cars">See all cars</a></div>${grid(l.slice(0,3))}</div></section>
  <section class="how"><div class="wrap"><h2>How to buy</h2><ol>
    <li><h3>Pick a car</h3><p>Look through the photos and details here.</p></li>
    <li><h3>Message us</h3><p>Ask on WhatsApp if it is available and what it costs.</p></li>
    <li><h3>Inspect it</h3><p>Come to Fagge. Check the car, drive it and check its papers.</p></li>
    <li><h3>Pay and drive</h3><p>Pay only when you are satisfied.</p></li></ol></div></section>
  ${find()}`;
}
const contact=()=>`<section class="pagehead"><div class="wrap"><h1>Visit us</h1><p>Call, send a WhatsApp message or come to the lot.</p></div></section>
  <section><div class="wrap two"><div><a class="big" href="${tel(cfg.phone)}">${esc(cfg.phone)}</a><p class="addr">${esc(cfg.address)}</p><a class="btn wa" href="${wa('Hello S Fagge Motors')}" target="_blank" rel="noopener">Chat on WhatsApp</a></div>${request()}</div></section>${find()}`;

const opts=(a,v,all)=>(all?`<option value="">${all}</option>`:'')+a.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('');
const listing=()=>`<section class="pagehead"><div class="wrap"><h1>Our cars</h1><p id="count" aria-live="polite"></p></div></section>
  <section class="floor"><div class="wrap">
    <input class="search" data-f="q" type="search" value="${esc(F.q)}" placeholder="Search, for example Corolla" aria-label="Search cars">
    <div class="chips" role="group" aria-label="Type of car">${[['','All'],...TYPES.filter(t=>t===F.type||cars.some(c=>c.type===t)).map(t=>[t,PLURAL[t]])].map(([v,n])=>`<button data-chip="${v}" aria-pressed="${F.type===v}">${n}</button>`).join('')}</div>
    <div class="filters"><label>Brand<select data-f="make">${opts([...new Set(cars.map(c=>c.make))].sort(),F.make,'All brands')}</select></label>
    <label>Sort by<select data-f="sort"><option value="new">Newest year</option><option value="low" ${F.sort==='low'?'selected':''}>Lowest price</option><option value="high" ${F.sort==='high'?'selected':''}>Highest price</option></select></label></div>
    <div id="results"></div></div></section>`;
function results(){
  const q=F.q.trim().toLowerCase();
  const l=cars.filter(c=>(!F.make||c.make===F.make)&&(!F.type||c.type===F.type)&&title(c).toLowerCase().includes(q))
    .sort((a,b)=>a.sold-b.sold||(F.sort==='low'?(+a.price||1e12)-(+b.price||1e12):F.sort==='high'?b.price-a.price:b.year-a.year));
  $('#results').innerHTML=grid(l);$('#count').textContent=`${l.length} ${l.length===1?'car':'cars'} shown`;tray();
}
function detail(id){
  const c=car(id);
  if(!c)return `<section><div class="wrap empty"><h3>This car is no longer listed</h3><a class="btn indigo" href="#/cars">See other cars</a></div></section>`;
  const rows=[['Year',c.year],['Condition',c.cond||'Ask us'],['Mileage',+c.km?Number(c.km).toLocaleString()+' km':'Ask us'],['Gearbox',c.gear],['Fuel',c.fuel],['Engine',c.engine||'Ask us'],['Type',c.type],['Colour',c.color||'Ask us']];
  const more=cars.filter(x=>x.id!==id&&!x.sold).slice(0,3);
  return `<section class="viewer"><div class="wrap">
      <a class="back" href="${esc(tab0)}">← Back</a>
      <div class="track" tabindex="0" aria-label="Photos, swipe to see more">${(c.photos.length?c.photos:['']).map((_,i)=>`<figure>${pic(c,i,!i)}</figure>`).join('')}</div>
      ${c.photos.length>1?`<div class="thumbs">${c.photos.map((p,i)=>`<button data-thumb="${i}" aria-pressed="${!i}" aria-label="Photo ${i+1}"><img src="${esc(p)}" alt=""></button>`).join('')}</div>`:''}</div></section>
    <section><div class="wrap two detail"><div><h1>${esc(title(c))}</h1><p>${esc(c.note)}</p>
      <dl>${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
      <div><div class="box"><strong class="price">${c.sold?'Sold':naira(c.price)}</strong>
        <a class="btn wa" href="${ask(c)}" target="_blank" rel="noopener">Ask on WhatsApp</a><a class="btn line" href="${tel(cfg.phone)}">Call ${esc(cfg.phone)}</a></div>
      <form class="box" data-form="visit" data-car="${c.id}"><h3>Book a viewing</h3><label>Your name<input name="name" required autocomplete="name"></label><label>Phone number<input name="phone" type="tel" required autocomplete="tel"></label><label>Day<input name="day" type="date" required></label><button class="btn sun">Send on WhatsApp</button></form></div></div></section>
    ${more.length?`<section class="floor"><div class="wrap"><h2>More cars</h2>${grid(more)}</div></section>`:''}
    ${c.credits?`<p class="wrap credit">Photos: Wikimedia Commons ${c.credits.map((u,i)=>`<a href="${u}" target="_blank" rel="noopener">${i+1}</a>`).join(' ')}</p>`:''}`;
}
function compare(){
  const l=cmp.map(car).filter(Boolean);
  if(!l.length)return `<section><div class="wrap empty"><h3>Pick cars to compare</h3><p>Tap Compare on up to three cars.</p><a class="btn indigo" href="#/cars">See cars</a></div></section>`;
  const row=(n,f)=>`<tr><th scope="row">${n}</th>${l.map(c=>`<td>${f(c)}</td>`).join('')}</tr>`;
  return `<section><div class="wrap"><div class="head"><h2>Compare</h2><button class="btn line" data-clear>Clear</button></div><div class="scroll"><table>${row('Car',c=>`<a href="#/car/${c.id}">${pic(c)}<b>${esc(title(c))}</b></a>`)}${row('Price',c=>naira(c.price))}${row('Type',c=>esc(c.type))}${row('Engine',c=>esc(c.engine||'Ask us'))}${row('Gearbox',c=>esc(c.gear))}${row('Fuel',c=>esc(c.fuel))}</table></div></div></section>`;
}
const savedPage=()=>{const l=cars.filter(c=>saved.includes(c.id));return `<section class="pagehead"><div class="wrap"><h1>Saved cars</h1><p>Kept on this phone or computer.</p></div></section><section class="floor"><div class="wrap">${l.length?grid(l):'<div class="empty"><h3>Nothing saved yet</h3><p>Tap the heart on a car to keep it here.</p><a class="btn indigo" href="#/cars">See cars</a></div>'}</div></section>`};

/* ---------- staff dashboard ---------- */
const login=()=>`<div class="login"><form class="box" data-form="login">${logo()}<h1>Staff sign in</h1>
  <label>Email<input type="email" name="email" required autocomplete="username"></label>
  <label>Password<input type="password" name="pw" required minlength="4" autocomplete="current-password"></label>
  <button class="btn indigo">Sign in</button><a href="#/">Back to website</a></form></div>`;
function admin(p){
  if(!inside)return login();
  const tab=p[1]||'overview', fresh=leads.filter(l=>!l.done).length;
  let h='';
  if(tab==='overview'){
    const stock=cars.filter(c=>!c.sold), value=stock.reduce((s,c)=>s+ +c.price,0);
    const stat=(n,v,to)=>`<a class="stat" href="#/admin/${to}"><strong>${v}</strong><span>${n}</span></a>`;
    h=`<div class="head"><h1>Today</h1><a class="btn sun" href="#/admin/new">Add a car</a></div><div class="stats">${stat('Cars for sale',stock.length,'cars')}${stat('Cars sold',cars.length-stock.length,'cars')}${stat('Enquiries waiting',fresh,'enquiries')}${stat('Total of listed prices',value?'₦'+(value/1e6).toFixed(1)+'m':'None yet','cars')}</div>`;
  }
  if(tab==='cars')h=`<div class="head"><h1>Cars</h1><a class="btn sun" href="#/admin/new">Add a car</a></div>${cars.map(c=>`<div class="item"><div class="mini">${pic(c)}</div><div class="grow"><b>${esc(title(c))}</b><br>${naira(c.price)}${c.sold?' (sold)':''}</div><div class="row"><a class="btn sm indigo" href="#/admin/edit/${c.id}">Edit</a><button class="btn sm line" data-sold="${c.id}">${c.sold?'Mark available':'Mark sold'}</button><button class="btn sm danger" data-del="${c.id}">Delete</button></div></div>`).join('')||'<p>No cars yet.</p>'}`;
  if(tab==='new'||tab==='edit'){
    const c=car(p[2])||{make:'',model:'',year:2016,price:'',type:'Sedan',cond:'',km:'',gear:'Automatic',fuel:'Petrol',engine:'',color:'',photos:[],note:''};
    photos=[...c.photos];
    const i=(n,l,t='text',x='')=>`<label>${l}<input name="${n}" type="${t}" value="${esc(c[n]||'')}" ${x}></label>`;
    const s=(n,l,a,all)=>`<label>${l}<select name="${n}">${opts(a,c[n],all)}</select></label>`;
    h=`<h1>${c.id?'Edit car':'Add a car'}</h1><form class="box fields" data-form="car" data-car="${c.id||''}">${i('make','Brand','text','required')}${i('model','Model','text','required')}${i('year','Year','number','required min="1990" max="'+(new Date().getFullYear()+1)+'"')}${i('price','Price in naira','number','min="0" placeholder="Blank shows Ask for price"')}${s('type','Type',TYPES)}${s('cond','Condition',CONDS,'Not stated')}${i('km','Mileage (km)','number','min="0"')}${s('gear','Gearbox',['Automatic','Manual'])}${s('fuel','Fuel',['Petrol','Diesel','Hybrid'])}${i('engine','Engine')}${i('color','Colour')}
      <label class="full">Photos, up to 5<input type="file" accept="image/*" multiple id="up"></label><div class="thumbs full" id="prev"></div>
      <label class="full">Short note<textarea name="note" rows="3">${esc(c.note)}</textarea></label><div class="row full"><button class="btn sun">Save car</button><a class="btn line" href="#/admin/cars">Cancel</a></div></form>`;
  }
  if(tab==='enquiries')h=`<h1>Enquiries</h1>${leads.map((l,n)=>`<div class="item"><div class="grow"><b>${esc(l.name)}</b>, ${esc(l.phone)}<br>${esc(l.text)}<br><small>${esc(l.at)}</small></div><div class="row"><a class="btn sm indigo" href="${tel(l.phone)}">Call</a><a class="btn sm wa" href="https://wa.me/${intl(l.phone).slice(1)}" target="_blank" rel="noopener">WhatsApp</a><button class="btn sm line" data-done="${n}">${l.done?'Followed up':'Mark followed up'}</button><button class="btn sm danger" data-del-lead="${n}">Delete</button></div></div>`).join('')||'<p>No enquiries yet. Requests from the website show here.</p>'}`;
  if(tab==='settings')h=`<h1>Settings</h1><form class="box fields" data-form="cfg">${[['phone','Phone number'],['wa','WhatsApp number, starting 234'],['address','Address']].map(([k,l])=>`<label class="${k==='address'?'full':''}">${l}<input name="${k}" value="${esc(cfg[k])}" required></label>`).join('')}<div class="full"><button class="btn sun">Save changes</button></div></form>`;
  const at=tab==='new'||tab==='edit'?'cars':tab;
  return `<div class="adm"><header><div class="wrap bar">${logo()}<a href="#/">View website</a></div>
    <nav class="wrap tabs" aria-label="Dashboard">${[['overview','Overview'],['cars','Cars'],['enquiries','Enquiries'+(fresh?` (${fresh})`:'')],['settings','Settings']].map(([k,n])=>`<a href="#/admin/${k}" ${at===k?'aria-current="page"':''}>${n}</a>`).join('')}</nav></header><main class="wrap">${h}</main></div>`;
}

/* ---------- behaviour ---------- */
const thumbs=()=>{const e=$('#prev');if(e)e.innerHTML=photos.map((p,i)=>`<button type="button" data-rm="${i}" aria-label="Remove photo ${i+1}"><img src="${esc(p)}" alt=""></button>`).join('')};
const shrink=file=>new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,1000/im.width),cv=document.createElement('canvas');cv.width=im.width*k;cv.height=im.height*k;cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(u);ok(cv.toDataURL('image/jpeg',.75))};im.onerror=no;im.src=u});
function toast(t){$$('.toast').forEach(x=>x.remove());const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2800)}
const persist=()=>{if(!store.set('cars',cars))toast('Storage is full. Use fewer photos.')};
function render(keep){
  const p=location.hash.slice(2).split('/'), r=p[0];
  if(r==='admin')$('#app').innerHTML=admin(p);
  else{
    const pages={'':home,cars:listing,car:()=>detail(p[1]),compare,saved:savedPage,contact};
    $('#app').innerHTML=shell((pages[r]||home)(),'#/'+(pages[r]?r:''));
  }
  if(keep!==true)scrollTo(0,0);
  if(r==='cars')results();
  thumbs();tray();
}
addEventListener('hashchange',e=>{const old=new URL(e.oldURL).hash;if(!old.startsWith('#/car/'))tab0=old||'#/';render()});
document.addEventListener('scroll',e=>{const t=e.target;if(!t.classList?.contains('track'))return;const i=Math.round(t.scrollLeft/t.clientWidth);$$('.viewer .thumbs button').forEach((x,n)=>x.setAttribute('aria-pressed',n===i))},true);
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.pick!==undefined){pick=+d.pick;$('#stage').innerHTML=stage();$$('[data-pick]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
  if(d.type){F={q:'',make:'',type:d.type,sort:'new'};location.hash='#/cars'}
  if(d.chip!==undefined){F.type=d.chip;$$('[data-chip]').forEach(x=>x.setAttribute('aria-pressed',x===b));results()}
  if(d.save){saved=saved.includes(d.save)?saved.filter(x=>x!==d.save):[...saved,d.save];store.set('saved',saved);if(location.hash==='#/saved')render(true);else $$(`[data-save="${d.save}"]`).forEach(x=>x.setAttribute('aria-pressed',saved.includes(d.save)))}
  if(d.cmp){if(cmp.includes(d.cmp))cmp=cmp.filter(x=>x!==d.cmp);else if(cmp.length<3)cmp.push(d.cmp);else return toast('You can compare three cars at a time');$$(`[data-cmp="${d.cmp}"]`).forEach(x=>x.textContent=cmp.includes(d.cmp)?'Added':'Compare');tray()}
  if('clear' in d){cmp=[];render(true)}
  if(d.thumb!==undefined){const t=$('.track');t.scrollTo({left:+d.thumb*t.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
  if(d.rm!==undefined){photos.splice(+d.rm,1);thumbs()}
  if(d.sold){const c=car(d.sold);c.sold=!c.sold;persist();render(true)}
  if(d.del&&confirm('Delete this car?')){cars=cars.filter(c=>c.id!==d.del);cmp=cmp.filter(x=>x!==d.del);persist();render(true)}
  if(d.delLead!==undefined&&confirm('Delete this enquiry?')){leads.splice(+d.delLead,1);store.set('leads',leads);render(true)}
  if(d.done!==undefined){leads[+d.done].done=!leads[+d.done].done;store.set('leads',leads);render(true)}
});
document.addEventListener('input',e=>{const f=e.target.dataset.f;if(f){F[f]=e.target.value;results()}});
document.addEventListener('change',async e=>{if(e.target.id!=='up')return;for(const f of e.target.files){if(photos.length>=5){toast('Five photos is the limit');break}try{photos.push(await shrink(f))}catch{toast('That file is not a photo we can read')}}e.target.value='';thumbs()});
document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f)),k=f.dataset.form;
  if(k==='login'){inside=true;return render()}
  if(k==='visit'||k==='enquiry'){
    const text=k==='visit'?`I would like to view the ${title(car(f.dataset.car))} on ${v.day}.`:`I am looking for: ${v.wanted}. ${v.info}`;
    leads.unshift({name:v.name,phone:v.phone,text,at:new Date().toLocaleString('en-NG'),done:false});store.set('leads',leads);
    open(wa(`Hello S Fagge Motors, my name is ${v.name} (${v.phone}). ${text}`),'_blank','noopener');f.reset();return toast('Opening WhatsApp')}
  if(k==='car'){
    const id=f.dataset.car,old=car(id)||{id:'c'+Date.now(),sold:false};
    const n={...old,...v,year:+v.year,price:+v.price,km:+v.km,photos:[...photos]};
    if(String(photos)!==String(old.photos))delete n.credits;
    cars=id?cars.map(c=>c.id===id?n:c):[n,...cars];persist();location.hash='#/admin/cars';return toast('Car saved')}
  if(k==='cfg'){v.wa=v.wa.replace(/\D/g,'');cfg=v;store.set('cfg',cfg);toast('Changes saved')}
});
render();
