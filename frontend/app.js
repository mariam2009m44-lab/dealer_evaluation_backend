(() => {
 const $=id=>document.getElementById(id);
 const C=(u,a,l)=>({author:a,license:l,url:u});
 const CAT={
  Headphones:{ar:"سماعات",icon:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2zM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/>'},
  Laptop:{ar:"لابتوب",icon:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>'},
  Mouse:{ar:"ماوس",icon:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4"/>'},
  Printer:{ar:"طابعات",icon:'<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><rect x="7" y="14" width="10" height="7"/>'}
 };
 const svg=(p,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
 // Real products. Photos: Wikimedia Commons (free licenses). No prices are stored: each store link opens that store's live results.
 const PRODUCTS=[
  {id:"airpods-max",cat:"Headphones",brand:"Apple",name:"AirPods Max",img:"airpods-max.jpg",
   links:{amazon:"https://www.amazon.eg/-/en/dp/B0DGHBMRBD",noon:"https://www.noon.com/egypt-en/airpods-max-usb-c-orange/N70108369V/p/"},
   desc:"سماعات أوفر إير لاسلكية بعزل ضوضاء فعّال وصوت مكاني.",specs:["عزل ضوضاء نشط","شريحة Apple H1","بطارية حتى 20 ساعة","اتصال Bluetooth 5.0"],
   credit:C("https://commons.wikimedia.org/wiki/File:Apple_AirPods_Max_2.jpg","SimonWaldherr","CC BY-SA 4.0")},
  {id:"bose-qc35",cat:"Headphones",brand:"Bose",name:"QuietComfort 35 II",img:"bose-qc35.jpg",
   links:{amazon:"https://www.amazon.eg/-/en/dp/B0756GB78C",noon:"https://www.noon.com/egypt-en/quietcomfort-35-series-ii-wireless-headphones-black/N12900365A/p/"},
   desc:"سماعات لاسلكية مريحة بعزل ضوضاء من بوز ودعم المساعد الصوتي.",specs:["عزل ضوضاء بثلاث مستويات","بطارية حتى 20 ساعة","ميكروفونات للمكالمات","Bluetooth + NFC"],
   credit:C("https://commons.wikimedia.org/wiki/File:Bose_QuietComfort_35_II_Wireless_Headphones.jpg","Carsonjp21","CC BY-SA 4.0")},
  {id:"airpods-pro-2",cat:"Headphones",brand:"Apple",name:"AirPods Pro 2",img:"airpods-pro-2.jpg",
   links:{amazon:"https://www.amazon.eg/-/en/dp/B0CHXDW3SX",noon:"https://www.noon.com/egypt-en/airpods-pro-2/N53437240A/p/"},
   desc:"سماعات إيربودز بعزل ضوضاء نشط أقوى مرتين وصوت مكاني مخصص وعلبة شحن MagSafe.",specs:["عزل ضوضاء نشط","شريحة Apple H2","مقاومة للعرق والماء IP54","شحن USB-C وMagSafe"],
   credit:C("https://commons.wikimedia.org/wiki/File:AirPods_Pro_(2nd_generation).jpg","Hajoon0102","CC BY-SA 4.0")},
  {id:"jbl-live-650btnc",cat:"Headphones",brand:"JBL",name:"Live 650BTNC",img:"jbl-live-650btnc.jpg",
   links:{noon:"https://www.noon.com/egypt-en/live-650btnc-wireless-over-ear-headphones-blue/N31275732A/p/"},
   desc:"سماعات أوفر إير لاسلكية بعزل ضوضاء نشط وصوت JBL القوي وبطارية تدوم طويلاً.",specs:["عزل ضوضاء نشط","بطارية حتى 30 ساعة","صوت JBL Signature","دعم المساعد الصوتي"],
   credit:C("https://commons.wikimedia.org/wiki/File:JBL_LIVE_650_BTNC_(Over-Ear_Noise_Cancelling_Headphone)._(51127342181).jpg","MIKI Yoshihito","CC BY 2.0")},
  {id:"macbook-air-m1",cat:"Laptop",brand:"Apple",name:"MacBook Air M1",img:"macbook-air-m1.jpg",
   links:{amazon:"https://www.amazon.eg/-/en/dp/B08N5LNQCX",noon:"https://www.noon.com/egypt-en/macbook-air-mgnd3-13-inch-display-apple-m1-chip-with-8-core-processor-and-7-core-graphics-8gb-unified-memory-256gb-ssd-english-keyboard-international-version-gold/N42284106A/p/"},
   desc:"لابتوب رفيع وخفيف بمعالج M1 وبطارية تدوم يوم كامل.",specs:["معالج Apple M1","شاشة Retina 13.3 بوصة","ذاكرة 8GB / تخزين 256GB","بطارية حتى 18 ساعة"],
   credit:C("https://commons.wikimedia.org/wiki/File:MacBook_M1.jpg","Wilfredor","CC0")},
  {id:"dell-xps",cat:"Laptop",brand:"Dell",name:"XPS 13",img:"dell-xps.jpg",pos:"left center",
   links:{amazon:"https://www.amazon.eg/-/en/dp/B08HX94GP8",noon:"https://www.noon.com/egypt-en/xps-13/N52365202A/p/",jumia:"https://www.jumia.com.eg/ar/dell-pre-owned-xps13-9310-core-i7-1185g7-ram-16gb-ram-hard-512gb-ssd-intel-iris-r-xe-up-to-8gb-gray-grade-a-windows.-134271868.html"},
   desc:"لابتوب ويندوز فاخر بشاشة بحواف رفيعة وأداء ممتاز للعمل والدراسة.",specs:["شاشة InfinityEdge","معالج Intel Core","تخزين SSD سريع","هيكل ألمنيوم خفيف"],
   credit:C("https://commons.wikimedia.org/wiki/File:DELL_XPS_13_and_15_(37080596413).jpg","Tinh tế Photo","CC0")},
  {id:"lenovo-ideapad-3",cat:"Laptop",brand:"Lenovo",name:"IdeaPad 3",img:"lenovo-ideapad-3.jpg",
   links:{amazon:"https://www.amazon.eg/-/en/dp/B0CNDDH39C",noon:"https://www.noon.com/egypt-en/ideapad-3/N70179980V/p/",jumia:"https://www.jumia.com.eg/lenovo-ideapad-3-15itl6-intelr-coretm-i3-1115g4-ram-4gb-1tb-hdd-gpu-integrated-intelr-uhd-15.6-fhd-abyss-blue-dos-51355605.html"},
   desc:"لابتوب عملي بشاشة 15.6 بوصة وأداء موثوق للشغل والمذاكرة اليومية.",specs:["شاشة 15.6 بوصة FHD","معالج Intel Core","تخزين SSD سريع","تصميم نحيف وخفيف"],
   credit:C("https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_3_20240401_121836.jpg","Nasenber3","CC BY-SA 4.0")},
  {id:"mx-master-3s",cat:"Mouse",brand:"Logitech",name:"MX Master 3S",img:"mx-master-3s.jpg",
   links:{amazon:"https://www.amazon.eg/-/en/dp/B0BS9VVQPD",noon:"https://www.noon.com/egypt-en/mx-master-3s/N70019497V/p/",jumia:"https://www.jumia.com.eg/logitech-mx-master-3s-wireless-performance-mouse-with-ultra-fast-scrolling-graphite-134862596.html"},
   desc:"ماوس لاسلكي مريح للمحترفين بعجلة MagSpeed صامتة ودقة 8000 DPI.",specs:["مستشعر 8000 DPI","نقرات صامتة","شحن USB-C","اتصال بـ 3 أجهزة"],
   credit:C("https://commons.wikimedia.org/wiki/File:Logitech_MX_Master_3S_HS03.jpg","Hayden Schiff","CC BY 4.0")},
  {id:"magic-mouse",cat:"Mouse",brand:"Apple",name:"Magic Mouse",img:"magic-mouse.jpg",
   links:{amazon:"https://www.amazon.eg/-/en/dp/B09V4LZS9S",noon:"https://www.noon.com/egypt-en/magic-mouse/N11410426A/p/",jumia:"https://www.jumia.com.eg/apple-magic-mouse-multi-touch-surface-black-134172747.html"},
   desc:"ماوس أبل بسطح لمس متعدد الإيماءات وتصميم أنيق.",specs:["سطح Multi-Touch","بطارية قابلة للشحن","Bluetooth","تصميم ألمنيوم"],
   credit:C("https://commons.wikimedia.org/wiki/File:Magic_Mouse.jpg","Yutaka Tsutano","CC BY 2.0")},
  {id:"razer-deathadder",cat:"Mouse",brand:"Razer",name:"DeathAdder Elite",img:"razer-deathadder.jpg",
   links:{amazon:"https://www.amazon.eg/-/en/dp/B075H9F4PK",noon:"https://www.noon.com/egypt-en/deathadder-elite-gaming-mouse-black-green/N40855928A/p/"},
   desc:"ماوس ألعاب سلكي بتصميم مريح للكف ومستشعر عالي الدقة.",specs:["مستشعر 16000 DPI","7 أزرار قابلة للبرمجة","إضاءة RGB","اتصال سلكي"],
   credit:C("https://commons.wikimedia.org/wiki/File:Razer_DeathAdder_Elite-front_oblique-ar_16to10-fs_PNr%C2%B00465.jpg","D-Kuru","CC BY-SA 3.0 AT")},
  {id:"logitech-g502-hero",cat:"Mouse",brand:"Logitech",name:"G502 HERO",img:"logitech-g502-hero.jpg",
   links:{amazon:"https://www.amazon.eg/-/en/dp/B07GBZ4Q68",noon:"https://www.noon.com/egypt-en/g502-hero-high-performance-wired-gaming-mouse-hero-25k-sensor-25-600-dpi-rgb-adjustable-weights-11-programmable-buttons-on-board-memory-pc-and-mac/N21961435A/p/",jumia:"https://www.jumia.com.eg/logitech-g502-hero-high-performance-gaming-mouse-usb-ewr2-910-005471-black-135383404.html"},
   desc:"ماوس ألعاب أسطوري بمستشعر HERO 25K وأزرار قابلة للبرمجة وأوزان قابلة للتعديل.",specs:["مستشعر HERO 25K","11 زر قابل للبرمجة","أوزان قابلة للتعديل","إضاءة RGB"],
   credit:C("https://commons.wikimedia.org/wiki/File:Logitech_G502_Hero.jpg","Panthermail","CC BY-SA 4.0")},
  {id:"hp-laserjet-1020",cat:"Printer",brand:"HP",name:"LaserJet 1020",img:"hp-laserjet-1020.jpg",
   desc:"طابعة ليزر أبيض وأسود صغيرة وسريعة للمنزل والمكتب.",specs:["طباعة ليزر أسود وأبيض","حتى 14 صفحة/دقيقة","دقة 600 dpi","اتصال USB"],
   credit:C("https://commons.wikimedia.org/wiki/File:HP_LaserJet_1020_printer.jpg","Joydeep","CC BY-SA 3.0")}
 ];
 const PHOTO=p=>"./assets/photos/"+p.img;
 const DEMO_PRODUCTS=["Headphones","Laptop","Mouse","Printer"];
 // Mirrors products_list/products.json and dealer_details/utils/dealers.json exactly (course sample data, shown on About only)
 const DEMO_PRICES={
  Headphones:[{key:"Binglee",value:"$30"},{key:"DXC Electronics",value:"$20"},{key:"Bobay",value:"$20"}],
  Laptop:[{key:"Tech City",value:"$850"},{key:"Ez PC",value:"$1000"},{key:"GH Computers",value:"$1500"}],
  Mouse:[{key:"DXC Electronics",value:"$20"},{key:"Tech City",value:"$20"}],
  Printer:[{key:"Binglee",value:"$75"},{key:"DXC Electronics",value:"$85"},{key:"Bobay",value:"$80"},{key:"GH Computers",value:"$95"}]
 };
 // Real stores. Each product carries verified direct product-page links where they exist (p.links); otherwise the link opens the store's own search for the product. Affiliate settings come from window.AFFILIATE (index.html).
 const AFF=window.AFFILIATE||{};
 const STORES=[
  {id:"amazon",name:"Amazon.eg",color:"#232f3e",sub:"أمازون مصر",url:q=>"https://www.amazon.eg/s?k="+encodeURIComponent(q)},
  {id:"noon",name:"Noon",color:"#feee00",fg:"#111",sub:"نون مصر",url:q=>"https://www.noon.com/egypt-en/search/?q="+encodeURIComponent(q)},
  {id:"jumia",name:"Jumia",color:"#f68b1e",sub:"جوميا مصر",url:q=>"https://www.jumia.com.eg/catalog/?q="+encodeURIComponent(q).replace(/%20/g,"+")}
 ];
 function storeLink(st,p){
  let u=(p.links&&p.links[st.id])||st.url(p.brand+" "+p.name);const c=AFF[st.id]||{};
  if(st.id==="amazon"&&c.tag)u+="&tag="+encodeURIComponent(c.tag);
  if(c.wrap&&c.wrap.includes("{url}"))u=c.wrap.replace("{url}",encodeURIComponent(u));
  return u;
 }
 const AFFL='rel="sponsored nofollow noopener" target="_blank"';

 // ---- price layer (swappable provider) ----
 // Prices are NEVER invented or scraped. Two legitimate sources only:
 //  1) ./prices.json : prices a person entered/verified by hand, or fed by an approved API/feed later. Each entry needs price, date (YYYY-MM-DD) and source.
 //  2) the visitor's own entries (saved only in this browser).
 // To switch to an approved API later, replace PriceLayer.load() so it fills PriceLayer.data in the same shape.
 const fmt=n=>new Intl.NumberFormat("en-US").format(n)+" ج.م";
 const PriceLayer={data:{},updated:null,user:{},
  async load(){
   try{this.user=JSON.parse(localStorage.getItem("pricescope-user-prices")||"{}")||{}}catch{this.user={}}
   try{
    const r=await fetch("./prices.json",{cache:"no-cache"});if(!r.ok)throw Error("HTTP "+r.status);
    const j=await r.json();this.updated=/^\d{4}-\d{2}-\d{2}$/.test(j.updated||"")?j.updated:null;
    for(const [pid,m] of Object.entries(j.prices||{}))for(const [sid,e] of Object.entries(m||{})){
     if(e&&Number(e.price)>0&&/^\d{4}-\d{2}-\d{2}$/.test(e.date||"")&&e.source)(this.data[pid]=this.data[pid]||{})[sid]={price:Number(e.price),date:e.date,source:String(e.source),kind:"curated"};
    }
   }catch{}
  },
  get(pid,sid){const u=this.user[pid]&&this.user[pid][sid];if(u)return{price:u.price,date:u.date,kind:"user"};return(this.data[pid]&&this.data[pid][sid])||null},
  setUser(pid,sid,price){if(!(price>0)||price>1e8)return false;(this.user[pid]=this.user[pid]||{})[sid]={price:Math.round(price),date:new Date().toISOString().slice(0,10)};this.save();return true},
  clearUser(pid,sid){if(this.user[pid]){delete this.user[pid][sid];this.save()}},
  save(){try{localStorage.setItem("pricescope-user-prices",JSON.stringify(this.user))}catch{}},
  all(pid){return STORES.map(st=>({st,e:this.get(pid,st.id)}))},
  best(pid){const l=this.all(pid).filter(x=>x.e);if(!l.length)return null;return l.reduce((a,b)=>b.e.price<a.e.price?b:a)},
  max(pid){const l=this.all(pid).filter(x=>x.e);return l.length?Math.max(...l.map(x=>x.e.price)):0}
 };
 const priceLabel=e=>e.kind==="user"?"السعر اللي أضفته · <bdi>"+e.date+"</bdi>":"سعر إرشادي · آخر تحديث <bdi>"+e.date+"</bdi>";
 const apiPoints=window.API_POINTS||{products:"",pricing:""};
 const base={
  products:(localStorage.getItem("pricescope-products-url")??apiPoints.products??"").trim().replace(/\/+$/,""),
  pricing:(localStorage.getItem("pricescope-pricing-url")??apiPoints.pricing??"").trim().replace(/\/+$/,"")
 };
 const state={cats:[...DEMO_PRODUCTS],priceCache:{},livePricing:{},live:false,cat:"",q:"",sort:"featured"};
 const pn=s=>{const n=parseFloat(String(s).replace(/[^0-9.]/g,""));return isNaN(n)?Infinity:n};
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 async function getJson(u){const r=await fetch(u,{headers:{Accept:"application/json"}});if(!r.ok)throw Error("HTTP "+r.status);return r.json()}

 // ---- data ----
 async function loadCatalogue(){
  try{
   const j=await getJson((base.products||"")+"/products");
   const l=Array.isArray(j.products)?j.products:[];if(!l.length)throw Error("empty");
   state.cats=l;state.live=true;
   $("status-label").textContent="الخدمات متصلة";$("status-dot").className="online";
   $("product-service-state").textContent="متصلة";$("product-service-state").className="state good";
  }catch{
   state.live=false;$("status-label").textContent="وضع تجريبي";$("status-dot").className="offline";
   $("product-service-state").textContent="وضع تجريبي";$("product-service-state").className="state";
  }
 }
 async function loadPrices(cat){
  if(state.priceCache[cat])return state.priceCache[cat];
  try{
   if(!base.pricing)throw Error("no url");
   const d=await getJson(base.pricing+"/allprice/"+encodeURIComponent(cat));
   if(!Array.isArray(d.prices)||!d.prices.length)throw Error("none");
   state.priceCache[cat]=d.prices.map(x=>({...x}));state.livePricing[cat]=true;
   $("pricing-service-state").textContent="متصلة";$("pricing-service-state").className="state good";
  }catch{state.priceCache[cat]=(DEMO_PRICES[cat]||[]).map(x=>({...x}));state.livePricing[cat]=false}
  return state.priceCache[cat];
 }
 const visible=()=>PRODUCTS.filter(p=>state.cats.includes(p.cat));


 // ---- cards ----
 // Real store logos: local files in ./assets/logos (sources + licences in CREDITS.md).
 const STORE_LOGO={amazon:"./assets/logos/amazon.svg",noon:"./assets/logos/noon.svg",jumia:"./assets/logos/jumia.png"};
 const logo=st=>`<span class="dlogo"><img src="${STORE_LOGO[st.id]}" alt="${esc(st.name)}" width="60" height="15" decoding="async"></span>`;
 function card(p){
  const a=document.createElement("a");a.className="card rv";a.href="#/product/"+p.id;const bp=PriceLayer.best(p.id);
  a.innerHTML=`<div class="card-img"><img src="${PHOTO(p)}" alt="${esc(p.brand+" "+p.name)}" loading="lazy" style="object-position:${p.pos||"center"}"></div>
  <div class="card-body"><span class="brand-tag">${esc(p.brand)}</span><h3>${esc(p.name)}</h3>
  <div class="price-line"><small>${esc(CAT[p.cat].ar)}</small></div>${bp?`<div class="card-best"><small>أرخص سعر</small><b>${fmt(bp.e.price)}</b><em>${esc(bp.st.name)}</em></div>`:""}
  <span class="stores">متوفر في ${STORES.length} متاجر</span></div>`;
  return a;
 }
 function fillGrid(el,list){el.innerHTML="";list.forEach(p=>el.append(card(p)))}
 function filtered(){
  const q=state.q.trim().toLowerCase();
  let l=visible().filter(p=>(!state.cat||p.cat===state.cat)&&(!q||(p.brand+" "+p.name+" "+CAT[p.cat].ar+" "+p.cat).toLowerCase().includes(q)));
  if(state.sort==="name")l.sort((a,b)=>(a.brand+a.name).localeCompare(b.brand+b.name));
  return l;
 }
 function renderHome(){
  const v=visible();
  $("hero-cats").innerHTML=state.cats.filter(c=>CAT[c]).map(c=>`<a href="#/category/${c}">${svg(CAT[c].icon,18)}<span>${CAT[c].ar}</span></a>`).join("");
  countUp($("stat-products"),v.length);countUp($("stat-stores"),STORES.length);countUp($("stat-offers"),v.length*STORES.length);
  fillGrid($("home-grid"),v);
  $("home-stores").innerHTML=STORES.map(st=>`<div class="hs">${logo(st)}<b>${st.name}</b><small>${st.sub}</small></div>`).join("");
 }
 function renderList(){
  $("cat-chips").innerHTML=`<button class="chip${state.cat?"":" on"}" data-c="">الكل</button>`+state.cats.filter(c=>CAT[c]).map(c=>`<button class="chip${state.cat===c?" on":""}" data-c="${c}">${svg(CAT[c].icon,16)}${CAT[c].ar}</button>`).join("");
  document.querySelectorAll("#cat-chips .chip").forEach(b=>b.onclick=()=>{location.hash=b.dataset.c?"#/category/"+b.dataset.c:"#/products"});
  const l=filtered();
  $("list-title").textContent=state.q?`نتائج البحث عن "${state.q}"`:(state.cat?CAT[state.cat].ar:"كل المنتجات");
  $("list-count").textContent=l.length+" منتج";
  fillGrid($("list-grid"),l);reveal();$("no-results").classList.toggle("hidden",l.length>0);
 }
 $("sort-select").onchange=e=>{state.sort=e.target.value;renderList()};
 $("top-search").onsubmit=e=>{e.preventDefault();state.q=$("search-input").value;state.cat="";if(location.hash==="#/products")route();else location.hash="#/products"};
 $("search-input").addEventListener("input",e=>{if(!e.target.value&&state.q){state.q="";if(/^#\/products|^#\/category/.test(location.hash))renderList()}});

 // ---- product ----

 function storeRows(el,p){
  const best=PriceLayer.best(p.id),mx=PriceLayer.max(p.id);
  el.innerHTML=STORES.map((st,i)=>{
   const e=PriceLayer.get(p.id,st.id),isBest=best&&best.st.id===st.id&&PriceLayer.all(p.id).filter(x=>x.e).length>0;
   let mid;
   if(e){
    const diff=best&&!isBest?e.price-best.e.price:0;
    mid=`<div class="o-pricebox"><div class="o-top"><b>${fmt(e.price)}</b>${isBest?'<span class="best-tag">الأرخص</span>':""}${diff?`<span class="diff">+${fmt(diff)}</span>`:""}</div>
     <div class="bar-track"><i class="${isBest?"good":""}" style="--w:${Math.max(18,Math.round(e.price/mx*100))}%"></i></div>
     <small>${priceLabel(e)}${e.kind==="user"?` · <button class="mini" data-clear="${st.id}">مسح</button>`:""}</small></div>`;
   }else{
    mid=`<form class="price-form" data-sid="${st.id}"><label class="sr" for="pi-${st.id}">السعر في ${st.name}</label><input id="pi-${st.id}" type="number" inputmode="numeric" min="1" step="1" placeholder="ضيف السعر اللي شفته (ج.م)"><button class="btn ghost sm" type="submit">حفظ</button></form><small class="o-hint">لسه مفيش سعر مسجّل لهذا المتجر</small>`;
   }
   return `<div class="offer rv${isBest?" best":""}"><div class="o-store">${logo(st)}<div><b>${st.name}</b><small>${st.sub} · متجر معروف</small></div></div>
   <div class="o-mid">${mid}</div>
   <a class="btn ${isBest||(!best&&i===0)?"primary":"ghost"} sm shine" href="${esc(storeLink(st,p))}" ${AFFL}>افتح في ${st.name}</a></div>`}).join("");
  const bs=el.querySelectorAll(".bar-track i");requestAnimationFrame(()=>bs.forEach(b=>b.classList.add("grow")));
  reveal(el);
 }
 function bestBox(p){
  const best=PriceLayer.best(p.id),mx=PriceLayer.max(p.id);
  const all=PriceLayer.all(p.id).filter(x=>x.e);
  if(best){
   const save=mx-best.e.price;
   $("best-small").textContent="أرخص سعر مسجّل";
   $("best-main").innerHTML=`${fmt(best.e.price)} <span class="at">في ${esc(best.st.name)}</span>${all.length>1&&save>0?`<span class="save">توفّر ${fmt(save)}</span>`:""}`;
   $("best-visit").href=storeLink(best.st,p);$("best-visit").textContent="اطلب من "+best.st.name;
  }else{
   $("best-small").textContent="اشتري من";
   $("best-main").textContent="متاجر مصر المعروفة";
   const st=STORES[0];$("best-visit").href=storeLink(st,p);$("best-visit").textContent="اطلب من "+st.name;
  }
  $("price-meta").textContent=PriceLayer.updated?"آخر تحديث لقاعدة الأسعار: "+PriceLayer.updated+" · الأسعار إرشادية وبتتغير":"الأسعار إرشادية وبتتغير. ضيف السعر اللي شايفه في المتجر وهنطلعلك الأرخص.";
 }
 let curPid=null;
 function refreshProduct(){const p=PRODUCTS.find(x=>x.id===curPid);if(!p)return;storeRows($("offer-rows"),p);bestBox(p)}
 $("offer-rows").addEventListener("submit",e=>{const f=e.target.closest(".price-form");if(!f)return;e.preventDefault();
  const v=parseFloat(f.querySelector("input").value);if(!PriceLayer.setUser(curPid,f.dataset.sid,v)){f.querySelector("input").classList.add("bad");return}refreshProduct();toast("اتسجّل السعر وحدّثنا المقارنة")});
 $("offer-rows").addEventListener("click",e=>{const b=e.target.closest("[data-clear]");if(!b)return;PriceLayer.clearUser(curPid,b.dataset.clear);refreshProduct()});
 async function showProduct(id){
  const p=PRODUCTS.find(x=>x.id===id);if(!p){location.hash="#/products";return}
  document.title=p.brand+" "+p.name+" | PriceScope";$("add-cart").dataset.id=p.id;$("order-now").dataset.id=p.id;
  $("crumb-cat").textContent=CAT[p.cat].ar;$("crumb-cat").href="#/category/"+p.cat;$("crumb-name").textContent=p.brand+" "+p.name;
  $("product-img").src=PHOTO(p);$("product-img").alt=p.brand+" "+p.name;
  $("product-credit").innerHTML=`صورة: <a href="${p.credit.url}" target="_blank" rel="noopener">${esc(p.credit.author)}</a> · ${esc(p.credit.license)}`;
  $("product-brand").textContent=p.brand;$("product-title").textContent=p.name;
  $("product-desc").textContent=p.desc;
  $("product-specs").innerHTML=p.specs.map(s=>`<li>${esc(s)}</li>`).join("");
  curPid=p.id;refreshProduct();
  fillGrid($("related-grid"),visible().filter(x=>x.cat===p.cat&&x.id!==p.id).concat(visible().filter(x=>x.cat!==p.cat)).slice(0,4));
 }

 // ---- compare (two products side by side) ----
 function fillSel(sel,val){sel.innerHTML="";visible().forEach(p=>{const o=document.createElement("option");o.value=p.id;o.textContent=p.brand+" "+p.name;sel.append(o)});sel.value=val}
 function col(p){return `<td><div class="cmp-prod"><img src="${PHOTO(p)}" alt="${esc(p.name)}"><span class="brand-tag">${esc(p.brand)}</span><h3>${esc(p.name)}</h3></div></td>`}
 function renderCompare(a,b){
  const list=visible();const A=list.find(x=>x.id===a)||list[0];
  let B=list.find(x=>x.id===b)||list.find(x=>x.cat===A.cat&&x.id!==A.id)||list.find(x=>x.id!==A.id)||A;
  fillSel($("compare-a"),A.id);fillSel($("compare-b"),B.id);
  const n=Math.max(A.specs.length,B.specs.length);let rows="";
  for(let i=0;i<n;i++)rows+=`<tr><th>${i?"":"المواصفات"}</th><td>${esc(A.specs[i]||"")}</td><td>${esc(B.specs[i]||"")}</td></tr>`;
  const bp=p=>{const b=PriceLayer.best(p.id);return b?`<div class="cmp-best"><b>${fmt(b.e.price)}</b><small>${esc(b.st.name)}</small></div>`:'<small class="muted">لسه مفيش سعر مسجّل</small>'};
  const ba=PriceLayer.best(A.id),bb=PriceLayer.best(B.id);
  const win=ba&&bb?(ba.e.price<bb.e.price?"A":ba.e.price>bb.e.price?"B":""):"";
  const buy=p=>STORES.map(st=>`<a class="btn ghost sm" href="${esc(storeLink(st,p))}" ${AFFL}>${st.name}</a>`).join(" ");
  $("compare-wrap").innerHTML=`<table class="table cmp"><thead><tr><th></th>${col(A)}${col(B)}</tr></thead><tbody><tr class="price-row"><th>أرخص سعر</th><td class="${win==="A"?"win":""}">${bp(A)}${win==="A"?'<span class="best-tag">الأوفر</span>':""}</td><td class="${win==="B"?"win":""}">${bp(B)}${win==="B"?'<span class="best-tag">الأوفر</span>':""}</td></tr><tr><th>الفئة</th><td>${CAT[A.cat].ar}</td><td>${CAT[B.cat].ar}</td></tr>${rows}<tr><th>اطلب من</th><td><div class="buy">${buy(A)}</div></td><td><div class="buy">${buy(B)}</div></td></tr></tbody></table>`;
 }
 $("compare-a").onchange=()=>{location.hash="#/compare/"+$("compare-a").value+"/"+$("compare-b").value};
 $("compare-b").onchange=()=>{location.hash="#/compare/"+$("compare-a").value+"/"+$("compare-b").value};

 // ---- about / settings ----
 async function renderApiCats(){
  const el=$("api-cats");el.innerHTML="";
  for(const c of state.cats){
   const rows=[...(await loadPrices(c))].sort((x,y)=>pn(x.value)-pn(y.value));
   const d=document.createElement("div");d.className="api-cat";
   d.innerHTML=`<h4>${esc(CAT[c]?CAT[c].ar:c)} <small>${state.livePricing[c]?"API مباشر":"عينة تجريبية"}</small></h4>`+rows.map(r=>`<div><span>${esc(r.key)}</span><b dir="ltr">${esc(r.value)}</b></div>`).join("");
   el.append(d);
  }
 }

 // ---- motion helpers (respect reduced motion) ----
 const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(!RM)document.documentElement.classList.add("anim");
 const io=(!RM&&"IntersectionObserver" in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.06}):null;
 function reveal(root){(root||document).querySelectorAll(".rv:not(.in)").forEach((el,i)=>{if(!io){el.classList.add("in");return}el.style.setProperty("--d",(i%6)*70+"ms");io.observe(el)})}
 function countUp(el,to){if(RM||to<2){el.textContent=to;return}const t0=performance.now(),D=900;const f=t=>{const k=Math.min(1,(t-t0)/D);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
 let toastT;function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("show"),2200)}
 if(!RM&&matchMedia("(hover:hover)").matches){
  document.addEventListener("pointermove",e=>{const c=e.target.closest&&e.target.closest(".card");if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty("--ry",(x*7).toFixed(2)+"deg");c.style.setProperty("--rx",(-y*7).toFixed(2)+"deg")});
  document.addEventListener("pointerout",e=>{const c=e.target.closest&&e.target.closest(".card");if(c&&!c.contains(e.relatedTarget)){c.style.setProperty("--ry","0deg");c.style.setProperty("--rx","0deg")}});
 }

 // ---- cart + order flow (no payment: ends on the store's own product page) ----
 const Cart={items:[],step:1,choice:{},
  load(){try{this.items=JSON.parse(localStorage.getItem("pricescope-cart")||"[]").filter(x=>PRODUCTS.some(p=>p.id===x.id)&&x.qty>0)}catch{this.items=[]}},
  save(){try{localStorage.setItem("pricescope-cart",JSON.stringify(this.items))}catch{}this.badge()},
  add(id){const x=this.items.find(i=>i.id===id);if(x)x.qty=Math.min(9,x.qty+1);else this.items.push({id,qty:1});this.save()},
  count(){return this.items.reduce((a,b)=>a+b.qty,0)},
  badge(){const b=$("cart-count");b.textContent=this.count();b.classList.toggle("hidden",!this.count());b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump")}
 };
 const prod=id=>PRODUCTS.find(p=>p.id===id);
 function defStore(p){const b=PriceLayer.best(p.id);return b?b.st.id:"amazon"}
 function openDrawer(step){Cart.step=step||1;$("scrim").classList.remove("hidden");$("drawer").classList.add("open");$("drawer").setAttribute("aria-hidden","false");document.body.classList.add("noscroll");renderDrawer();$("drawer-close").focus()}
 function closeDrawer(){$("drawer").classList.remove("open");$("drawer").setAttribute("aria-hidden","true");$("scrim").classList.add("hidden");document.body.classList.remove("noscroll")}
 function renderDrawer(){
  const body=$("drawer-body"),foot=$("drawer-foot"),s=Cart.step;
  document.querySelectorAll("#stepper li").forEach((li,i)=>{li.classList.toggle("on",i+1===s);li.classList.toggle("done",i+1<s)});
  Cart.items.forEach(it=>{if(!Cart.choice[it.id])Cart.choice[it.id]=defStore(prod(it.id))});
  if(!Cart.items.length){body.innerHTML='<div class="empty-cart"><b>السلة فاضية</b><p>اختار منتج وأضفه عشان تبدأ الطلب.</p></div>';foot.innerHTML='<a class="btn primary" href="#/products" id="go-products">تصفح المنتجات</a>';return}
  if(s===1){
   body.innerHTML=Cart.items.map(it=>{const p=prod(it.id);return `<div class="ci"><img src="${PHOTO(p)}" alt=""><div class="ci-t"><b>${esc(p.brand+" "+p.name)}</b><small>${esc(CAT[p.cat].ar)}</small></div><div class="qty"><button data-q="-1" data-id="${p.id}" aria-label="أقل">−</button><span>${it.qty}</span><button data-q="1" data-id="${p.id}" aria-label="أكثر">+</button></div><button class="rm" data-rm="${p.id}" aria-label="حذف">×</button></div>`}).join("");
   foot.innerHTML='<button class="btn primary" data-go="2">التالي: اختيار المتجر</button>';
  }else if(s===2){
   let tot=0,known=0;
   body.innerHTML='<p class="small">اختار المتجر لكل منتج. الأرخص مسجّل عليه علامة.</p>'+Cart.items.map(it=>{const p=prod(it.id),b=PriceLayer.best(p.id);
    const opts=STORES.map(st=>{const e=PriceLayer.get(p.id,st.id),on=Cart.choice[p.id]===st.id;if(on&&e){tot+=e.price*it.qty;known++}
     return `<button class="opt${on?" on":""}" data-pick="${p.id}|${st.id}">${logo(st)}<span><b>${st.name}</b><small>${e?fmt(e.price):"السعر في المتجر"}</small></span>${b&&b.st.id===st.id?'<em class="best-tag">الأرخص</em>':""}</button>`}).join("");
    return `<div class="pick"><div class="pick-h"><img src="${PHOTO(p)}" alt=""><b>${esc(p.brand+" "+p.name)}</b><small>× ${it.qty}</small></div><div class="opts">${opts}</div></div>`}).join("")+
    (known?`<div class="total"><span>إجمالي تقريبي (للأسعار المسجّلة فقط)</span><b>${fmt(tot)}</b></div>`:"")+'<div class="note">السعر النهائي والتوصيل والخصومات بتظهر في المتجر وقت الدفع.</div>';
   foot.innerHTML='<button class="btn ghost" data-go="1">رجوع</button><button class="btn primary" data-go="3">التالي: تأكيد</button>';
  }else{
   const groups={};Cart.items.forEach(it=>{(groups[Cart.choice[it.id]]=groups[Cart.choice[it.id]]||[]).push(it)});
   body.innerHTML=Object.entries(groups).map(([sid,l])=>{const st=STORES.find(x=>x.id===sid);
    return `<div class="grp"><div class="grp-h">${logo(st)}<b>${st.name}</b></div>${l.map(it=>{const p=prod(it.id);return `<div class="gi"><span>${esc(p.brand+" "+p.name)} <small>× ${it.qty}</small></span><a class="btn primary sm shine" href="${esc(storeLink(st,p))}" ${AFFL}>كمّل في ${st.name}</a></div>`}).join("")}</div>`}).join("")+
    '<div class="note safe"><b>PriceScope مش بياخد فلوس ولا بيانات بطاقة.</b> الضغط على الزر بيفتح صفحة المنتج في المتجر وتكملي الشراء والدفع هناك. بعض الروابط روابط شراكة وقد نحصل على عمولة دون أي تكلفة إضافية عليك.</div>';
   foot.innerHTML='<button class="btn ghost" data-go="2">رجوع</button><button class="btn ghost" id="clear-cart">تفريغ السلة</button>';
  }
 }
 $("drawer").addEventListener("click",e=>{
  const t=e.target.closest("button,a");if(!t)return;
  if(t.dataset.go){Cart.step=+t.dataset.go;renderDrawer();$("drawer-body").scrollTop=0}
  else if(t.dataset.q){const it=Cart.items.find(i=>i.id===t.dataset.id);it.qty=Math.max(1,Math.min(9,it.qty+ +t.dataset.q));Cart.save();renderDrawer()}
  else if(t.dataset.rm){Cart.items=Cart.items.filter(i=>i.id!==t.dataset.rm);Cart.save();renderDrawer()}
  else if(t.dataset.pick){const [id,sid]=t.dataset.pick.split("|");Cart.choice[id]=sid;renderDrawer()}
  else if(t.id==="clear-cart"){Cart.items=[];Cart.choice={};Cart.save();Cart.step=1;renderDrawer()}
  else if(t.id==="go-products"){closeDrawer()}
 });
 $("drawer-close").onclick=closeDrawer;$("scrim").onclick=closeDrawer;
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDrawer()});
 $("cart-btn").onclick=()=>openDrawer(1);
 $("add-cart").onclick=e=>{Cart.add(e.currentTarget.dataset.id);toast("اتضاف للسلة")};
 $("order-now").onclick=e=>{const id=e.currentTarget.dataset.id;if(!Cart.items.some(i=>i.id===id))Cart.add(id);openDrawer(2)};
 Cart.load();Cart.badge();$("cart-count").classList.toggle("hidden",!Cart.count());

 // ---- router ----
 const VIEWS=["home","products","product","compare","about"];
 function showView(v){VIEWS.forEach(x=>$("view-"+x).classList.toggle("hidden",x!==v));
  const nav=v==="product"?"products":v;document.querySelectorAll(".nav a").forEach(a=>a.classList.toggle("active",a.dataset.nav===nav));window.scrollTo(0,0)}
 async function route(){
  const parts=(location.hash||"#/home").replace(/^#\//,"").split("/").map(decodeURIComponent);
  const page=parts[0]||"home";
  document.title="PriceScope | قارن الأسعار بذكاء";
  if(page==="product"&&parts[1]){showView("product");await showProduct(parts[1]);reveal();return}
  if(page==="compare"){showView("compare");renderCompare(parts[1],parts[2]);reveal();return}
  if(page==="category"&&parts[1]){state.cat=parts[1];state.q="";$("search-input").value="";showView("products");renderList();return}
  if(page==="products"){state.cat="";showView("products");renderList();return}
  if(page==="about"){showView("about");renderApiCats();return}
  showView("home");renderHome();reveal();
 }
 window.addEventListener("hashchange",route);
 (async()=>{await loadCatalogue();await PriceLayer.load();route();state.cats.forEach(c=>loadPrices(c))})();
})();
