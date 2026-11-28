(() => {
 const $=id=>document.getElementById(id);
 const ICONS={
  scale:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m7 7-3 6a3.5 3.5 0 0 0 6 0z"/><path d="m17 7-3 6a3.5 3.5 0 0 0 6 0z"/><path d="M8 21h8"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>'
 };

 // Demo fallback mirrors the real backend sample data exactly
 // (products_list/products.json and dealer_details/utils/dealers.json)
 const DEMO_PRODUCTS=["Headphones","Laptop","Mouse","Printer"];
 const DEMO_PRICES={
  Headphones:[{key:"Binglee",value:"$30"},{key:"DXC Electronics",value:"$20"},{key:"Bobay",value:"$20"}],
  Laptop:[{key:"Tech City",value:"$850"},{key:"Ez PC",value:"$1000"},{key:"GH Computers",value:"$1500"}],
  Mouse:[{key:"DXC Electronics",value:"$20"},{key:"Tech City",value:"$20"}],
  Printer:[{key:"Binglee",value:"$75"},{key:"DXC Electronics",value:"$85"},{key:"Bobay",value:"$80"},{key:"GH Computers",value:"$95"}]
 };
 const PRODUCT_META={
  Headphones:{ar:"سماعات رأس",en:"Headphones",desc:"صوت نقي وعزل ضوضاء لتجربة استماع مميزة في أي مكان.",features:["عزل ضوضاء متقدم","عمر بطارية طويل","بلوتوث 5.3"],img:"./assets/img/product-headphones.webp"},
  Laptop:{ar:"لابتوب",en:"Laptop",desc:"أداء قوي وشاشة مذهلة للعمل والدراسة والترفيه أينما كنت.",features:["معالج سريع","شاشة عالية الدقة","تصميم خفيف"],img:"./assets/img/product-laptop.webp"},
  Mouse:{ar:"ماوس",en:"Mouse",desc:"دقة عالية وتصميم مريح للاستخدام اليومي الطويل.",features:["مستشعر دقيق","اتصال لاسلكي","بطارية تدوم"],img:"./assets/img/product-mouse.webp"},
  Printer:{ar:"طابعة",en:"Printer",desc:"طباعة سريعة وواضحة بجودة احترافية للمنزل والمكتب.",features:["طباعة لاسلكية","دقة عالية","توفير في الحبر"],img:"./assets/img/product-printer.webp"}
 };
 const DEALER_COLORS={"Binglee":"#f59e0b","DXC Electronics":"#0ea5e9","Bobay":"#ef4444","Tech City":"#22c55e","Ez PC":"#a855f7","GH Computers":"#ec4899"};
 const RATINGS={"Binglee":[4.7,"12K"],"DXC Electronics":[4.5,"8K"],"Bobay":[4.3,"6K"],"Tech City":[4.6,"9K"],"Ez PC":[4.2,"4K"],"GH Computers":[4.4,"7K"]};

 const root=document.documentElement;
 const apiPoints=window.API_POINTS||{products:"",pricing:""};
 const base={
  products:(localStorage.getItem("pricescope-products-url")??apiPoints.products??"").trim().replace(/\/+$/,""),
  pricing:(localStorage.getItem("pricescope-pricing-url")??apiPoints.pricing??"").trim().replace(/\/+$/,"")
 };
 const state={catalogue:[],current:null,priceCache:{},liveCatalog:false,livePricing:{}};

 // ---- Theme ----
 function applyTheme(t){root.setAttribute("data-theme",t);$("theme-icon").innerHTML=t==="dark"?ICONS.sun:ICONS.moon;localStorage.setItem("pricescope-theme",t)}
 applyTheme(new URLSearchParams(location.search).get("theme")||localStorage.getItem("pricescope-theme")||"dark");
 $("theme-toggle").addEventListener("click",()=>applyTheme(root.getAttribute("data-theme")==="dark"?"light":"dark"));

 // ---- Helpers ----
 function priceNumber(s){const n=parseFloat(String(s).replace(/[^0-9.]/g,""));return isNaN(n)?Infinity:n}
 function stars(r){const full=Math.round(r);let out="";for(let i=1;i<=5;i++)out+=i<=full?"★":"☆";return out}
 function meta(p){return PRODUCT_META[p]||{ar:p,en:p,desc:"",features:[],img:"./assets/img/product-headphones.webp"}}
 function dealerColor(d){return DEALER_COLORS[d]||"#64748b"}
 function ratingOf(d){return RATINGS[d]||[4.0,"1K"]}
 async function getJson(url){const res=await fetch(url,{headers:{Accept:"application/json"}});if(!res.ok)throw Error("HTTP "+res.status);return res.json()}

 // ---- Data ----
 async function loadCatalogue(){
  $("catalogue-chip").textContent="الكتالوج · جاري الاتصال";
  try{
   const payload=await getJson((base.products||"")+"/products");
   const list=Array.isArray(payload.products)?payload.products:[];
   if(!list.length)throw Error("Empty catalog");
   state.catalogue=list;state.liveCatalog=true;
   $("status-label").textContent="الخدمات متصلة";$("status-dot").className="online";
   $("catalogue-chip").textContent="الكتالوج · API مباشر";$("catalogue-chip").classList.add("live");
   $("product-service-state").textContent="متصلة";$("product-service-state").className="service-state good";
  }catch{
   state.catalogue=[...DEMO_PRODUCTS];state.liveCatalog=false;
   $("status-label").textContent="وضع تجريبي";$("status-dot").className="offline";
   $("catalogue-chip").textContent="الكتالوج · بيانات تجريبية";
   $("product-service-state").textContent="وضع تجريبي";$("product-service-state").className="service-state";
  }
  renderProductsGrid();fillCompareSelects();
  // warm price cache for cards
  state.catalogue.forEach(p=>loadPrices(p).then(()=>renderProductsGrid()));
 }
 async function loadPrices(product){
  if(state.priceCache[product])return state.priceCache[product];
  try{
   if(!base.pricing)throw Error("No pricing service URL");
   const data=await getJson(base.pricing+"/allprice/"+encodeURIComponent(product));
   if(!Array.isArray(data.prices)||!data.prices.length)throw Error("No prices");
   state.priceCache[product]=data.prices.map(p=>({...p}));state.livePricing[product]=true;
   $("pricing-service-state").textContent="متصلة";$("pricing-service-state").className="service-state good";
  }catch{
   state.priceCache[product]=(DEMO_PRICES[product]||[]).map(x=>({...x}));state.livePricing[product]=false;
  }
  return state.priceCache[product];
 }

 // ---- Home: product cards ----
 function minPrice(p){const list=state.priceCache[p];if(!list||!list.length)return null;return Math.min(...list.map(x=>priceNumber(x.value)))}
 function renderProductsGrid(){
  const q=($("search-input").value||"").trim().toLowerCase();
  const grid=$("products-grid");grid.innerHTML="";
  let shown=0;
  state.catalogue.forEach(p=>{
   const m=meta(p);
   if(q&&!(m.ar.toLowerCase().includes(q)||m.en.toLowerCase().includes(q)))return;
   shown++;
   const card=document.createElement("div");card.className="category-card";
   const img=document.createElement("img");img.src=m.img;img.alt=m.ar;img.loading="lazy";
   const name=document.createElement("span");name.className="cat-name";name.textContent=m.ar;
   const price=document.createElement("span");price.className="cat-price";
   const low=minPrice(p);
   price.innerHTML=low!==null&&low!==Infinity?`<small>يبدأ من</small> <span dir="ltr">$${low.toLocaleString("en-US")}</span>`:"<small>السعر عند المقارنة</small>";
   const btn=document.createElement("button");btn.className="cat-btn";btn.type="button";btn.innerHTML='<i class="ic">'+ICONS.scale+'</i> مقارنة الأسعار';
   btn.addEventListener("click",()=>{location.hash="#/product/"+encodeURIComponent(p)});
   const imgBtn=document.createElement("button");imgBtn.className="card-hit";imgBtn.type="button";imgBtn.setAttribute("aria-label",m.ar);
   card.append(img,name,price,btn);
   card.addEventListener("click",e=>{if(e.target===btn)return;location.hash="#/product/"+encodeURIComponent(p)});
   grid.append(card);
  });
  $("no-results").classList.toggle("hidden",shown>0);
 }
 $("search-input").addEventListener("input",renderProductsGrid);

 // ---- Product detail ----
 async function showProduct(product){
  state.current=product;
  const m=meta(product);
  $("product-img").src=m.img;$("product-img").alt=m.ar;
  $("product-img-caption").textContent=m.en;
  $("product-title").textContent=m.ar;
  $("product-en").textContent=m.en;
  $("product-desc").textContent=m.desc;
  const chips=$("product-features");chips.innerHTML="";
  m.features.forEach(f=>{const s=document.createElement("span");s.textContent=f;chips.append(s)});
  $("product-range").textContent="…";
  $("dealers-chip").textContent="جاري تحميل الأسعار";
  $("dealer-rows").innerHTML="";
  const prices=await loadPrices(product);
  const sorted=[...prices].sort((a,b)=>priceNumber(a.value)-priceNumber(b.value));
  if(sorted.length){
   const vals=sorted.map(x=>priceNumber(x.value));
   $("product-range").textContent="$"+Math.min(...vals).toLocaleString("en-US")+" – $"+Math.max(...vals).toLocaleString("en-US");
  }else{$("product-range").textContent=""}
  $("dealers-chip").textContent=(state.livePricing[product]?"API مباشر · ":"بيانات تجريبية · ")+sorted.length+" وكلاء";
  renderDealerRows(sorted);
 }
 function renderDealerRows(sorted){
  const wrap=$("dealer-rows");wrap.innerHTML="";
  const low=sorted.length?priceNumber(sorted[0].value):Infinity;
  sorted.forEach((item,i)=>{
   const isBest=priceNumber(item.value)===low;
   const [rating,count]=ratingOf(item.key);
   const row=document.createElement("div");row.className="dealer-row"+(isBest?" best":"");row.style.animationDelay=i*60+"ms";
   const logo=document.createElement("span");logo.className="dealer-logo";logo.style.background=dealerColor(item.key);logo.textContent=(item.key||"D")[0].toUpperCase();
   const nameBox=document.createElement("div");nameBox.className="dealer-idname";
   const name=document.createElement("div");name.className="dealer-name";name.textContent=item.key||"موزع";
   const sub=document.createElement("div");sub.className="dealer-sub";sub.textContent="موزع معتمد";
   nameBox.append(name,sub);
   const priceBox=document.createElement("div");
   const price=document.createElement("div");price.className="dealer-price";price.textContent=item.value;
   priceBox.append(price);
   if(isBest){const tag=document.createElement("span");tag.className="best-tag";tag.textContent="✦ أفضل سعر";priceBox.append(tag)}
   const avail=document.createElement("span");avail.className="avail-badge";avail.textContent="متوفر ✓";
   const ratingBox=document.createElement("div");ratingBox.className="dealer-rating";
   const starsEl=document.createElement("span");starsEl.className="stars-row";starsEl.textContent=stars(rating)+" "+rating.toFixed(1);
   const num=document.createElement("span");num.className="rating-num";num.innerHTML='تقييم <bdi dir="ltr">('+count+')</bdi>';
   ratingBox.append(starsEl,num);
   const visit=document.createElement("button");visit.className="visit-btn";visit.type="button";visit.textContent="زيارة المتجر ↗";visit.title="رابط تجريبي لأغراض العرض";
   visit.addEventListener("click",()=>{$("dealers-chip").textContent="روابط زيارة المتاجر تجريبية في نسخة العرض"});
   row.append(logo,nameBox,priceBox,avail,ratingBox,visit);
   wrap.append(row);
  });
 }
 $("back-to-products").addEventListener("click",()=>{location.hash="#/products"});
 $("goto-compare").addEventListener("click",()=>{if(state.current)location.hash="#/compare/"+encodeURIComponent(state.current)});

 // ---- Compare ----
 function fillCompareSelects(){
  const sel=$("compare-product");sel.innerHTML="";
  state.catalogue.forEach(p=>{const op=document.createElement("option");op.value=p;op.textContent=meta(p).ar+" · "+p;sel.append(op)});
  if(state.current)sel.value=state.current;
 }
 async function renderCompare(product){
  if(!product)return;
  const prices=await loadPrices(product);
  const sorted=[...prices].sort((a,b)=>priceNumber(a.value)-priceNumber(b.value));
  const filter=$("dealer-filter");
  const prev=filter.value;filter.innerHTML="";
  const all=document.createElement("option");all.value="";all.textContent="جميع الوكلاء";filter.append(all);
  sorted.forEach(x=>{const op=document.createElement("option");op.value=x.key;op.textContent=x.key;filter.append(op)});
  filter.value=[...filter.options].some(o=>o.value===prev)?prev:"";
  drawCompareTable(sorted,filter.value);
 }
 function drawCompareTable(sorted,dealer){
  const tbody=$("compare-tbody");tbody.innerHTML="";
  const rows=dealer?sorted.filter(x=>x.key===dealer):sorted;
  $("table-dealer-label").textContent=dealer||"جميع الوكلاء";
  const low=rows.length?Math.min(...rows.map(x=>priceNumber(x.value))):Infinity;
  rows.forEach(item=>{
   const isBest=priceNumber(item.value)===low;
   const [rating,count]=ratingOf(item.key);
   const tr=document.createElement("tr");if(isBest)tr.className="best-row";
   const tdD=document.createElement("td");
   const cell=document.createElement("div");cell.className="cell-dealer";
   const logo=document.createElement("span");logo.className="dealer-logo";logo.style.background=dealerColor(item.key);logo.textContent=(item.key||"D")[0].toUpperCase();
   const nm=document.createElement("span");nm.textContent=item.key;
   cell.append(logo,nm);tdD.append(cell);
   const tdP=document.createElement("td");tdP.className="cell-price";tdP.textContent=item.value+(isBest?" ✦":"");
   const tdA=document.createElement("td");const badge=document.createElement("span");badge.className="avail-badge";badge.textContent="متوفر ✓";tdA.append(badge);
   const tdR=document.createElement("td");tdR.innerHTML=`<span class="stars-row" dir="ltr">★ ${rating.toFixed(1)}</span> <span class="rating-num" dir="ltr">(${count})</span>`;
   tr.append(tdD,tdP,tdA,tdR);tbody.append(tr);
  });
  if(!rows.length){const tr=document.createElement("tr");const td=document.createElement("td");td.colSpan=4;td.textContent="لا توجد أسعار متاحة لهذا المنتج.";td.style.textAlign="center";td.style.color="var(--muted)";tr.append(td);tbody.append(tr)}
 }
 $("compare-product").addEventListener("change",e=>renderCompare(e.target.value));
 $("dealer-filter").addEventListener("change",()=>{const p=$("compare-product").value;renderCompare(p)});

 // ---- Settings ----
 function toggleSettings(){const panel=$("connections");const visible=panel.classList.contains("hidden");panel.classList.toggle("hidden",!visible);$("settings-toggle").setAttribute("aria-expanded",String(visible));if(visible){$("products-url").value=base.products;$("pricing-url").value=base.pricing;panel.scrollIntoView({behavior:"smooth",block:"nearest"})}}
 $("settings-toggle").addEventListener("click",toggleSettings);
 $("close-settings").addEventListener("click",toggleSettings);
 $("save-settings").addEventListener("click",()=>{localStorage.setItem("pricescope-products-url",$("products-url").value.trim().replace(/\/+$/,""));localStorage.setItem("pricescope-pricing-url",$("pricing-url").value.trim().replace(/\/+$/,""));location.hash="#/home";location.reload()});
 $("reset-settings").addEventListener("click",()=>{localStorage.removeItem("pricescope-products-url");localStorage.removeItem("pricescope-pricing-url");location.hash="#/home";location.reload()});

 // ---- Router ----
 const VIEWS=["home","product","compare","about"];
 function showView(v){VIEWS.forEach(x=>$("view-"+x).classList.toggle("hidden",x!==v));
  document.querySelectorAll(".nav-links a").forEach(a=>a.classList.toggle("active",a.dataset.nav===v||(v==="product"&&a.dataset.nav==="products")));
  window.scrollTo({top:0,behavior:"smooth"});
 }
 async function route(){
  const h=location.hash||"#/home";
  const parts=h.replace(/^#\//,"").split("/").map(decodeURIComponent);
  const page=parts[0]||"home";
  if(page==="product"&&parts[1]){showView("product");await showProduct(parts[1]);return}
  if(page==="compare"){showView("compare");fillCompareSelects();const p=parts[1]||state.current||state.catalogue[0];if(p){$("compare-product").value=p;await renderCompare(p)}return}
  if(page==="about"){showView("about");return}
  if(page==="products"){showView("home");document.getElementById("products-anchor").scrollIntoView({behavior:"smooth"});return}
  showView("home");
 }
 window.addEventListener("hashchange",route);

 // ---- Init ----
 (async()=>{await loadCatalogue();await route()})();
})();
