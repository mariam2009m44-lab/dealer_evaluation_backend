(() => {
 const $=id=>document.getElementById(id);
 const C=(u,a,l)=>({author:a,license:l,url:u});
 const CAT={
  Headphones:{ar:"سماعات",icon:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2zM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/>'},
  Laptop:{ar:"لابتوب",icon:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>'},
  Mouse:{ar:"ماوس",icon:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4"/>'},
  Tablet:{ar:"تابلت",icon:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/>'},
  Gaming:{ar:"ألعاب",icon:'<path d="M6 8h12l3 10-4 2-3-4h-4l-3 4-4-2z"/><path d="M7 10v4m-2-2h4m7-1h.1m2 2h.1"/>'},
  Phone:{ar:"موبايلات",icon:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'},
  Printer:{ar:"طابعات",icon:'<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><rect x="7" y="14" width="10" height="7"/>'}
 };
 const svg=(p,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
 // Real products. Photos: Wikimedia Commons (free licenses). No prices are stored: each store link opens that store's live results.
 const PRODUCTS=[
{"id": "ipad-a16", "cat": "Tablet", "brand": "Apple", "name": "iPad A16 Wi-Fi 128GB", "img": "ipad-a16.jpg", "fit": "contain", "desc": "آيباد 2025 بمعالج A16، تخزين 128GB وواي فاي، لون وردي. عروض المتاجر قد تختلف في الإصدار الإقليمي والضمان.", "specs": ["شاشة Liquid Retina مقاس 11 بوصة", "تخزين 128GB", "شريحة Apple A16", "اتصال Wi-Fi فقط"], "links": {"noon": "https://www.noon.com/egypt-en/ipad-2025-11th-generation-a16-11-inch-wi-fi-128gb-pink-international-version/N70159225V/p/", "jumia": "https://www.jumia.com.eg/apple-ipad-a16-10.86-inch-128gb-wi-fi-pink-134614079.html"}, "credit": {"url": "https://commons.wikimedia.org/wiki/File:IPad_(A16)_backside_(Pink).jpg", "author": "茅野ふたば", "license": "CC BY-SA 4.0"}},
{"id": "dualsense", "cat": "Gaming", "brand": "Sony", "name": "DualSense Wireless Controller", "img": "dualsense.jpg", "fit": "contain", "desc": "ذراع لاسلكي أبيض لبلايستيشن 5، مع ردود فعل لمسية وزر كتم الميكروفون.", "specs": ["ردود فعل لمسية Haptic Feedback", "أزرار Adaptive Triggers", "ميكروفون مدمج", "منفذ سماعة 3.5mm"], "links": {"noon": "https://www.noon.com/egypt-en/dualsense-wireless-controller-for-playstation-5-white/N40633049A/p/", "jumia": "https://www.jumia.com.eg/playstation-5-dualsense-wireless-controller-white-sony-mpg891606.html"}, "credit": {"url": "https://commons.wikimedia.org/wiki/File:Playstation_DualSense_Controller.png", "author": "Alex Cochrane", "license": "CC BY-SA 4.0"}},
{"id": "ps5-slim", "fit":"contain", "cat": "Gaming", "brand": "Sony", "name": "PlayStation 5 Slim Disc 1TB", "img": "ps5-slim.jpg", "desc": "بلايستيشن 5 النسخة الرفيعة، مع قارئ أقراص وتخزين 1TB وذراع DualSense واحد.", "specs": ["قارئ أقراص Ultra HD Blu-ray", "تخزين SSD سعة 1TB", "ذراع DualSense واحد", "دعم ألعاب PS5 وPS4"], "links": {"noon": "https://www.noon.com/egypt-en/playstation-5-slim-console-international-version-disc-version-with-controller-new-model-2023/N70022609V/p/", "jumia": "https://www.jumia.com.eg/ar/sony-playstation-5-slim-console-disc-1-tb-storage-capacity-white-1-year-warranty-135064899.html"}, "credit": {"url": "https://commons.wikimedia.org/wiki/File:Playstation_5_mod%C3%A8le_slim_(%C3%A9dition_standard_avec_lecteur_de_disque_amovible.png", "author": "Back to our history", "license": "CC0"}},
{"id": "switch-oled", "fit":"contain", "cat": "Gaming", "brand": "Nintendo", "name": "Switch OLED 64GB", "img": "switch-oled.jpg", "desc": "نينتندو سويتش بشاشة OLED مقاس 7 بوصة، مع ذراعَي Joy-Con أحمر وأزرق. الصورة توضح طراز OLED بلون مختلف.", "specs": ["شاشة OLED مقاس 7 بوصة", "تخزين 64GB", "ذراعا Joy-Con أحمر وأزرق", "قاعدة توصيل بمنفذ LAN"], "links": {"noon": "https://www.noon.com/egypt-en/switch-oled-2021-model-joy-con/N51213202A/p/", "jumia": "https://www.jumia.com.eg/switch-oled-model-w-neon-red-neon-blue-joy-con-nintendo-mpg859870.html"}, "credit": {"url": "https://commons.wikimedia.org/wiki/File:Nintendo_Switch_%E2%80%93_OLED-Modell_mit_gedockter_Konsole_20230506_HOF01624_RAW-Export.png", "author": "PantheraLeo1359531", "license": "CC BY 4.0"}},
  {id:"samsung-a56",cat:"Phone",brand:"Samsung",name:"Galaxy A56 5G",img:"samsung-a56.jpg",
   links:{amazon:"https://www.amazon.eg/dp/B0DZHP3Q8M",noon:"https://www.noon.com/egypt-en/galaxy-a56-5g-dual-sim-awesome-light-gray-8gb-ram-256gb-middle-east-version/N70158928V/p/",jumia:"https://www.jumia.com.eg/samsung-galaxy-a56-5g-256gb8gb-awesome-graphite-133911555.html"},
   desc:"موبايل سامسونج بشاشة 120Hz وبطارية تدوم طويلاً و6 تحديثات مضمونة لنظام التشغيل.",specs:["شاشة 6.7 بوصة Super AMOLED 120Hz","تخزين 256GB ورام 8GB","بطارية 5000mAh بشحن 45W","5G ثنائي الشريحة"],
   credit:C("https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_A56_5G_2025.jpg","Captainmorlypogi1","CC BY-SA 4.0")},
  {id:"iphone-15",cat:"Phone",brand:"Apple",name:"iPhone 15",img:"iphone-15.jpg",
   links:{noon:"https://www.noon.com/egypt-en/iphone-15-128gb-black-5g-with-facetime-middle-east-version/N53432546A/p/",jumia:"https://www.jumia.com.eg/apple-iphone-15-128-gb-black-135044171.html"},
   desc:"آيفون 15 بشاشة Super Retina XDR وكاميرا 48MP ومنفذ USB-C.",specs:["شاشة 6.1 بوصة OLED","تخزين 128GB","كاميرا رئيسية 48MP","شريحة A16 Bionic"],
   credit:C("https://commons.wikimedia.org/wiki/File:Back_of_iPhone_15.jpg","ThePhotoGraphIc","CC BY-SA 4.0")},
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
  {id:"asus-vivobook-15",cat:"Laptop",brand:"ASUS",name:"Vivobook 15",img:"asus-vivobook-15.jpg",
   links:{amazon:"https://www.amazon.eg/-/en/ASUS-Vivobook-X1504MA-BQL855W-Processor-15-6-inch/dp/B0H95CR26R",noon:"https://www.noon.com/egypt-en/vivobook-15-x1504ma-bql855w-laptop-with-15-6-inch-full-hd-intel-core-5-320-8-gigabyte-512-gigabyte-ssd-intel-graphics-cool-silver/N72918871V/p/",jumia:"https://www.jumia.com.eg/ar/asus-vivobook-15-x1504ma-bql855w-laptop-intel-core-5-320-8gb-ram-512gb-ssd-15.6-inch-fhd-intel-graphics-win11-cool-silver-90nb17i2-m00t40-134961801.html"},
   desc:"لابتوب 15.6 بوصة بمعالج Intel Core 5 وذاكرة 8 جيجا وتخزين SSD سريع للشغل والمذاكرة.",specs:["شاشة 15.6 بوصة FHD","معالج Intel Core 5 320","ذاكرة 8GB / تخزين 512GB SSD","ويندوز 11"],
   credit:C("https://commons.wikimedia.org/wiki/File:Asus_Vivobook_15.jpg","LeopardWin","CC0")},
  {id:"mx-master-3s",cat:"Mouse",brand:"Logitech",name:"MX Master 3S",img:"mx-master-3s.jpg",
   links:{amazon:"https://www.amazon.eg/-/en/dp/B0BS9VVQPD",noon:"https://www.noon.com/egypt-en/mx-master-3s/N70019497V/p/",jumia:"https://www.jumia.com.eg/logitech-mx-master-3s-wireless-performance-mouse-with-ultra-fast-scrolling-graphite-134862596.html"},
   desc:"ماوس لاسلكي مريح للمحترفين بعجلة MagSpeed صامتة ودقة 8000 DPI.",specs:["مستشعر 8000 DPI","نقرات صامتة","شحن USB-C","اتصال بـ 3 أجهزة"],
   credit:C("https://commons.wikimedia.org/wiki/File:Logitech_MX_Master_3S_HS03.jpg","Hayden Schiff","CC BY 4.0")},
  {id:"magic-mouse",cat:"Mouse",brand:"Apple",name:"Magic Mouse",img:"magic-mouse.jpg",
   links:{amazon:"https://www.amazon.eg/-/en/dp/B09V4LZS9S",noon:"https://www.noon.com/egypt-en/magic-mouse/N11410426A/p/",jumia:"https://www.jumia.com.eg/apple-magic-mouse-multi-touch-surface-black-134172747.html"},
   desc:"ماوس أبل بسطح لمس متعدد الإيماءات وتصميم أنيق.",specs:["سطح Multi-Touch","بطارية قابلة للشحن","Bluetooth","تصميم ألمنيوم"],
   credit:C("https://commons.wikimedia.org/wiki/File:Magic_Mouse.jpg","Yutaka Tsutano","CC BY 2.0")},
  {id:"logitech-g305",cat:"Mouse",brand:"Logitech",name:"G305 LIGHTSPEED",img:"logitech-g305.jpg",
   links:{amazon:"https://www.amazon.eg/-/en/Logitech-LIGHTSPEED-Wireless-Lightweight-Programmable/dp/B07CGNDZR3",noon:"https://www.noon.com/egypt-en/logitech-g305-lightspeed-wireless-gaming-mouse-hero-sensor-12-000-dpi-lightweight-6-programmable-buttons-250h-battery-life-on-board-memory-compatible-with-pc-mac-black/N16549206A/p/",jumia:"https://www.jumia.com.eg/logitech-g305-lightspeed-wireless-gaming-mouse-black-38454698.html"},
   desc:"ماوس ألعاب لاسلكي خفيف بمستشعر HERO وبطارية توصل 250 ساعة.",specs:["مستشعر HERO 12K","لاسلكي LIGHTSPEED","بطارية حتى 250 ساعة","6 أزرار قابلة للبرمجة"],
   credit:C("https://commons.wikimedia.org/wiki/File:Une_souris_Logitech_G305..jpg","Julien Sinan","CC BY-SA 4.0")},
  {id:"logitech-g502-hero",cat:"Mouse",brand:"Logitech",name:"G502 HERO",img:"logitech-g502-hero.jpg",
   links:{amazon:"https://www.amazon.eg/-/en/dp/B07GBZ4Q68",noon:"https://www.noon.com/egypt-en/g502-hero-high-performance-wired-gaming-mouse-hero-25k-sensor-25-600-dpi-rgb-adjustable-weights-11-programmable-buttons-on-board-memory-pc-and-mac/N21961435A/p/",jumia:"https://www.jumia.com.eg/logitech-g502-hero-high-performance-gaming-mouse-usb-ewr2-910-005471-black-135383404.html"},
   desc:"ماوس ألعاب أسطوري بمستشعر HERO 25K وأزرار قابلة للبرمجة وأوزان قابلة للتعديل.",specs:["مستشعر HERO 25K","11 زر قابل للبرمجة","أوزان قابلة للتعديل","إضاءة RGB"],
   credit:C("https://commons.wikimedia.org/wiki/File:Logitech_G502_Hero.jpg","Panthermail","CC BY-SA 4.0")},
  {id:"canon-selphy-cp1500",cat:"Printer",brand:"Canon",name:"SELPHY CP1500",img:"canon-selphy-cp1500.jpg",
   links:{noon:"https://www.noon.com/egypt-en/selphy-cp1500-compact-portable-photo-printer-photos-collages-and-stickers-wi-fi-direct-printing-smart-devices-computers-cameras-sd-card-and-usb-c-flash-drives-upgraded-cp1300-model-black/N53404803A/p/",jumia:"https://www.jumia.com.eg/selphy-cp1500-photo-printer-mobile-printer-usb-c-wifi-wireless-thermosublimation-300-x-300-dpi-memory-card-slot-selphy-photo-layout-app-colour-stability-100-years-white-canon-mpg3932216.html"},
   desc:"طابعة صور محمولة بتطبع من الموبايل بالواي فاي صور 10×15 بألوان بتعيش لحد 100 سنة.",specs:["طباعة صور 10×15 سم","واي فاي + USB-C","شاشة 3.5 بوصة","خفيفة ومحمولة"],
   credit:C("https://commons.wikimedia.org/wiki/File:Canon_SELPHY_CP1300_%26_Canon_SELPHY_CP1500.jpg","Dinkun Chen","CC BY-SA 4.0")}
 ];
 const PHOTO=p=>"./assets/photos/"+p.img;
 const CATS=["Tablet","Gaming","Phone","Headphones","Laptop","Mouse","Printer"];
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
 // To switch to an approved API later, replace PriceLayer.load() so it fills PriceLayer.data in the same shape.
 const fmt=n=>new Intl.NumberFormat("en-US").format(n)+" ج.م";
const PriceLayer={data:{},updated:null,
 async load(){
  try{
   const r=await fetch("./prices.json",{cache:"no-cache"});if(!r.ok)throw Error("HTTP "+r.status);
   const j=await r.json();this.updated=/^\d{4}-\d{2}-\d{2}$/.test(j.updated||"")?j.updated:null;
   for(const [pid,m] of Object.entries(j.prices||{}))for(const [sid,e] of Object.entries(m||{})){
    if(e&&Number(e.price)>0&&/^\d{4}-\d{2}-\d{2}$/.test(e.date||"")&&e.source)(this.data[pid]=this.data[pid]||{})[sid]={price:Number(e.price),date:e.date,source:String(e.source)};
   }
  }catch{}
 },
 get(pid,sid){return(this.data[pid]&&this.data[pid][sid])||null},
  all(pid){return STORES.map(st=>({st,e:this.get(pid,st.id)}))},
  best(pid){const l=this.all(pid).filter(x=>x.e);if(!l.length)return null;return l.reduce((a,b)=>b.e.price<a.e.price?b:a)},
  max(pid){const l=this.all(pid).filter(x=>x.e);return l.length?Math.max(...l.map(x=>x.e.price)):0}
 };
 const priceLabel=e=>"سعر إرشادي · آخر تحديث <bdi>"+e.date+"</bdi>";
 const state={cats:CATS,cat:"",q:"",sort:"featured",favOnly:false,brand:"",store:"",min:0,max:0};
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 const visible=()=>PRODUCTS.filter(p=>state.cats.includes(p.cat));


 // ---- cards ----
 // Real store logos: local files in ./assets/logos (sources + licences in CREDITS.md).
 const STORE_LOGO={amazon:"./assets/logos/amazon.svg",noon:"./assets/logos/noon.svg",jumia:"./assets/logos/jumia.png"};
 const logo=st=>`<span class="dlogo"><img src="${STORE_LOGO[st.id]}" alt="${esc(st.name)}" width="60" height="15" decoding="async"></span>`;
 // ---- favorites (saved only in this browser) ----
 const Fav={list:[],
  load(){try{this.list=JSON.parse(localStorage.getItem("pricescope-favs")||"[]").filter(id=>PRODUCTS.some(p=>p.id===id))}catch{this.list=[]}},
  save(){try{localStorage.setItem("pricescope-favs",JSON.stringify(this.list))}catch{}this.badge()},
  has(id){return this.list.includes(id)},
  toggle(id){this.has(id)?this.list=this.list.filter(x=>x!==id):this.list.push(id);this.save();return this.has(id)},
  badge(){const b=$("fav-count");if(!b)return;b.textContent=this.list.length;b.classList.toggle("hidden",!this.list.length)}
 };
 const HEART='<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>';
 document.addEventListener("click",e=>{const f=e.target.closest&&e.target.closest("[data-fav]");if(!f)return;e.preventDefault();e.stopPropagation();
  const on=Fav.toggle(f.dataset.fav);f.classList.toggle("on",on);
  if(f.id==="fav-pdp")f.innerHTML=(on?"في المفضلة ":"إضافة للمفضلة ")+HEART;
  toast(on?"اتضافت للمفضلة":"اتشالت من المفضلة");if(state.favOnly)renderList()});
 // ---- compare tray (up to 3, saved in this browser) ----
 const Cmp={list:[],
  load(){try{this.list=JSON.parse(localStorage.getItem("pricescope-cmp")||"[]").filter(id=>PRODUCTS.some(p=>p.id===id)).slice(0,3)}catch{this.list=[]}},
  save(){try{localStorage.setItem("pricescope-cmp",JSON.stringify(this.list))}catch{}this.tray()},
  has(id){return this.list.includes(id)},
  toggle(id){if(this.has(id))this.list=this.list.filter(x=>x!==id);
   else{if(this.list.length>=3){toast("المقارنة حتى 3 منتجات");return false}this.list.push(id)}
   this.save();return this.has(id)},
  clear(){this.list=[];this.save();document.querySelectorAll("[data-cmp]").forEach(x=>x.classList.remove("on"))},
  tray(){const t=$("tray");if(!t)return;t.classList.toggle("hidden",!this.list.length);
   $("tray-items").innerHTML=this.list.map(id=>{const p=PRODUCTS.find(x=>x.id===id);return p?`<img src="${PHOTO(p)}" alt="${esc(p.brand+" "+p.name)}">`:""}).join("");
   $("tray-n").textContent=this.list.length;
   $("tray-go").href="#/compare/"+this.list.join("/")}
 };
 const CMPICON='<svg viewBox="0 0 24 24"><path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/></svg>';
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-cmp]");if(!b)return;e.preventDefault();e.stopPropagation();
  const on=Cmp.toggle(b.dataset.cmp);
  document.querySelectorAll(`[data-cmp="${b.dataset.cmp}"]`).forEach(x=>x.classList.toggle("on",on));
  if(on||Cmp.has(b.dataset.cmp)===false)toast(on?"اتضافت للمقارنة":"اتشالت من المقارنة")});
 function card(p){
  const a=document.createElement("a");a.className="card rv";a.href="#/product/"+p.id;const bp=PriceLayer.best(p.id);
  a.innerHTML=`<div class="card-img"><img src="${PHOTO(p)}" alt="${esc(p.brand+" "+p.name)}" loading="lazy" style="object-fit:${p.fit||"cover"};object-position:${p.pos||"center"}"><button class="fav${Fav.has(p.id)?" on":""}" data-fav="${p.id}" aria-label="إضافة للمفضلة">${HEART}</button><button class="cmp-btn${Cmp.has(p.id)?" on":""}" data-cmp="${p.id}" aria-label="إضافة للمقارنة">${CMPICON}</button></div>
  <div class="card-body"><span class="brand-tag">${esc(p.brand)}</span><h3>${esc(p.name)}</h3>
  <div class="price-line"><small>${esc(CAT[p.cat].ar)}</small></div>${bp?`<div class="card-best"><small>أرخص سعر</small><b>${fmt(bp.e.price)}</b>${logo(bp.st)}</div>`:""}
  <span class="stores">${PriceLayer.all(p.id).filter(x=>x.e).length} أسعار مسجّلة</span></div>`;
  return a;
 }
 function fillGrid(el,list){el.innerHTML="";list.forEach(p=>el.append(card(p)))}
 const bestPrice=p=>{const b=PriceLayer.best(p.id);return b?b.e.price:Infinity};
 function filtered(){
  const q=state.q.trim().toLowerCase();
  let l=visible().filter(p=>(!state.favOnly||Fav.has(p.id))&&(!state.cat||p.cat===state.cat)&&(!q||(p.brand+" "+p.name+" "+CAT[p.cat].ar+" "+p.cat).toLowerCase().includes(q)));
  if(state.brand)l=l.filter(p=>p.brand===state.brand);
  if(state.store)l=l.filter(p=>PriceLayer.get(p.id,state.store));
  if(state.min>0)l=l.filter(p=>bestPrice(p)>=state.min);
  if(state.max>0)l=l.filter(p=>bestPrice(p)<=state.max);
  if(state.sort==="name")l.sort((a,b)=>(a.brand+a.name).localeCompare(b.brand+b.name));
  else if(state.sort==="price-asc")l.sort((a,b)=>bestPrice(a)-bestPrice(b));
  else if(state.sort==="price-desc")l.sort((a,b)=>bestPrice(b)-bestPrice(a));
  return l;
 }
 function renderHome(){
  const v=visible();
  $("hero-cats").innerHTML=state.cats.filter(c=>CAT[c]).map(c=>`<a href="#/category/${c}">${svg(CAT[c].icon,18)}<span>${CAT[c].ar}</span></a>`).join("");
  countUp($("stat-products"),v.length);countUp($("stat-stores"),STORES.length);countUp($("stat-offers"),v.reduce((n,p)=>n+PriceLayer.all(p.id).filter(x=>x.e).length,0));
  fillGrid($("home-grid"),v);
  const deals=v.map(p=>{const l=PriceLayer.all(p.id).filter(x=>x.e);return l.length>1?{p,save:Math.max(...l.map(x=>x.e.price))-Math.min(...l.map(x=>x.e.price))}:null}).filter(Boolean).sort((a,b)=>b.save-a.save).slice(0,4);
  $("deals-sec").classList.toggle("hidden",!deals.length);fillGrid($("deals-grid"),deals.map(x=>x.p));
  [...$("deals-grid").children].forEach((c,i)=>{const s=deals[i]&&deals[i].save;if(s>0){const b=document.createElement("span");b.className="deal-save";b.textContent="فرق "+fmt(s);const m=c.querySelector(".card-img");if(m)m.append(b)}});
  let rec=[];try{rec=JSON.parse(localStorage.getItem("pricescope-recent")||"[]")}catch{}
  rec=rec.map(id=>PRODUCTS.find(p=>p.id===id)).filter(p=>p&&v.includes(p)).slice(0,4);
  $("recent-sec").classList.toggle("hidden",!rec.length);fillGrid($("recent-grid"),rec);
  const hs=STORES.map(st=>`<div class="hs">${logo(st)}</div>`).join("");
  const hs2=STORES.map(st=>`<div class="hs" aria-hidden="true">${logo(st)}</div>`).join("");
  $("home-stores").innerHTML=`<div class="mq">${hs}${hs2}</div>`;
 }
 function renderFilters(){
  const brands=[...new Set(visible().map(p=>p.brand))].sort();
  $("f-brands").innerHTML=`<button class="chip${state.brand?"":" on"}" data-b="">الكل</button>`+brands.map(b=>`<button class="chip${state.brand===b?" on":""}" data-b="${esc(b)}">${esc(b)}</button>`).join("");
  document.querySelectorAll("#f-brands .chip").forEach(b=>b.onclick=()=>{state.brand=b.dataset.b;renderList()});
  $("f-stores").innerHTML=`<button class="chip${state.store?"":" on"}" data-s="">الكل</button>`+STORES.map(st=>`<button class="chip${state.store===st.id?" on":""}" data-s="${st.id}">${logo(st)}</button>`).join("");
  document.querySelectorAll("#f-stores .chip").forEach(b=>b.onclick=()=>{state.store=b.dataset.s;renderList()});
  $("f-min").value=state.min||"";$("f-max").value=state.max||"";
 }
 $("f-apply").onclick=()=>{state.min=Math.max(0,+$("f-min").value||0);state.max=Math.max(0,+$("f-max").value||0);renderList()};
 function renderList(){
  renderFilters();
  $("cat-chips").innerHTML=`<button class="chip${state.cat?"":" on"}" data-c="">الكل</button>`+state.cats.filter(c=>CAT[c]).map(c=>`<button class="chip${state.cat===c?" on":""}" data-c="${c}">${svg(CAT[c].icon,16)}${CAT[c].ar}</button>`).join("");
  document.querySelectorAll("#cat-chips .chip").forEach(b=>b.onclick=()=>{location.hash=b.dataset.c?"#/category/"+b.dataset.c:"#/products"});
  const l=filtered();
  $("list-title").textContent=state.favOnly?"المفضلة":state.q?`نتائج البحث عن "${state.q}"`:(state.cat?CAT[state.cat].ar:"كل المنتجات");
  $("list-count").textContent=l.length+" منتج";
  fillGrid($("list-grid"),l);reveal();
  if(state.favOnly)$("no-results").querySelector("p").textContent="الضغط على القلب في أي منتج يسجّله هنا.";
  $("no-results").classList.toggle("hidden",l.length>0);
 }
 $("sort-select").onchange=e=>{state.sort=e.target.value;renderList()};
 $("top-search").onsubmit=e=>{e.preventDefault();state.q=$("search-input").value;state.cat="";if(location.hash==="#/products")route();else location.hash="#/products"};
 const sugg=$("sugg");
 const hideSugg=()=>{sugg.classList.add("hidden")};
 $("search-input").addEventListener("input",e=>{
  if(!e.target.value&&state.q){state.q="";if(/^#\/products|^#\/category/.test(location.hash))renderList()}
  const q=e.target.value.trim().toLowerCase();
  if(!q){hideSugg();sugg.innerHTML="";return}
  const l=visible().filter(p=>(p.brand+" "+p.name+" "+CAT[p.cat].ar).toLowerCase().includes(q)).slice(0,6);
  if(!l.length){hideSugg();return}
  sugg.innerHTML=l.map(p=>{const b=PriceLayer.best(p.id);return `<a href="#/product/${p.id}"><img src="${PHOTO(p)}" alt=""><span>${esc(p.brand+" "+p.name)}<small>${esc(CAT[p.cat].ar)}</small></span>${b?`<b>${fmt(b.e.price)}</b>`:""}</a>`}).join("");
  sugg.classList.remove("hidden")});
 sugg.addEventListener("click",()=>{hideSugg();$("search-input").value=""});
 document.addEventListener("click",e=>{if(!e.target.closest(".top-search"))hideSugg()});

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
     <small>${priceLabel(e)}</small></div>`;
   }else{
    mid=`<small class="o-na">غير متوفر حالياً</small>`;
   }
   return `<div class="offer rv${isBest?" best":""}"><div class="o-store">${logo(st)}</div>
   <div class="o-mid">${mid}</div>
   <a class="btn ${isBest||(!best&&i===0)?"primary":"ghost"} sm shine btn-store" href="${esc(storeLink(st,p))}" ${AFFL}>عرض في ${logo(st)}</a></div>`}).join("");
  const bs=el.querySelectorAll(".bar-track i");requestAnimationFrame(()=>bs.forEach(b=>b.classList.add("grow")));
  reveal(el);
 }
 function bestBox(p){
  const best=PriceLayer.best(p.id),mx=PriceLayer.max(p.id);
  const all=PriceLayer.all(p.id).filter(x=>x.e);
  if(best){
   const save=mx-best.e.price;
   $("best-small").textContent="أرخص سعر مسجّل";
   $("best-main").innerHTML=`${fmt(best.e.price)} <span class="at">في ${logo(best.st)}</span>${all.length>1&&save>0?`<span class="save">توفّر ${fmt(save)}</span>`:""}`;
   $("best-visit").href=storeLink(best.st,p);$("best-visit").innerHTML="الطلب من "+logo(best.st);
  }else{
   $("best-small").textContent="الشراء من";
   $("best-main").textContent="متاجر مصر المعروفة";
   const st=STORES[0];$("best-visit").href=storeLink(st,p);$("best-visit").innerHTML="الطلب من "+logo(st);
  }
  $("price-meta").textContent=PriceLayer.updated?"آخر تحديث لقاعدة الأسعار: "+PriceLayer.updated+" · الأسعار إرشادية وبتتغير":"الأسعار إرشادية وبتتغير.";
 }
 let curPid=null;
 function refreshProduct(){const p=PRODUCTS.find(x=>x.id===curPid);if(!p)return;storeRows($("offer-rows"),p);bestBox(p)}
 async function showProduct(id){
  const p=PRODUCTS.find(x=>x.id===id);if(!p){location.hash="#/products";return}
  document.title=p.brand+" "+p.name+" | PriceScope";$("add-cart").dataset.id=p.id;$("order-now").dataset.id=p.id;
  const fb=$("fav-pdp");fb.dataset.fav=p.id;fb.classList.toggle("on",Fav.has(p.id));fb.innerHTML=(Fav.has(p.id)?"في المفضلة ":"إضافة للمفضلة ")+HEART;
  try{let r=JSON.parse(localStorage.getItem("pricescope-recent")||"[]").filter(x=>x!==p.id&&PRODUCTS.some(q=>q.id===x));r.unshift(p.id);localStorage.setItem("pricescope-recent",JSON.stringify(r.slice(0,8)))}catch{}
  $("crumb-cat").textContent=CAT[p.cat].ar;$("crumb-cat").href="#/category/"+p.cat;$("crumb-name").textContent=p.brand+" "+p.name;
  $("product-img").style.objectFit=p.fit||"cover";$("product-img").src=PHOTO(p);$("product-img").alt=p.brand+" "+p.name;
  $("product-credit").innerHTML=`صورة: <a href="${p.credit.url}" target="_blank" rel="noopener">${esc(p.credit.author)}</a> · ${esc(p.credit.license)}`;
  $("product-brand").textContent=p.brand;$("product-title").textContent=p.name;
  $("product-desc").textContent=p.desc;
  $("product-specs").innerHTML=p.specs.map(s=>`<li>${esc(s)}</li>`).join("");
  curPid=p.id;refreshProduct();
  fillGrid($("related-grid"),visible().filter(x=>x.cat===p.cat&&x.id!==p.id).concat(visible().filter(x=>x.cat!==p.cat)).slice(0,4));
 }

 // ---- compare (up to 3 products side by side) ----
 function fillSel(sel,val){sel.innerHTML="";visible().forEach(p=>{const o=document.createElement("option");o.value=p.id;o.textContent=p.brand+" "+p.name;sel.append(o)});sel.value=val}
 function fillSelC(sel,val){sel.innerHTML="";const o0=document.createElement("option");o0.value="";o0.textContent="بدون منتج تالت";sel.append(o0);visible().forEach(p=>{const o=document.createElement("option");o.value=p.id;o.textContent=p.brand+" "+p.name;sel.append(o)});sel.value=val}
 function col(p){return `<td><div class="cmp-prod"><img src="${PHOTO(p)}" alt="${esc(p.name)}"><span class="brand-tag">${esc(p.brand)}</span><h3>${esc(p.name)}</h3></div></td>`}
 function renderCompare(a,b,c){
  const list=visible(),picks=[];
  [a,b,c].forEach((id,i)=>{let p=id&&list.find(x=>x.id===id&&!picks.includes(x));
   if(!p&&i<2)p=list.find(x=>x.cat===(picks[0]||list[0]).cat&&!picks.includes(x))||list.find(x=>!picks.includes(x));
   if(p)picks.push(p)});
  fillSel($("compare-a"),picks[0].id);fillSel($("compare-b"),picks[1].id);fillSelC($("compare-c"),picks[2]?picks[2].id:"");
  const cols=picks,n=Math.max(...cols.map(p=>p.specs.length));let rows="";
  for(let i=0;i<n;i++)rows+=`<tr><th>${i?"":"المواصفات"}</th>${cols.map(p=>`<td>${esc(p.specs[i]||"")}</td>`).join("")}</tr>`;
  const bests=cols.map(p=>PriceLayer.best(p.id)),known=bests.filter(Boolean);
  const min=known.length?Math.min(...known.map(x=>x.e.price)):Infinity;
  const priceCell=(p,i)=>{const b=bests[i];if(!b)return '<td><small class="muted">غير متوفر حالياً</small></td>';const win=b.e.price===min;
   return `<td class="${win?"win":""}"><div class="cmp-best"><b>${fmt(b.e.price)}</b>${logo(b.st)}</div>${win?'<span class="best-tag">الأوفر</span>':""}</td>`};
  const buy=p=>STORES.map(st=>`<a class="btn ghost sm btn-store" href="${esc(storeLink(st,p))}" ${AFFL}>${logo(st)}</a>`).join(" ");
  $("compare-wrap").innerHTML=`<table class="table cmp"><thead><tr><th></th>${cols.map(col).join("")}</tr></thead><tbody><tr class="price-row"><th>أرخص سعر</th>${cols.map(priceCell).join("")}</tr><tr><th>الفئة</th>${cols.map(p=>`<td>${CAT[p.cat].ar}</td>`).join("")}</tr>${rows}<tr><th>الطلب من</th>${cols.map(p=>`<td><div class="buy">${buy(p)}</div></td>`).join("")}</tr></tbody></table>`;
 }
 const cmpGo=()=>{const a=$("compare-a").value,b=$("compare-b").value,c=$("compare-c").value;location.hash="#/compare/"+a+"/"+b+(c?"/"+c:"")};
 $("compare-a").onchange=cmpGo;$("compare-b").onchange=cmpGo;$("compare-c").onchange=cmpGo;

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
  if(!Cart.items.length){body.innerHTML='<div class="empty-cart"><b>السلة فاضية</b><p>أي منتج يتضاف هيظهر هنا.</p></div>';foot.innerHTML='<a class="btn primary" href="#/products" id="go-products">تصفح المنتجات</a>';return}
  if(s===1){
   body.innerHTML=Cart.items.map(it=>{const p=prod(it.id);return `<div class="ci"><img src="${PHOTO(p)}" alt=""><div class="ci-t"><b>${esc(p.brand+" "+p.name)}</b><small>${esc(CAT[p.cat].ar)}</small></div><div class="qty"><button data-q="-1" data-id="${p.id}" aria-label="أقل">−</button><span>${it.qty}</span><button data-q="1" data-id="${p.id}" aria-label="أكثر">+</button></div><button class="rm" data-rm="${p.id}" aria-label="حذف">×</button></div>`}).join("");
   foot.innerHTML='<button class="btn primary" data-go="2">التالي: اختيار المتجر</button>';
  }else if(s===2){
   let tot=0,known=0;
   body.innerHTML='<p class="small">اختيار المتجر لكل منتج. الأرخص مسجّل عليه علامة.</p>'+Cart.items.map(it=>{const p=prod(it.id),b=PriceLayer.best(p.id);
    const opts=STORES.map(st=>{const e=PriceLayer.get(p.id,st.id),on=Cart.choice[p.id]===st.id;if(on&&e){tot+=e.price*it.qty;known++}
     return `<button class="opt${on?" on":""}" data-pick="${p.id}|${st.id}">${logo(st)}<span><small>${e?fmt(e.price):"غير متوفر حالياً"}</small></span>${b&&b.st.id===st.id?'<em class="best-tag">الأرخص</em>':""}</button>`}).join("");
    return `<div class="pick"><div class="pick-h"><img src="${PHOTO(p)}" alt=""><b>${esc(p.brand+" "+p.name)}</b><small>× ${it.qty}</small></div><div class="opts">${opts}</div></div>`}).join("")+
    (known?`<div class="total"><span>إجمالي تقريبي (للأسعار المسجّلة فقط)</span><b>${fmt(tot)}</b></div>`:"")+'<div class="note">السعر النهائي والتوصيل والخصومات بتظهر في المتجر وقت الدفع.</div>';
   foot.innerHTML='<button class="btn ghost" data-go="1">رجوع</button><button class="btn primary" data-go="3">التالي: تأكيد</button>';
  }else{
   const groups={};Cart.items.forEach(it=>{(groups[Cart.choice[it.id]]=groups[Cart.choice[it.id]]||[]).push(it)});
   body.innerHTML=Object.entries(groups).map(([sid,l])=>{const st=STORES.find(x=>x.id===sid);
    return `<div class="grp"><div class="grp-h">${logo(st)}</div>${l.map(it=>{const p=prod(it.id);return `<div class="gi"><span>${esc(p.brand+" "+p.name)} <small>× ${it.qty}</small></span><a class="btn primary sm shine btn-store" href="${esc(storeLink(st,p))}" ${AFFL}>المتابعة في ${logo(st)}</a></div>`}).join("")}</div>`}).join("")+
    '<div class="note safe"><b>PriceScope مش بياخد فلوس ولا بيانات بطاقة.</b> الضغط على الزر بيفتح صفحة المنتج في المتجر والشراء والدفع بيتم هناك.</div>';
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
 const VIEWS=["home","products","product","compare"];
 function showView(v){VIEWS.forEach(x=>$("view-"+x).classList.toggle("hidden",x!==v));
  const nav=v==="product"?"products":v;document.querySelectorAll(".nav a").forEach(a=>a.classList.toggle("active",a.dataset.nav===nav));window.scrollTo(0,0)}
 async function route(){
  const parts=(location.hash||"#/home").replace(/^#\//,"").split("/").map(decodeURIComponent);
  const page=parts[0]||"home";
  document.title="PriceScope | مقارنة الأسعار بذكاء";
  if(page==="product"&&parts[1]){showView("product");await showProduct(parts[1]);reveal();return}
  if(page==="compare"){showView("compare");renderCompare(parts[1],parts[2],parts[3]);reveal();return}
  const resetF=()=>{state.brand="";state.store="";state.min=0;state.max=0};
  if(page==="favorites"){state.favOnly=true;state.cat="";state.q="";$("search-input").value="";resetF();showView("products");renderList();return}
  if(page==="category"&&parts[1]){state.favOnly=false;state.cat=parts[1];state.q="";$("search-input").value="";resetF();showView("products");renderList();return}
  if(page==="products"){state.favOnly=false;state.cat="";resetF();showView("products");renderList();return}
  showView("home");renderHome();reveal();
 }
 window.addEventListener("hashchange",route);
 $("fav-btn").onclick=()=>{location.hash="#/favorites"};
 $("share-btn").onclick=async()=>{const u=location.href;
  try{if(navigator.share){await navigator.share({title:document.title,url:u});return}}catch{return}
  try{await navigator.clipboard.writeText(u);toast("اتنسخ اللينك")}catch{toast("اللينك ظاهر في شريط العنوان")}};
 let deferredInstall=null;
 window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("install-btn").classList.remove("hidden");setTimeout(maybeSheet,4000)});
 $("install-btn").onclick=async()=>{if(!deferredInstall)return;deferredInstall.prompt();try{await deferredInstall.userChoice}catch{}deferredInstall=null;$("install-btn").classList.add("hidden")};
 window.addEventListener("appinstalled",()=>{deferredInstall=null;$("install-btn").classList.add("hidden");hideSheet(3650)});
 // install banner: first visits, after a moment; dismissed state remembered for 7 days
 const SHEET_DAYS=7;
 const sheetDismissed=()=>{try{const t=+localStorage.getItem("pricescope-sheet-dismissed")||0;return Date.now()-t<SHEET_DAYS*864e5}catch{return false}};
 function hideSheet(){$("install-sheet").classList.add("hidden");try{localStorage.setItem("pricescope-sheet-dismissed",String(Date.now()))}catch{}}
 const inStandalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
 const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent);
 function maybeSheet(){
  if(inStandalone||sheetDismissed())return;
  if(!deferredInstall&&!isIOS)return;
  if(isIOS){$("sheet-msg").classList.add("hidden");$("sheet-ios").classList.remove("hidden");$("sheet-install").classList.add("hidden")}
  $("install-sheet").classList.remove("hidden");
 }
 setTimeout(maybeSheet,4000);
 $("sheet-dismiss").onclick=()=>hideSheet();
 $("sheet-install").onclick=async()=>{if(!deferredInstall)return;deferredInstall.prompt();try{await deferredInstall.userChoice}catch{}deferredInstall=null;$("install-btn").classList.add("hidden");hideSheet()};
 Fav.load();Fav.badge();Cmp.load();Cmp.tray();
 $("tray-clear").onclick=()=>{Cmp.clear();toast("اتفضّت المقارنة")};
 (async()=>{await PriceLayer.load();route()})();
})();
