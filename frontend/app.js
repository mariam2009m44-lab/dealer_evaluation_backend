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
 // Real products. Photos: Wikimedia Commons (free licenses). Store prices are demo values.
 const PRODUCTS=[
  {id:"airpods-max",cat:"Headphones",brand:"Apple",name:"AirPods Max",img:"airpods-max.jpg",rating:4.6,reviews:"18K",
   desc:"سماعات أوفر إير لاسلكية بعزل ضوضاء فعّال وصوت مكاني.",specs:["عزل ضوضاء نشط","شريحة Apple H1","بطارية حتى 20 ساعة","اتصال Bluetooth 5.0"],
   offers:[["Binglee",489],["DXC Electronics",529],["Bobay",499]],credit:C("https://commons.wikimedia.org/wiki/File:Apple_AirPods_Max_2.jpg","SimonWaldherr","CC BY-SA 4.0")},
  {id:"bose-qc35",cat:"Headphones",brand:"Bose",name:"QuietComfort 35 II",img:"bose-qc35.jpg",rating:4.7,reviews:"41K",
   desc:"سماعات لاسلكية مريحة بعزل ضوضاء من بوز ودعم المساعد الصوتي.",specs:["عزل ضوضاء بثلاث مستويات","بطارية حتى 20 ساعة","ميكروفونات للمكالمات","Bluetooth + NFC"],
   offers:[["Binglee",249],["DXC Electronics",229],["Bobay",239]],credit:C("https://commons.wikimedia.org/wiki/File:Bose_QuietComfort_35_II_Wireless_Headphones.jpg","Carsonjp21","CC BY-SA 4.0")},
  {id:"macbook-air-m1",cat:"Laptop",brand:"Apple",name:"MacBook Air M1",img:"macbook-air-m1.jpg",rating:4.8,reviews:"52K",
   desc:"لابتوب رفيع وخفيف بمعالج M1 وبطارية تدوم يوم كامل.",specs:["معالج Apple M1","شاشة Retina 13.3 بوصة","ذاكرة 8GB / تخزين 256GB","بطارية حتى 18 ساعة"],
   offers:[["Tech City",899],["Ez PC",969],["GH Computers",999]],credit:C("https://commons.wikimedia.org/wiki/File:MacBook_M1.jpg","Wilfredor","CC0")},
  {id:"dell-xps",cat:"Laptop",brand:"Dell",name:"XPS 13",img:"dell-xps.jpg",pos:"left center",rating:4.5,reviews:"23K",
   desc:"لابتوب ويندوز فاخر بشاشة بحواف رفيعة وأداء ممتاز للعمل والدراسة.",specs:["شاشة InfinityEdge","معالج Intel Core","تخزين SSD سريع","هيكل ألمنيوم خفيف"],
   offers:[["Tech City",1049],["Ez PC",1099],["GH Computers",1199]],credit:C("https://commons.wikimedia.org/wiki/File:DELL_XPS_13_and_15_(37080596413).jpg","Tinh tế Photo","CC0")},
  {id:"mx-master-3s",cat:"Mouse",brand:"Logitech",name:"MX Master 3S",img:"mx-master-3s.jpg",rating:4.8,reviews:"30K",
   desc:"ماوس لاسلكي مريح للمحترفين بعجلة MagSpeed صامتة ودقة 8000 DPI.",specs:["مستشعر 8000 DPI","نقرات صامتة","شحن USB-C","اتصال بـ 3 أجهزة"],
   offers:[["DXC Electronics",89],["Tech City",99]],credit:C("https://commons.wikimedia.org/wiki/File:Logitech_MX_Master_3S_HS03.jpg","Hayden Schiff","CC BY 4.0")},
  {id:"magic-mouse",cat:"Mouse",brand:"Apple",name:"Magic Mouse",img:"magic-mouse.jpg",rating:4.2,reviews:"14K",
   desc:"ماوس أبل بسطح لمس متعدد الإيماءات وتصميم أنيق.",specs:["سطح Multi-Touch","بطارية قابلة للشحن","Bluetooth","تصميم ألمنيوم"],
   offers:[["DXC Electronics",79],["Tech City",85]],credit:C("https://commons.wikimedia.org/wiki/File:Magic_Mouse.jpg","Yutaka Tsutano","CC BY 2.0")},
  {id:"razer-deathadder",cat:"Mouse",brand:"Razer",name:"DeathAdder Elite",img:"razer-deathadder.jpg",rating:4.5,reviews:"26K",
   desc:"ماوس ألعاب سلكي بتصميم مريح للكف ومستشعر عالي الدقة.",specs:["مستشعر 16000 DPI","7 أزرار قابلة للبرمجة","إضاءة RGB","اتصال سلكي"],
   offers:[["DXC Electronics",54],["Tech City",59]],credit:C("https://commons.wikimedia.org/wiki/File:Razer_DeathAdder_Elite-front_oblique-ar_16to10-fs_PNr%C2%B00465.jpg","D-Kuru","CC BY-SA 3.0 AT")},
  {id:"hp-laserjet-1020",cat:"Printer",brand:"HP",name:"LaserJet 1020",img:"hp-laserjet-1020.jpg",rating:4.4,reviews:"9K",
   desc:"طابعة ليزر أبيض وأسود صغيرة وسريعة للمنزل والمكتب.",specs:["طباعة ليزر أسود وأبيض","حتى 14 صفحة/دقيقة","دقة 600 dpi","اتصال USB"],
   offers:[["Binglee",119],["DXC Electronics",139],["Bobay",129],["GH Computers",149]],credit:C("https://commons.wikimedia.org/wiki/File:HP_LaserJet_1020_printer.jpg","Joydeep","CC BY-SA 3.0")}
 ];
 const PHOTO=p=>"./assets/photos/"+p.img;
 const DEMO_PRODUCTS=["Headphones","Laptop","Mouse","Printer"];
 // Mirrors products_list/products.json and dealer_details/utils/dealers.json exactly
 const DEMO_PRICES={
  Headphones:[{key:"Binglee",value:"$30"},{key:"DXC Electronics",value:"$20"},{key:"Bobay",value:"$20"}],
  Laptop:[{key:"Tech City",value:"$850"},{key:"Ez PC",value:"$1000"},{key:"GH Computers",value:"$1500"}],
  Mouse:[{key:"DXC Electronics",value:"$20"},{key:"Tech City",value:"$20"}],
  Printer:[{key:"Binglee",value:"$75"},{key:"DXC Electronics",value:"$85"},{key:"Bobay",value:"$80"},{key:"GH Computers",value:"$95"}]
 };
 const DEALER_COLORS={"Binglee":"#f59e0b","DXC Electronics":"#0ea5e9","Bobay":"#ef4444","Tech City":"#16a34a","Ez PC":"#8b5cf6","GH Computers":"#db2777"};
 const RATINGS={"Binglee":[4.7,"12K"],"DXC Electronics":[4.5,"8K"],"Bobay":[4.3,"6K"],"Tech City":[4.6,"9K"],"Ez PC":[4.2,"4K"],"GH Computers":[4.4,"7K"]};
 const apiPoints=window.API_POINTS||{products:"",pricing:""};
 const base={
  products:(localStorage.getItem("pricescope-products-url")??apiPoints.products??"").trim().replace(/\/+$/,""),
  pricing:(localStorage.getItem("pricescope-pricing-url")??apiPoints.pricing??"").trim().replace(/\/+$/,"")
 };
 const state={cats:[...DEMO_PRODUCTS],priceCache:{},livePricing:{},live:false,cat:"",q:"",sort:"featured"};
 const usd=n=>"$"+Number(n).toLocaleString("en-US");
 const pn=s=>{const n=parseFloat(String(s).replace(/[^0-9.]/g,""));return isNaN(n)?Infinity:n};
 const best=p=>Math.min(...p.offers.map(o=>o[1]));
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 const stars=r=>{const f=Math.round(r);return "★".repeat(f)+"☆".repeat(5-f)};
 const dc=d=>DEALER_COLORS[d]||"#64748b";
 const ro=d=>RATINGS[d]||[4.0,"1K"];
 const logo=d=>`<span class="dlogo" style="background:${dc(d)}">${esc((d||"D")[0].toUpperCase())}</span>`;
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
 function card(p){
  const a=document.createElement("a");a.className="card";a.href="#/product/"+p.id;
  a.innerHTML=`<div class="card-img"><img src="${PHOTO(p)}" alt="${esc(p.brand+" "+p.name)}" loading="lazy" style="object-position:${p.pos||"center"}"></div>
  <div class="card-body"><span class="brand-tag">${esc(p.brand)}</span><h3>${esc(p.name)}</h3>
  <div class="rate"><span class="stars">${stars(p.rating)}</span><b>${p.rating.toFixed(1)}</b><small dir="ltr">(${p.reviews})</small></div>
  <div class="price-line"><small>يبدأ من</small><b dir="ltr">${usd(best(p))}</b></div>
  <span class="stores">${p.offers.length} متاجر</span></div>`;
  return a;
 }
 function fillGrid(el,list){el.innerHTML="";list.forEach(p=>el.append(card(p)))}
 function filtered(){
  const q=state.q.trim().toLowerCase();
  let l=visible().filter(p=>(!state.cat||p.cat===state.cat)&&(!q||(p.brand+" "+p.name+" "+CAT[p.cat].ar+" "+p.cat).toLowerCase().includes(q)));
  if(state.sort==="low")l.sort((a,b)=>best(a)-best(b));else if(state.sort==="high")l.sort((a,b)=>best(b)-best(a));else l.sort((a,b)=>b.rating-a.rating);
  return l;
 }
 function renderHome(){
  const v=visible();
  $("hero-cats").innerHTML=state.cats.filter(c=>CAT[c]).map(c=>`<a href="#/category/${c}">${svg(CAT[c].icon,18)}<span>${CAT[c].ar}</span></a>`).join("");
  const stores=new Set();let offers=0;v.forEach(p=>p.offers.forEach(o=>{stores.add(o[0]);offers++}));
  $("stat-products").textContent=v.length;$("stat-stores").textContent=stores.size;$("stat-offers").textContent=offers;
  fillGrid($("home-grid"),[...v].sort((a,b)=>b.rating-a.rating).slice(0,8));
 }
 function renderList(){
  $("cat-chips").innerHTML=`<button class="chip${state.cat?"":" on"}" data-c="">الكل</button>`+state.cats.filter(c=>CAT[c]).map(c=>`<button class="chip${state.cat===c?" on":""}" data-c="${c}">${svg(CAT[c].icon,16)}${CAT[c].ar}</button>`).join("");
  document.querySelectorAll("#cat-chips .chip").forEach(b=>b.onclick=()=>{location.hash=b.dataset.c?"#/category/"+b.dataset.c:"#/products"});
  const l=filtered();
  $("list-title").textContent=state.q?`نتائج البحث عن "${state.q}"`:(state.cat?CAT[state.cat].ar:"كل المنتجات");
  $("list-count").textContent=l.length+" منتج";
  fillGrid($("list-grid"),l);$("no-results").classList.toggle("hidden",l.length>0);
 }
 $("sort-select").onchange=e=>{state.sort=e.target.value;renderList()};
 $("top-search").onsubmit=e=>{e.preventDefault();state.q=$("search-input").value;state.cat="";if(location.hash==="#/products")route();else location.hash="#/products"};
 $("search-input").addEventListener("input",e=>{if(!e.target.value&&state.q){state.q="";if(/^#\/products|^#\/category/.test(location.hash))renderList()}});

 // ---- product ----
 function offerRows(el,rows,key,val){
  el.innerHTML="";const low=Math.min(...rows.map(r=>val(r)));
  rows.forEach((r,i)=>{
   const d=key(r),price=val(r),[rt,cnt]=ro(d),isB=price===low;
   const row=document.createElement("div");row.className="offer"+(isB?" best":"");
   row.innerHTML=`<div class="o-store">${logo(d)}<div><b>${esc(d)}</b><small>موزع معتمد</small></div></div>
   <div class="o-rate"><span class="stars">${stars(rt)}</span> <small dir="ltr">${rt.toFixed(1)} (${cnt})</small></div>
   <div class="o-stock">متوفر</div>
   <div class="o-price"><b dir="ltr">${usd(price)}</b>${isB?'<span class="best-tag">أفضل سعر</span>':`<small dir="ltr">+${usd(price-low)}</small>`}</div>
   <button class="btn ${isB?"primary":"ghost"} sm" type="button">زيارة المتجر</button>`;
   row.querySelector("button").onclick=()=>{$("offers-chip").textContent="روابط المتاجر تجريبية في نسخة العرض"};
   el.append(row);
  });
 }
 function spark(p){
  const b=best(p),pts=[];let s=p.id.length*7;
  for(let i=0;i<12;i++){s=(s*9301+49297)%233280;pts.push(b*(1.12-0.12*(i/11)+(s/233280-0.5)*0.05))}
  pts[11]=b;const mx=Math.max(...pts),mn=Math.min(...pts),W=600,H=120;
  const xy=pts.map((v,i)=>[10+i*(W-20)/11,10+(H-20)*(1-(v-mn)/((mx-mn)||1))]);
  const path=xy.map((q,i)=>(i?"L":"M")+q[0].toFixed(1)+" "+q[1].toFixed(1)).join(" ");
  $("spark").innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${path} L${W-10} ${H} L10 ${H} Z" fill="rgba(37,99,235,.10)"/><path d="${path}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${xy[11][0]}" cy="${xy[11][1]}" r="4.5" fill="#2563eb"/></svg><div class="spark-l"><span>قبل 12 أسبوع</span><span>اليوم: <b dir="ltr">${usd(b)}</b></span></div>`;
 }
 async function showProduct(id){
  const p=PRODUCTS.find(x=>x.id===id);if(!p){location.hash="#/products";return}
  document.title=p.brand+" "+p.name+" | PriceScope";
  const sorted=[...p.offers].sort((a,b)=>a[1]-b[1]);
  $("crumb-cat").textContent=CAT[p.cat].ar;$("crumb-cat").href="#/category/"+p.cat;$("crumb-name").textContent=p.brand+" "+p.name;
  $("product-img").src=PHOTO(p);$("product-img").alt=p.brand+" "+p.name;
  $("product-credit").innerHTML=`صورة: <a href="${p.credit.url}" target="_blank" rel="noopener">${esc(p.credit.author)}</a> · ${esc(p.credit.license)}`;
  $("product-brand").textContent=p.brand;$("product-title").textContent=p.name;
  $("product-rate").innerHTML=`<span class="stars">${stars(p.rating)}</span><b>${p.rating.toFixed(1)}</b><small dir="ltr">(${p.reviews} تقييم)</small>`;
  $("product-desc").textContent=p.desc;
  $("best-price").textContent=usd(sorted[0][1]);$("best-store").textContent=sorted[0][0];
  $("best-visit").onclick=e=>{e.preventDefault();$("offers-chip").textContent="روابط المتاجر تجريبية في نسخة العرض";document.getElementById("offer-rows").scrollIntoView({behavior:"smooth",block:"center"})};
  $("product-specs").innerHTML=p.specs.map(s=>`<li>${esc(s)}</li>`).join("");
  $("offers-chip").textContent=sorted.length+" متاجر · أسعار تجريبية";
  offerRows($("offer-rows"),sorted,r=>r[0],r=>r[1]);
  spark(p);
  fillGrid($("related-grid"),visible().filter(x=>x.cat===p.cat&&x.id!==p.id).concat(visible().filter(x=>x.cat!==p.cat)).slice(0,4));
  
 }

 // ---- compare ----
 function fillCompareSelect(sel){const s=$("compare-product");s.innerHTML="";visible().forEach(p=>{const o=document.createElement("option");o.value=p.id;o.textContent=p.brand+" "+p.name;s.append(o)});if(sel)s.value=sel}
 function renderCompare(id,dealer){
  const p=PRODUCTS.find(x=>x.id===id)||visible()[0];if(!p)return;
  $("compare-product").value=p.id;
  const sorted=[...p.offers].sort((a,b)=>a[1]-b[1]);
  const f=$("dealer-filter");const prev=dealer!==undefined?dealer:f.value;
  f.innerHTML='<option value="">كل المتاجر</option>'+sorted.map(o=>`<option value="${esc(o[0])}">${esc(o[0])}</option>`).join("");
  f.value=sorted.some(o=>o[0]===prev)?prev:"";
  $("compare-card").innerHTML=`<img src="${PHOTO(p)}" alt="${esc(p.name)}"><div><span class="brand-tag">${esc(p.brand)}</span><h3>${esc(p.name)}</h3><div class="rate"><span class="stars">${stars(p.rating)}</span><b>${p.rating.toFixed(1)}</b></div></div><div class="cc-price"><small>أفضل سعر</small><b dir="ltr">${usd(sorted[0][1])}</b><span>${esc(sorted[0][0])}</span></div><a class="btn ghost" href="#/product/${p.id}">تفاصيل المنتج</a>`;
  const rows=f.value?sorted.filter(o=>o[0]===f.value):sorted,low=sorted[0][1];
  $("compare-tbody").innerHTML=rows.map(o=>{const [rt,c]=ro(o[0]);const isB=o[1]===low;
   return `<tr class="${isB?"best-row":""}"><td><div class="cell-store">${logo(o[0])}<span>${esc(o[0])}</span></div></td><td class="cell-price" dir="ltr">${usd(o[1])}${isB?' <span class="best-tag">أفضل سعر</span>':""}</td><td dir="ltr">${isB?"-":"+"+usd(o[1]-low)}</td><td><span class="good-dot">متوفر</span></td><td><span class="stars">★</span> <span dir="ltr">${rt.toFixed(1)} (${c})</span></td></tr>`}).join("");
 }
 $("compare-product").onchange=e=>{location.hash="#/compare/"+e.target.value};
 $("dealer-filter").onchange=()=>renderCompare($("compare-product").value);

 // ---- about / settings ----
 $("credits").innerHTML=PRODUCTS.map(p=>`<li>${esc(p.brand+" "+p.name)}: <a href="${p.credit.url}" target="_blank" rel="noopener">${esc(p.credit.author)}</a>, ${esc(p.credit.license)}</li>`).join("");
 async function renderApiCats(){
  const el=$("api-cats");el.innerHTML="";
  for(const c of state.cats){
   const rows=[...(await loadPrices(c))].sort((x,y)=>pn(x.value)-pn(y.value));
   const d=document.createElement("div");d.className="api-cat";
   d.innerHTML=`<h4>${esc(CAT[c]?CAT[c].ar:c)} <small>${state.livePricing[c]?"API مباشر":"عينة تجريبية"}</small></h4>`+rows.map(r=>`<div><span>${esc(r.key)}</span><b dir="ltr">${esc(r.value)}</b></div>`).join("");
   el.append(d);
  }
 }
 const toggleSettings=()=>{const el=$("connections"),show=el.classList.contains("hidden");el.classList.toggle("hidden",!show);if(show){$("products-url").value=base.products;$("pricing-url").value=base.pricing}};
 $("settings-toggle").onclick=toggleSettings;$("close-settings").onclick=toggleSettings;
 $("save-settings").onclick=()=>{localStorage.setItem("pricescope-products-url",$("products-url").value.trim().replace(/\/+$/,""));localStorage.setItem("pricescope-pricing-url",$("pricing-url").value.trim().replace(/\/+$/,""));location.hash="#/home";location.reload()};
 $("reset-settings").onclick=()=>{localStorage.removeItem("pricescope-products-url");localStorage.removeItem("pricescope-pricing-url");location.hash="#/home";location.reload()};

 // ---- router ----
 const VIEWS=["home","products","product","compare","about"];
 function showView(v){VIEWS.forEach(x=>$("view-"+x).classList.toggle("hidden",x!==v));
  const nav=v==="product"?"products":v;document.querySelectorAll(".nav a").forEach(a=>a.classList.toggle("active",a.dataset.nav===nav));window.scrollTo(0,0)}
 async function route(){
  const parts=(location.hash||"#/home").replace(/^#\//,"").split("/").map(decodeURIComponent);
  const page=parts[0]||"home";
  document.title="PriceScope | قارن الأسعار بذكاء";
  if(page==="product"&&parts[1]){showView("product");await showProduct(parts[1]);return}
  if(page==="compare"){showView("compare");fillCompareSelect();renderCompare(parts[1]||visible()[0].id);return}
  if(page==="category"&&parts[1]){state.cat=parts[1];state.q="";$("search-input").value="";showView("products");renderList();return}
  if(page==="products"){state.cat="";showView("products");renderList();return}
  if(page==="about"){showView("about");renderApiCats();return}
  showView("home");renderHome();
 }
 window.addEventListener("hashchange",route);
 (async()=>{await loadCatalogue();route();state.cats.forEach(c=>loadPrices(c))})();
})();
