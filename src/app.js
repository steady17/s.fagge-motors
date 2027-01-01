const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PHOTOS={"gle": [["https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mercedes-AMG_GLE_53,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0599).jpg/1280px-Mercedes-AMG_GLE_53,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0599).jpg", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_GLE_53%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS0599%29.jpg"], ["https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Mercedes-AMG_GLE_53,_GIMS_2019,_Le_Grand-Saconnex_(GIMS1270).jpg/1280px-Mercedes-AMG_GLE_53,_GIMS_2019,_Le_Grand-Saconnex_(GIMS1270).jpg", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_GLE_53%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1270%29.jpg"], ["https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Mercedes-AMG_GLE_53_4Matic_Genf_2019_1Y7A5712.jpg/1280px-Mercedes-AMG_GLE_53_4Matic_Genf_2019_1Y7A5712.jpg", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_GLE_53_4Matic_Genf_2019_1Y7A5712.jpg"]], "rrs": [["https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Startech,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0666).jpg/1280px-Startech,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0666).jpg", "https://commons.wikimedia.org/wiki/File:Startech%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS0666%29.jpg"]], "ls": [["https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/GIMS_2019,_Le_Grand-Saconnex_(GIMS1334).jpg/1280px-GIMS_2019,_Le_Grand-Saconnex_(GIMS1334).jpg", "https://commons.wikimedia.org/wiki/File:GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1334%29.jpg"]], "rx": [["https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Lexus_RX_450h_L,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0527).jpg/1280px-Lexus_RX_450h_L,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0527).jpg", "https://commons.wikimedia.org/wiki/File:Lexus_RX_450h_L%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS0527%29.jpg"]], "rav4": [["https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Toyota_RAV4_Hybrid,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0518).jpg/1280px-Toyota_RAV4_Hybrid,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0518).jpg", "https://commons.wikimedia.org/wiki/File:Toyota_RAV4_Hybrid%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS0518%29.jpg"]], "corolla": [["https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Toyota_Corolla_Hybrid_Sedan,_GIMS_2019,_Le_Grand-Saconnex_(GIMS1338).jpg/1280px-Toyota_Corolla_Hybrid_Sedan,_GIMS_2019,_Le_Grand-Saconnex_(GIMS1338).jpg", "https://commons.wikimedia.org/wiki/File:Toyota_Corolla_Hybrid_Sedan%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1338%29.jpg"]], "l200": [["https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Mitsubishi_L200,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0722).jpg/1280px-Mitsubishi_L200,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0722).jpg", "https://commons.wikimedia.org/wiki/File:Mitsubishi_L200%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS0722%29.jpg"]], "dmax": [["https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Isuzu_D-Max,_GIMS_2019,_Le_Grand-Saconnex_(GIMS1313).jpg/1280px-Isuzu_D-Max,_GIMS_2019,_Le_Grand-Saconnex_(GIMS1313).jpg", "https://commons.wikimedia.org/wiki/File:Isuzu_D-Max%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1313%29.jpg"]], "vclass": [["https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/2019_Mercedes-Benz_V-Class_(W447)_1X7A1743.jpg/1280px-2019_Mercedes-Benz_V-Class_(W447)_1X7A1743.jpg", "https://commons.wikimedia.org/wiki/File:2019_Mercedes-Benz_V-Class_%28W447%29_1X7A1743.jpg"]]};
const mem={};
const store={
  get(k,d){try{const v=localStorage.getItem('sfm6_'+k);return v?JSON.parse(v):(mem[k]??d)}catch{return mem[k]??d}},
  set(k,v){mem[k]=v;try{localStorage.setItem('sfm6_'+k,JSON.stringify(v));return true}catch{return false}}
};
const car0=(id,make,model,year,type,engine,note)=>({id,make,model,year,type,engine,note,price:0,cond:'',km:0,gear:'Automatic',fuel:'Petrol',color:'',sold:false,photos:PHOTOS[id].map(p=>p[0]),credits:PHOTOS[id].map(p=>p[1])});
const SEED=[
  car0('gle','Mercedes-Benz','AMG GLE 53',2019,'SUV','3.0L','A sporty luxury SUV with a commanding view of the road.'),
  car0('ls','Lexus','LS 500h',2019,'Sedan','3.5L hybrid','A flagship sedan built for quiet, comfortable journeys.'),
  car0('rrs','Land Rover','Range Rover Sport',2019,'SUV','3.0L','A big presence on the road with a refined cabin.'),
  car0('rx','Lexus','RX 450h L',2019,'SUV','3.5L hybrid','A three-row premium SUV for the whole family.'),
  car0('rav4','Toyota','RAV4 Hybrid',2019,'SUV','2.5L hybrid','A practical SUV that is easy on fuel.'),
  car0('corolla','Toyota','Corolla',2019,'Sedan','1.8L hybrid','An economical sedan for everyday driving.'),
  car0('dmax','Isuzu','D-Max',2019,'Pickup','Ask us','A double-cab pickup for work and family.'),
  car0('l200','Mitsubishi','L200',2019,'Pickup','Ask us','A tough double-cab pickup for rough roads.'),
  car0('vclass','Mercedes-Benz','V-Class',2019,'Minivan','Ask us','A roomy van for big families and group trips.')
];
['dmax','l200','vclass'].forEach(i=>SEED.find(c=>c.id===i).fuel='Ask us');
SEED.forEach(c=>{if(/hybrid/.test(c.engine)){c.fuel='Hybrid';c.engine=c.engine.replace(' hybrid','')}});
[['gle',95000000,'Foreign used',42000],['ls',88000000,'Fairly used',56000]].forEach(([id,price,cond,km])=>Object.assign(SEED.find(c=>c.id===id),{price,cond,km,color:'Grey',sample:true}));
['rrs','corolla'].forEach(id=>SEED.find(c=>c.id===id).sold=true);
const SET={phone:'0806 366 0552',wa:'2348063660552',address:'Abdullahi Bayero Road, Fagge, Kano, Nigeria'};
const TYPES=['SUV','Sedan','Pickup','Minivan'];
const PLURAL={Sedan:'Sedans',SUV:'SUVs',Minivan:'Family vans',Pickup:'Pickups'};
const BRANDS=['Acura','Audi','BMW','Cadillac','Changan','Chery','Chevrolet','Chrysler','Dodge','Ford','GAC','Geely','GMC','Honda','Hyundai','Infiniti','Innoson','Isuzu','Jaguar','Jeep','Kia','Land Rover','Lexus','Lincoln','Mazda','Mercedes-Benz','Mini','Mitsubishi','Nissan','Peugeot','Porsche','Renault','Subaru','Suzuki','Tesla','Toyota','Volkswagen','Volvo'];
const makes=()=>[...new Set([...BRANDS,...cars.map(c=>c.make)])].sort((a,b)=>a.localeCompare(b));
const CONDS=['Brand new','Foreign used','Fairly used'];

let cars=store.get('cars',SEED), cfg=store.get('cfg',SET), leads=store.get('leads',[]), cmp=[];
let F={q:'',make:'',type:'',sort:'new'}, inside=false, photos=[], tab0='#/cars';

const car=id=>cars.find(c=>c.id===id);
const title=c=>`${c.year} ${c.make} ${c.model}`;
const naira=n=>+n>0?'₦'+Number(n).toLocaleString('en-NG'):'Ask for price';
const state=c=>`<span class="state ${c.sold?'sold':''}">${c.sold?'Sold':'For sale'}</span>`;
const eg=c=>c.sample&&!c.sold?'<small class="eg">Sample</small>':'';
const wa=t=>`https://wa.me/${cfg.wa}?text=${encodeURIComponent(t)}`;
const intl=p=>'+234'+String(p).replace(/\D/g,'').replace(/^(234|0)/,'');
const tel=p=>'tel:'+intl(p);
const ask=c=>wa(c.sold?`Hello S Fagge Motors, do you have another car like the ${title(c)}?`:`Hello S Fagge Motors, is the ${title(c)} still available?`);
const pic=(c,i=0,eager)=>c.photos[i]?`<img src="${esc(c.photos[i])}" alt="${esc(title(c))}" ${eager?'fetchpriority="high"':'loading="lazy"'}>`:'<span class="nophoto">Photo coming soon</span>';
const specs=c=>[c.cond,+c.km?Number(c.km).toLocaleString()+' km':'',c.gear,c.fuel,c.engine].filter(Boolean).map(s=>`<li>${esc(s)}</li>`).join('');

const ICON={
  home:'M3 11l9-7 9 7M5 10v10h14V10',
  cars:'M5 17v2m14-2v2M3 17h18v-5l-3-6H6l-3 6zM3 12h18M7 14.5h.01M17 14.5h.01',
  phone:'M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z',
  menu:'M4 8h16M4 16h16',
  close:'M6 6l12 12M18 6L6 18',
  pin:'M12 21s-7-5.800-7-11.500a7 7 0 0 1 14 0C19 15.200 12 21 12 21ZM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z',
  cal:'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4',
  gear:'M7 5v14M12 5v14M17 5v7H7M7 4.500h.01M12 4.500h.01M17 4.500h.01',
  fuel:'M5 21V4h9v17M4 21h11M5 10h9M14 8h3l2 2v7a1.500 1.500 0 0 1-3 0v-3h-2',
  engine:'M4 10h3V7h7l3 3h3v8h-3l-2 2H9l-2-3H4zM2 11v5M9 4h5',
  road:'M8 3 4 21M16 3l4 18M12 4v3M12 11v3M12 18v3',
  car:'M5 17v2m14-2v2M3 17h18v-5l-3-6H6l-3 6zM3 12h18',
  drop:'M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11Z',
  check:'M5 13l4 4L19 7',
  chat:'M4 20l1.500-4A8.500 8.500 0 1 1 9 19zM9 9h6M9 13h4'
};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
const WA='<svg class="wa-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
const logo=()=>'<span class="logo">S Fagge <b>Motors</b></span>';

const card=c=>`<article class="card reveal">
  <a class="media" href="#/car/${c.id}" tabindex="-1" aria-hidden="true">${pic(c)}${state(c)}<span class="year">${c.year}</span></a>
  <div class="info"><h3><a href="#/car/${c.id}">${esc(c.make)} ${esc(c.model)}</a></h3>
  <p class="sub">${[c.cond,c.gear,c.fuel==='Ask us'?'':c.fuel,c.engine==='Ask us'?'':c.engine].filter(Boolean).map(esc).join(', ')}</p>
  <div class="foot"><strong>${naira(c.price)}${eg(c)}</strong><button class="link" data-cmp="${c.id}">${cmp.includes(c.id)?'Added':'Compare'}</button></div>
  <div class="acts"><a class="btn dark" href="#/car/${c.id}">View details</a><a class="btn green round" href="${ask(c)}" target="_blank" rel="noopener" aria-label="Ask about the ${esc(title(c))} on WhatsApp">${WA}</a></div></div></article>`;
const grid=l=>l.length?`<div class="grid">${l.map(card).join('')}</div>`:`<div class="empty"><h3>No car matches</h3><p>Change the search, or tell us the car you want.</p><a class="btn dark" href="#/contact">Request a car</a></div>`;

/* social accounts: only the ones filled in Settings are shown */
const SOCIAL=[['instagram','Instagram','https://instagram.com/'],['facebook','Facebook','https://facebook.com/'],['tiktok','TikTok','https://tiktok.com/@']];
const socials=()=>SOCIAL.map(([k,n,base])=>{let v=(cfg[k]||'').trim();if(!v)return '';
  if(!/^https?:\/\//i.test(v))v=/\.com\//i.test(v)?'https://'+v:base+encodeURIComponent(v.replace(/^@/,''));
  return `<a href="${esc(v)}" target="_blank" rel="noopener">${n}</a>`}).join('');

const LINKS=[['#/','Home'],['#/cars','Cars'],['#/about','About us'],['#/contact','Contact']];
function shell(html,on){
  const links=l=>l.map(([h,n])=>`<a href="${h}" ${on===h?'aria-current="page"':''}>${n}</a>`).join('');
  return `<header><div class="wrap bar"><a href="#/" aria-label="S Fagge Motors home">${logo()}</a>
    <nav aria-label="Main">${links(LINKS)}</nav>
    <a class="btn dark top-call" href="${tel(cfg.phone)}">${esc(cfg.phone)}</a>
    <button class="burger" data-menu aria-expanded="false" aria-controls="sheet" aria-label="Open menu">${icon('menu')}</button></div></header>
  <div class="sheet" id="sheet"><div class="wrap bar">${logo()}<button class="burger" data-shut aria-label="Close menu">${icon('close')}</button></div>
    <nav class="wrap" aria-label="Menu">${links(LINKS)}<a class="btn red" href="${tel(cfg.phone)}">Call ${esc(cfg.phone)}</a></nav></div>
  <main>${html}</main>
  <footer><div class="wrap"><div class="cols"><div>${logo()}<p>${esc(cfg.address)}</p></div>
    <p>${links(LINKS.slice(1,3))}</p>
    <p><a href="${tel(cfg.phone)}">${esc(cfg.phone)}</a><a href="${wa('Hello S Fagge Motors')}" target="_blank" rel="noopener">WhatsApp</a></p>${socials()?`<p>${socials()}</p>`:''}</div>
    <p class="fine">© ${new Date().getFullYear()} S Fagge Motors</p></div></footer>
  <div class="tray" aria-live="polite"></div>
  <a class="fab" href="${wa('Hello S Fagge Motors')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${WA}</a>`;
}
const tray=()=>{const t=$('.tray');if(t)t.innerHTML=cmp.length?`<a class="btn red" href="#/compare">Compare ${cmp.length} cars</a>`:''};

/* home hero */
const SLIDES=[['ls','Lexus LS 500h'],['gle','Mercedes-AMG GLE 53'],['rav4','Toyota RAV4 Hybrid'],['dmax','Isuzu D-Max']];
let slide=0, timer;
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function go(n){
  const all=$$('.slide');if(!all.length)return;slide=(n+all.length)%all.length;
  all.forEach((x,i)=>x.classList.toggle('on',i===slide));
  $$('[data-slide]').forEach((x,i)=>x.setAttribute('aria-pressed',i===slide));
  clearTimeout(timer);if(!still())timer=setTimeout(()=>go(slide+1),6000);
}
const hero=()=>`<section class="hero"><div class="frame">
  ${SLIDES.map(([k,l],i)=>`<img class="slide ${i?'':'on'}" src="${PHOTOS[k][0][0]}" alt="${l}" ${i?'':'fetchpriority="high"'}>`).join('')}
  <div class="wrap words"><h1>Your next car is waiting in Fagge.</h1>
    <p>Cars for sale at S Fagge Motors, Abdullahi Bayero Road, Kano.</p>
    <div class="row"><a class="btn red" href="#/cars">Browse cars</a><a class="btn glass" href="${wa('Hello S Fagge Motors')}" target="_blank" rel="noopener">${WA}Chat on WhatsApp</a></div>
    <div class="picks">${SLIDES.map(([k,l],i)=>`<button data-slide="${i}" aria-pressed="${!i}" aria-label="Show ${l}"><i></i></button>`).join('')}</div></div></div>
  <div class="wrap"><form class="finder" data-form="find"><label>Brand<select name="make">${opts(makes(),'','Any brand')}</select></label>
    <label>Type of car<select name="type"><option value="">Any type</option>${TYPES.map(t=>`<option value="${t}">${t==='Minivan'?'Family van':t}</option>`).join('')}</select></label>
    <button class="btn red">Show cars</button></form></div></section>`;

const request=()=>`<form class="box" data-form="enquiry"><h3>Tell us the car you want</h3>
  <label>Your name<input name="name" required autocomplete="name"></label>
  <label>Phone number<input name="phone" type="tel" required autocomplete="tel"></label>
  <label>Car you are looking for<input name="wanted" required placeholder="For example, Camry 2014"></label>
  <label>Budget or other details<textarea name="info" rows="3"></textarea></label>
  <button class="btn red">Send on WhatsApp</button></form>`;
const find=()=>`<section class="find"><div class="wrap two">
  <div class="reveal"><h2>Visit us in Fagge</h2><p class="lead place">${icon('pin')}<span>${esc(cfg.address)}</span></p>
    <div class="row"><a class="btn dark" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('S Fagge Motors, '+cfg.address)}">${icon('pin')}Open in Google Maps</a><a class="btn line" href="${tel(cfg.phone)}">Call before you come</a></div></div>
  <iframe title="Map of Abdullahi Bayero Road, Fagge, Kano" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(cfg.address)}&z=15&output=embed"></iframe></div></section>`;

const head=(h,p)=>`<section class="pagehead"><div class="wrap"><h1>${h}</h1>${p?`<p ${p[0]==='#'?'id="count" aria-live="polite"':''}>${p[0]==='#'?'':p}</p>`:''}</div></section>`;
const brands=()=>`<section class="brands"><div class="wrap"><h2 class="reveal">Shop by brand</h2><div class="marks">${[...new Set(cars.filter(c=>!c.sold).map(c=>c.make))].sort().map(m=>`<button data-make="${esc(m)}"><strong>${esc(m)}</strong><span>${cars.filter(c=>c.make===m&&!c.sold).length} in stock</span></button>`).join('')}</div></div></section>`;
const QA=[['How much are the cars?','Where a price is not shown, send us a WhatsApp message about the car and ask.'],
  ['Can I see the car before paying?','Yes. Come to Abdullahi Bayero Road in Fagge, check the car, drive it and look at its papers.'],
  ['What if I do not see the car I want?','Send us the make, year and your budget with the form on this page.'],
  ['Is the car still available?','Cars can sell at any time, so message us before you travel.']];
const faq=()=>`<section class="faq"><div class="wrap two"><h2 class="reveal">Questions people ask</h2><div>${QA.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
const STOCK=[['Brand new','New cars that no one has owned before.'],['Foreign used','Tokunbo cars, used abroad before coming into Nigeria.'],['Fairly used','Cars that have already been used here in Nigeria.']];
const aboutBlock=()=>`<section class="about"><div class="wrap">
  <div class="reveal"><h2>About us</h2>
  <p class="big-text">S Fagge Motors is a car dealership on Abdullahi Bayero Road in Fagge, Kano. We sell brand new, foreign used and fairly used cars.</p>
  <p class="lead">Whether it is your first car, a family car or a pickup for work, come and see it for yourself. Drive it, check its papers and pay only when you are satisfied.</p></div>
  <ul class="conds">${STOCK.map(([t,d])=>`<li class="reveal"><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul>
  <dl class="facts reveal"><div><dt>Where we are</dt><dd>Abdullahi Bayero Road, Fagge</dd></div><div><dt>Phone and WhatsApp</dt><dd><a href="${tel(cfg.phone)}">${esc(cfg.phone)}</a></dd></div></dl></div></section>`;
const ceo=()=>`<section class="ceo"><div class="wrap"><div class="boss reveal">
  <div class="arch">${cfg.ceoPhoto?`<img src="${esc(cfg.ceoPhoto)}" alt="${esc(cfg.ceo||'Chief Executive Officer')}">`:'<span aria-hidden="true">SF</span><small>Photo coming soon</small>'}</div>
  <div class="who"><h2>Meet our CEO</h2><p class="name">${esc(cfg.ceo||'Name coming soon')}</p><p class="role">Chief Executive Officer, S Fagge Motors</p>
    ${cfg.ceoMsg?`<blockquote>${esc(cfg.ceoMsg)}</blockquote>`:''}
    <div class="row"><a class="btn green" href="${wa('Hello S Fagge Motors, I would like to speak with the CEO')}" target="_blank" rel="noopener">${WA}Send a message</a><a class="btn glass" href="${tel(cfg.phone)}">${icon('phone')}Call the office</a></div></div></div></div></section>`;
const steps=()=>`<section class="how"><div class="wrap"><h2 class="reveal">The road to your next car</h2><ol class="route"><i aria-hidden="true"></i>
  <li class="reveal"><h3>Pick a car</h3><p>Look through the photos and details here.</p></li>
  <li class="reveal"><h3>Message us</h3><p>Ask on WhatsApp if it is available and what it costs.</p></li>
  <li class="reveal"><h3>Inspect it</h3><p>Come to Fagge. Check the car, drive it and check its papers.</p></li>
  <li class="reveal"><h3>Pay and drive</h3><p>Pay only when you are satisfied.</p></li></ol></div></section>`;
const enquiry=()=>`<section class="ask"><div class="wrap two"><div class="reveal"><h2>Can't find your car?</h2><p class="lead">Tell us the car you have in mind and your budget. We will reply on WhatsApp.</p><a class="big" href="${tel(cfg.phone)}">${esc(cfg.phone)}</a></div><div class="reveal">${request()}</div></div></section>`;
const aboutPage=()=>`${head('About S Fagge Motors','Brand new, foreign used and fairly used cars in Fagge, Kano.')}${aboutBlock()}${ceo()}${steps()}${find()}`;
function home(){
  const stock=cars.filter(c=>!c.sold);
  return `${hero()}
  <section class="floor"><div class="wrap"><div class="head reveal"><h2>Cars in stock</h2></div>${grid([...stock.slice(0,2),...cars.filter(c=>c.sold).slice(0,1),...stock.slice(2)].slice(0,3))}<p class="all"><a class="btn dark" href="#/cars">View all cars</a></p></div></section>
  <section><div class="wrap"><h2 class="reveal">Shop by type</h2><div class="kinds">${TYPES.filter(t=>cars.some(c=>c.type===t)).map(t=>{const c=[...cars].reverse().find(x=>x.type===t&&x.photos[0]);return `<button class="kind reveal" data-type="${t}">${c?pic(c):''}<strong>${PLURAL[t]}</strong><span>${stock.filter(x=>x.type===t).length} in stock</span></button>`}).join('')}</div></div></section>
  ${brands()}${aboutBlock()}${steps()}${faq()}${enquiry()}${find()}`;
}
const way=(cls,ic,h,p,href,out)=>`<a class="way ${cls}" href="${href}" ${out?'target="_blank" rel="noopener"':''}><i>${ic}</i><h2>${h}</h2><p>${p}</p></a>`;
const contact=()=>`${head('Talk to us','Choose the easiest way for you.')}
  <section class="ways"><div class="wrap">${way('wa',WA,'WhatsApp','Ask about any car',wa('Hello S Fagge Motors'),1)}${way('',icon('phone'),'Call',esc(cfg.phone),tel(cfg.phone))}${way('',icon('pin'),'Visit',esc(cfg.address),'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('S Fagge Motors, '+cfg.address),1)}</div></section>
  ${socials()?`<div class="wrap social"><p>Follow us</p>${socials()}</div>`:''}
  ${enquiry()}${find()}`;

const opts=(a,v,all)=>(all?`<option value="">${all}</option>`:'')+a.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('');
const listing=()=>`${head('Our cars','#')}
  <section class="floor"><div class="wrap">
    <input class="search" data-f="q" type="search" value="${esc(F.q)}" placeholder="Search, for example Corolla" aria-label="Search cars">
    <div class="chips" role="group" aria-label="Type of car">${[['','All'],...TYPES.filter(t=>t===F.type||cars.some(c=>c.type===t)).map(t=>[t,PLURAL[t]])].map(([v,n])=>`<button data-chip="${v}" aria-pressed="${F.type===v}">${n}</button>`).join('')}</div>
    <div class="filters"><label>Brand<select data-f="make">${opts(makes(),F.make,'All brands')}</select></label>
    <label>Sort by<select data-f="sort"><option value="new">Newest year</option><option value="low" ${F.sort==='low'?'selected':''}>Lowest price</option><option value="high" ${F.sort==='high'?'selected':''}>Highest price</option></select></label></div>
    <div id="results"></div></div></section>`;
function results(){
  const q=F.q.trim().toLowerCase();
  const l=cars.filter(c=>(!F.make||c.make===F.make)&&(!F.type||c.type===F.type)&&title(c).toLowerCase().includes(q))
    .sort((a,b)=>a.sold-b.sold||(F.sort==='low'?(+a.price||1e12)-(+b.price||1e12):F.sort==='high'?b.price-a.price:b.year-a.year));
  $('#results').innerHTML=grid(l);reveal();$('#count').textContent=`${l.length} ${l.length===1?'car':'cars'} shown`;tray();
}
function detail(id){
  const c=car(id);
  if(!c)return `<section><div class="wrap empty"><h3>This car is no longer listed</h3><a class="btn dark" href="#/cars">See other cars</a></div></section>`;
  const specs=[['cal','Year',c.year],['gear','Gearbox',c.gear],['fuel','Fuel',c.fuel],['engine','Engine',c.engine],['car','Type',c.type==='Minivan'?'Family van':c.type],['check','Condition',c.cond],['road','Mileage',+c.km?Number(c.km).toLocaleString()+' km':''],['drop','Colour',c.color]];
  const more=cars.filter(x=>x.id!==id&&!x.sold).slice(0,3);
  return `<section class="viewer"><div class="wrap">
      <a class="back" href="${esc(tab0)}">← Back</a>
      <div class="gallery"><div class="track" tabindex="0" aria-label="Photos, swipe to see more">${(c.photos.length?c.photos:['']).map((_,i)=>`<figure>${c.photos[i]?`<button class="zoom" data-zoom="${i}" aria-label="View photo ${i+1} full screen">${pic(c,i,!i)}</button>`:pic(c,i,!i)}</figure>`).join('')}</div>
      ${c.photos.length>1?`<div class="thumbs">${c.photos.map((p,i)=>`<button data-thumb="${i}" aria-pressed="${!i}" aria-label="Photo ${i+1}"><img src="${esc(p)}" alt=""></button>`).join('')}</div>`:''}</div>
      <div class="title"><div>${state(c)}<h1>${esc(c.make)} ${esc(c.model)}</h1><p>${esc(c.note)}</p></div>${c.sold?'':`<strong class="price">${naira(c.price)}${eg(c)}</strong>`}</div></div></section>
    <section class="detail"><div class="wrap two"><div>
      <h2>Car details</h2><ul class="specs">${specs.map(([i,k,v])=>`<li><span>${k}</span><b>${esc(v&&v!=='Ask us'?v:'Ask us')}</b></li>`).join('')}</ul></div>
      <div><div class="box"><h3>${c.sold?'This one is sold. Ask for a similar car.':'Interested in this car?'}</h3>
        <a class="btn green" href="${ask(c)}" target="_blank" rel="noopener">${WA}Ask on WhatsApp</a><a class="btn line" href="${tel(cfg.phone)}">${icon('phone')}Call ${esc(cfg.phone)}</a>
        <p class="place">${icon('pin')}<span>${esc(cfg.address)}</span></p><button class="link share" data-share="${c.id}">Share this car</button></div>
      ${c.sold?'':`<form class="box" data-form="visit" data-car="${c.id}"><h3>Book a viewing</h3><label>Your name<input name="name" required autocomplete="name"></label><label>Phone number<input name="phone" type="tel" required autocomplete="tel"></label><label>Day<input name="day" type="date" required></label><button class="btn red">Send on WhatsApp</button></form>`}</div></div></section>
    <div class="buybar"><p><b>${esc(c.model)}</b><span>${c.sold?'Sold':naira(c.price)}${c.sample&&!c.sold?' (sample)':''}</span></p><a class="btn green" href="${ask(c)}" target="_blank" rel="noopener">${WA}WhatsApp</a><a class="btn line round" href="${tel(cfg.phone)}" aria-label="Call">${icon('phone')}</a></div>
    ${more.length?`<section class="floor"><div class="wrap"><h2>More cars</h2>${grid(more)}</div></section>`:''}
    ${c.credits?`<p class="wrap credit">Photos: Wikimedia Commons ${c.credits.map((u,i)=>`<a href="${u}" target="_blank" rel="noopener">${i+1}</a>`).join(' ')}</p>`:''}`;
}
function compare(){
  const l=cmp.map(car).filter(Boolean);
  if(!l.length)return `<section><div class="wrap empty"><h3>Pick cars to compare</h3><p>Tap Compare on up to three cars.</p><a class="btn dark" href="#/cars">See cars</a></div></section>`;
  const row=(n,f)=>`<tr><th scope="row">${n}</th>${l.map(c=>`<td>${f(c)}</td>`).join('')}</tr>`;
  return `<section><div class="wrap"><div class="head"><h2>Compare</h2><button class="btn line" data-clear>Clear</button></div><div class="scroll"><table>${row('Car',c=>`<a href="#/car/${c.id}">${pic(c)}<b>${esc(title(c))}</b></a>`)}${row('Price',c=>naira(c.price))}${row('Type',c=>esc(c.type))}${row('Engine',c=>esc(c.engine||'Ask us'))}${row('Gearbox',c=>esc(c.gear))}${row('Fuel',c=>esc(c.fuel))}</table></div></div></section>`;
}

/* ---------- staff dashboard ---------- */
const login=()=>`<div class="login"><form class="box" data-form="login">${logo()}<div><h1>Welcome back</h1><p>Sign in to manage your cars.</p></div>
  <label>Email<input type="email" name="email" required autocomplete="username"></label>
  <label>Password<input type="password" name="pw" required minlength="4" autocomplete="current-password"></label>
  <button class="btn red">Sign in</button><a href="#/">Back to website</a></form></div>`;
const money=n=>n>=1e9?'₦'+(n/1e9).toFixed(1)+'bn':n?'₦'+(n/1e6).toFixed(1)+'m':'None yet';
const bars=(title,list)=>{const max=Math.max(1,...list.map(x=>x[1]));return `<div class="panel"><h2>${title}</h2>${list.map(([n,v])=>`<div class="bar-row"><span>${n}</span><i><b style="width:${v/max*100}%"></b></i><em>${v}</em></div>`).join('')}</div>`};
const lead=(l,n)=>`<article class="lead-card ${l.done?'done':''}"><div class="who-row"><i aria-hidden="true">${esc(String(l.name).trim().charAt(0).toUpperCase()||'?')}</i><div><b>${esc(l.name)}</b><small>${esc(l.phone)}</small></div><span class="tag">${l.done?'Followed up':'Waiting'}</span></div>
  <p>${esc(l.text)}</p><small>${esc(l.at)}</small><div class="row"><a class="btn sm green" href="https://wa.me/${intl(l.phone).slice(1)}" target="_blank" rel="noopener">${WA}Reply</a><a class="btn sm line" href="${tel(l.phone)}">Call</a><button class="btn sm line" data-done="${n}">${l.done?'Mark waiting':'Mark followed up'}</button><button class="btn sm danger" data-del-lead="${n}">Delete</button></div></article>`;
const none='<div class="panel quiet"><h2>No enquiries yet</h2><p>Requests sent from this device will show here.</p></div>';
function admin(p){
  if(!inside)return login();
  const tab=p[1]||'overview', fresh=leads.filter(l=>!l.done).length, stock=cars.filter(c=>!c.sold);
  const top=(t,sub,btn=true)=>`<div class="adm-top"><div><h1>${t}</h1><p>${sub}</p></div>${btn?'<a class="btn red" href="#/admin/new">Add a car</a>':''}</div>`;
  let h='';
  if(tab==='overview'){
    const hr=new Date().getHours(), value=stock.reduce((t,c)=>t+ +c.price,0);
    const stat=(cls,n,v,to,note='')=>`<a class="stat ${cls}" href="#/admin/${to}"><span>${n}</span><strong>${v}</strong><small>${note}</small></a>`;
    h=`${top(hr<12?'Good morning':hr<17?'Good afternoon':'Good evening',new Date().toLocaleDateString('en-NG',{weekday:'long',day:'numeric',month:'long'}))}
    <div class="stats">${stat('a','Cars for sale',stock.length,'cars')}${stat('b','Enquiries waiting',fresh,'enquiries')}${stat('','Cars sold',cars.length-stock.length,'cars')}${stat('','Listed value',money(value),'cars',stock.some(c=>c.sample)?'Includes sample prices':'')}</div>
    <div class="panels">${bars('Cars by type',TYPES.map(t=>[t==='Minivan'?'Family van':t,stock.filter(c=>c.type===t).length]))}${bars('Cars by brand',[...new Set(stock.map(c=>c.make))].map(m=>[esc(m),stock.filter(c=>c.make===m).length]).sort((a,b)=>b[1]-a[1]))}</div>
    <h2 class="sub-h">Latest enquiries</h2><div class="cards">${leads.slice(0,3).map(lead).join('')||none}</div>`;
  }
  if(tab==='cars')h=`${top('Cars',`${stock.length} for sale, ${cars.length-stock.length} sold`)}<input class="search" type="search" data-aq placeholder="Search your cars" aria-label="Search your cars">
    <div class="cards">${cars.map(c=>`<article class="stock" data-name="${esc(title(c).toLowerCase())}"><div class="shot">${pic(c)}<span class="tag ${c.sold?'sold':''}">${c.sold?'Sold':'For sale'}</span></div>
      <div class="body"><h3>${esc(c.make)} ${esc(c.model)}</h3><p>${c.year}, ${naira(c.price)}${c.sample?' (sample)':''}</p>
      <div class="row"><a class="btn sm dark" href="#/admin/edit/${c.id}">Edit</a><button class="btn sm line" data-sold="${c.id}">${c.sold?'Mark available':'Mark sold'}</button><button class="btn sm danger" data-del="${c.id}">Delete</button></div></div></article>`).join('')||'<p>No cars yet.</p>'}</div>`;
  if(tab==='new'||tab==='edit'){
    const c=car(p[2])||{make:'',model:'',year:2016,price:'',type:'Sedan',cond:'',km:'',gear:'Automatic',fuel:'Petrol',engine:'',color:'',photos:[],note:''};
    photos=[...c.photos];
    const i=(n,l,t='text',x='')=>`<label>${l}<input name="${n}" type="${t}" value="${esc(c[n]||'')}" ${x}></label>`;
    const s=(n,l,a,all)=>`<label>${l}<select name="${n}">${opts(a,c[n],all)}</select></label>`;
    h=`${top(c.id?'Edit car':'Add a car',c.id?esc(title(c)):'Fill in what you know. You can add the rest later.',false)}<form data-form="car" data-car="${c.id||''}">
      <fieldset class="panel fields"><legend>The car</legend>${i('make','Brand','text','required list="brands"')}<datalist id="brands">${makes().map(m=>`<option value="${esc(m)}">`).join('')}</datalist>${i('model','Model','text','required')}${i('year','Year','number','required min="1990" max="'+(new Date().getFullYear()+1)+'"')}${s('type','Type',TYPES)}${i('price','Price in naira','number','min="0" placeholder="Blank shows Ask for price"')}${s('cond','Condition',CONDS,'Not stated')}</fieldset>
      <fieldset class="panel fields"><legend>Details</legend>${i('km','Mileage (km)','number','min="0"')}${s('gear','Gearbox',['Automatic','Manual'])}${s('fuel','Fuel',['Petrol','Diesel','Hybrid'])}${i('engine','Engine')}${i('color','Colour')}<label class="full">Short note<textarea name="note" rows="3">${esc(c.note)}</textarea></label></fieldset>
      <fieldset class="panel"><legend>Photos</legend><label class="drop">Choose up to 5 photos<input type="file" accept="image/*" multiple id="up"></label><div class="thumbs" id="prev"></div></fieldset>
      <div class="row"><button class="btn red">Save car</button><a class="btn line" href="#/admin/cars">Cancel</a></div></form>`;
  }
  if(tab==='enquiries')h=`${top('Enquiries',fresh?`${fresh} waiting for a reply`:'Nothing waiting',false)}<div class="cards">${leads.map(lead).join('')||none}</div>`;
  if(tab==='settings'){
    const f=(k,l,x='')=>`<label class="${x}">${l}<input name="${k}" value="${esc(cfg[k]||'')}" ${k==='ceo'?'':'required'}></label>`;
    h=`${top('Settings','Your contact details, social media and CEO',false)}<form data-form="cfg">
      <fieldset class="panel fields"><legend>Contact</legend>${f('phone','Phone number')}${f('wa','WhatsApp number, starting 234')}${f('address','Address','full')}</fieldset>
      <fieldset class="panel fields"><legend>Social media</legend>${SOCIAL.map(([k,n])=>`<label>${n}<input name="${k}" value="${esc(cfg[k]||'')}" placeholder="Link or username"></label>`).join('')}<p class="full">Leave a box empty and it will not show on the website.</p></fieldset>
      <fieldset class="panel fields"><legend>CEO</legend>${f('ceo','CEO name')}<label>CEO photo<input type="file" accept="image/*" id="ceoUp"></label><label class="full">Message from the CEO<textarea name="ceoMsg" rows="3">${esc(cfg.ceoMsg||'')}</textarea></label></fieldset>
      <div class="row"><button class="btn red">Save changes</button></div></form>`;
  }
  const at=tab==='new'||tab==='edit'?'cars':tab;
  return `<div class="adm"><aside>${logo()}<nav aria-label="Dashboard">${[['overview','Overview'],['cars','Cars'],['enquiries','Enquiries'],['settings','Settings']].map(([k,n])=>`<a href="#/admin/${k}" ${at===k?'aria-current="page"':''}>${n}${k==='enquiries'&&fresh?`<b>${fresh}</b>`:''}</a>`).join('')}</nav><a class="view" href="#/">View website</a></aside><main>${h}</main></div>`;
}

/* ---------- behaviour ---------- */
const thumbs=()=>{const e=$('#prev');if(e)e.innerHTML=photos.map((p,i)=>`<button type="button" data-rm="${i}" aria-label="Remove photo ${i+1}"><img src="${esc(p)}" alt=""></button>`).join('')};
const shrink=file=>new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,1000/im.width),cv=document.createElement('canvas');cv.width=im.width*k;cv.height=im.height*k;cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(u);ok(cv.toDataURL('image/jpeg',.75))};im.onerror=no;im.src=u});
function toast(t){$$('.toast').forEach(x=>x.remove());const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2800)}
const persist=()=>{if(!store.set('cars',cars))toast('Storage is full. Use fewer photos.')};
function render(keep){
  document.body.classList.remove('lock');
  const p=location.hash.slice(2).split('/'), r=p[0];
  if(r==='admin')$('#app').innerHTML=admin(p);
  else{
    const pages={'':home,cars:listing,car:()=>detail(p[1]),compare,contact,about:aboutPage};
    $('#app').innerHTML=shell((pages[r]||home)(),'#/'+(pages[r]?r:''));
  }
  if(keep!==true)scrollTo(0,0);
  if(r==='cars')results();
  thumbs();tray();reveal();clearTimeout(timer);if($('.hero'))go(0);onScroll();
}
function viewer(n){
  const c=car(location.hash.split('/')[2]);if(!c)return;
  const v=document.createElement('dialog');v.className='light';v.setAttribute('aria-label','Photos of '+title(c));
  const show=i=>{n=(i+c.photos.length)%c.photos.length;v.querySelector('img').src=c.photos[n];v.querySelector('p').textContent=`${n+1} of ${c.photos.length}`};
  v.innerHTML=`<img alt="${esc(title(c))}"><p></p><div><button value="prev">Previous</button><button value="shut">Close</button><button value="next">Next</button></div>`;
  v.addEventListener('click',e=>{e.stopPropagation();const k=e.target.value;if(k==='shut')v.close();if(k==='prev')show(n-1);if(k==='next')show(n+1)});
  v.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1)});
  let x=0;v.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
  v.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)show(n+(d<0?1:-1))});
  v.addEventListener('close',()=>v.remove());document.body.append(v);show(n);v.showModal();
}
async function share(c){
  const data={title:title(c)+' at S Fagge Motors',url:location.href};
  try{if(navigator.share)return await navigator.share(data);await navigator.clipboard.writeText(data.url);toast('Link copied')}catch(e){if(e.name!=='AbortError')toast('Copy the link from your address bar')}
}
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.sheet.open'))$('[data-shut]').click()});
document.addEventListener('click',e=>{if(e.target.closest('.sheet a')){$('.sheet').classList.remove('open');document.body.classList.remove('lock')}});
addEventListener('hashchange',e=>{const old=new URL(e.oldURL).hash;if(!old.startsWith('#/car/'))tab0=old||'#/';$('.light')?.close();document.startViewTransition&&!still()?document.startViewTransition(()=>render()):render()});
document.addEventListener('scroll',e=>{const t=e.target;if(!t.classList?.contains('track'))return;const i=Math.round(t.scrollLeft/t.clientWidth);$$('.viewer .thumbs button').forEach((x,n)=>x.setAttribute('aria-pressed',n===i))},true);
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.slide!==undefined)go(+d.slide);
  if(d.make){F={q:'',make:d.make,type:'',sort:'new'};location.hash='#/cars'}
  if(d.zoom!==undefined)viewer(+d.zoom);
  if(d.share)share(car(d.share));
  if('menu' in d||'shut' in d){const o='menu' in d;$('.sheet').classList.toggle('open',o);document.body.classList.toggle('lock',o);$('[data-menu]').setAttribute('aria-expanded',o);(o?$('[data-shut]'):$('[data-menu]')).focus({preventScroll:true})}
  if(d.type){F={q:'',make:'',type:d.type,sort:'new'};location.hash='#/cars'}
  if(d.chip!==undefined){F.type=d.chip;$$('[data-chip]').forEach(x=>x.setAttribute('aria-pressed',x===b));results()}
  if(d.cmp){if(cmp.includes(d.cmp))cmp=cmp.filter(x=>x!==d.cmp);else if(cmp.length<3)cmp.push(d.cmp);else return toast('You can compare three cars at a time');$$(`[data-cmp="${d.cmp}"]`).forEach(x=>x.textContent=cmp.includes(d.cmp)?'Added':'Compare');tray()}
  if('clear' in d){cmp=[];render(true)}
  if(d.thumb!==undefined){const t=$('.track');t.scrollTo({left:+d.thumb*t.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
  if(d.rm!==undefined){photos.splice(+d.rm,1);thumbs()}
  if(d.sold){const c=car(d.sold);c.sold=!c.sold;persist();render(true)}
  if(d.del&&confirm('Delete this car?')){cars=cars.filter(c=>c.id!==d.del);cmp=cmp.filter(x=>x!==d.del);persist();render(true)}
  if(d.delLead!==undefined&&confirm('Delete this enquiry?')){leads.splice(+d.delLead,1);store.set('leads',leads);render(true)}
  if(d.done!==undefined){leads[+d.done].done=!leads[+d.done].done;store.set('leads',leads);render(true)}
});
document.addEventListener('input',e=>{if('aq' in e.target.dataset){const q=e.target.value.trim().toLowerCase();$$('.stock').forEach(x=>x.hidden=!x.dataset.name.includes(q));return}const f=e.target.dataset.f;if(f){F[f]=e.target.value;results()}});
document.addEventListener('change',async e=>{if(e.target.id==='ceoUp'&&e.target.files[0]){try{cfg={...cfg,ceoPhoto:await shrink(e.target.files[0])};toast(store.set('cfg',cfg)?'CEO photo saved':'Storage is full')}catch{toast('That file is not a photo we can read')}return}
  if(e.target.id!=='up')return;for(const f of e.target.files){if(photos.length>=5){toast('Five photos is the limit');break}try{photos.push(await shrink(f))}catch{toast('That file is not a photo we can read')}}e.target.value='';thumbs()});
document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f)),k=f.dataset.form;
  if(k==='login'){inside=true;return render()}
  if(k==='find'){F={q:'',make:v.make,type:v.type,sort:'new'};location.hash='#/cars';return}
  if(k==='visit'||k==='enquiry'){
    const text=k==='visit'?`I would like to view the ${title(car(f.dataset.car))} on ${v.day}.`:`I am looking for: ${v.wanted}. ${v.info}`;
    leads.unshift({name:v.name,phone:v.phone,text,at:new Date().toLocaleString('en-NG'),done:false});store.set('leads',leads);
    open(wa(`Hello S Fagge Motors, my name is ${v.name} (${v.phone}). ${text}`),'_blank','noopener');f.reset();return toast('Opening WhatsApp')}
  if(k==='car'){
    const id=f.dataset.car,old=car(id)||{id:'c'+Date.now(),sold:false};
    const n={...old,...v,year:+v.year,price:+v.price,km:+v.km,photos:[...photos]};
    delete n.sample;
    if(String(photos)!==String(old.photos))delete n.credits;
    cars=id?cars.map(c=>c.id===id?n:c):[n,...cars];persist();location.hash='#/admin/cars';return toast('Car saved')}
  if(k==='cfg'){v.wa=v.wa.replace(/\D/g,'');cfg={...cfg,...v};store.set('cfg',cfg);toast('Changes saved')}
});
let io;
function reveal(){
  const e=$$('.reveal:not(.in)');
  if(!('IntersectionObserver' in window))return e.forEach(x=>x.classList.add('in'));
  io??=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.01});
  e.forEach(x=>io.observe(x));
}
const onScroll=()=>{
  $('header')?.classList.toggle('solid',scrollY>30||!$('.hero,.pagehead,.viewer'));
  const rt=$('.route');if(rt){const r=rt.getBoundingClientRect();rt.style.setProperty('--f',Math.max(0,Math.min(1,(innerHeight*.7-r.top)/r.height)).toFixed(3))}
};
addEventListener('scroll',onScroll,{passive:true});
render();
