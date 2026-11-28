(() => {
 const $=id=>document.getElementById(id);
 const DEMO_PRODUCTS=["Laptop","Smartphone","Tablet","Headphones","Smart Watch"];
 const DEMO_PRICES={
  Laptop:[{key:"Northstar Electronics",value:"$1,249.00"},{key:"Pixel & Pine",value:"$1,189.00"},{key:"Harbor Tech",value:"$1,299.00"}],
  Smartphone:[{key:"Northstar Electronics",value:"$799.00"},{key:"Pixel & Pine",value:"$749.00"},{key:"Harbor Tech",value:"$829.00"}],
  Tablet:[{key:"Northstar Electronics",value:"$499.00"},{key:"Pixel & Pine",value:"$459.00"},{key:"Harbor Tech",value:"$529.00"}],
  Headphones:[{key:"Northstar Electronics",value:"$199.00"},{key:"Pixel & Pine",value:"$179.00"},{key:"Harbor Tech",value:"$219.00"}],
  "Smart Watch":[{key:"Northstar Electronics",value:"$279.00"},{key:"Pixel & Pine",value:"$249.00"},{key:"Harbor Tech",value:"$299.00"}]
 };
 const productSelect=$("product-select"), compareBtn=$("compare-btn"), results=$("results");
 const savedProducts=localStorage.getItem("pricescope-products-url"), savedPricing=localStorage.getItem("pricescope-pricing-url");
 const config=()=>({products:savedProducts??"",pricing:savedPricing??""});
 const clean=s=>String(s||"").trim().replace(/\/+$/,"");
 let liveCatalog=false;
 function status(label,online){$("status-label").textContent=label;$("status-dot").className=online?"online":"offline";$("product-service-state").textContent=online?"Connected":"Demo fallback";}
 function empty(title,copy){results.innerHTML="";const box=document.createElement("div");box.className="empty";box.innerHTML='<div class="empty-icon">↗</div>';const h=document.createElement("h3");h.textContent=title;const p=document.createElement("p");p.textContent=copy;box.append(h,p);results.append(box)}
 async function getJson(url){const res=await fetch(url,{headers:{Accept:"application/json"}});if(!res.ok)throw Error("HTTP "+res.status);return res.json()}
 function fillProducts(items){productSelect.innerHTML="";items.forEach(item=>{const op=document.createElement("option");op.value=item;op.textContent=item;productSelect.append(op)});productSelect.disabled=!items.length;compareBtn.disabled=!items.length}
 async function loadCatalogue(){
  productSelect.disabled=true;compareBtn.disabled=true;$("catalogue-chip").textContent="CATALOGUE · CONNECTING";
  try{const base=clean(config().products);const payload=await getJson((base||"")+"/products");const list=Array.isArray(payload.products)?payload.products:[];if(!list.length)throw Error("Empty catalog");fillProducts(list);liveCatalog=true;status("Catalogue API connected",true);$("catalogue-chip").textContent="CATALOGUE · LIVE API";$("source-message").textContent="Product list loaded from the Python service."}
  catch{fillProducts(DEMO_PRODUCTS);liveCatalog=false;status("Demo mode · API unavailable",false);$("catalogue-chip").textContent="CATALOGUE · DEMO MODE";$("source-message").textContent="Backend connection is unavailable. Showing clearly labelled sample catalogue so the demo remains usable."}
 }
 function priceNumber(s){const n=parseFloat(String(s).replace(/[^0-9.]/g,""));return isNaN(n)?Infinity:n}
 function render(items,isDemo){items.sort((a,b)=>priceNumber(a.value)-priceNumber(b.value));const low=items.length?priceNumber(items[0].value):Infinity;results.innerHTML="";items.forEach((item,i)=>{const card=document.createElement("article");card.className="dealer-card"+(priceNumber(item.value)===low?" lowest":"");card.style.animationDelay=i*55+"ms";const head=document.createElement("div");head.className="dealer-head";const name=document.createElement("span");name.className="dealer-name";name.textContent=item.key||"Dealer";const badge=document.createElement("span");badge.className="dealer-avatar";badge.textContent=(item.key||"D")[0].toUpperCase();head.append(name,badge);const price=document.createElement("div");price.className="dealer-price";price.textContent=item.value;card.append(head,price);if(priceNumber(item.value)===low){const tag=document.createElement("span");tag.className="best-tag";tag.textContent="✦ Lowest sample price";card.append(tag)}else{const caption=document.createElement("span");caption.className="price-caption";caption.textContent=isDemo?"Illustrative sample quote":"Returned price";card.append(caption)}results.append(card)});$("result-count").textContent=(isDemo?"SAMPLE DATA · ":"")+items.length+" DEALERS";$("pricing-service-state").textContent=isDemo?"Demo fallback":"Connected";$("pricing-service-state").className="service-state"+(isDemo?"":" good")}
 async function compare(){const product=productSelect.value;if(!product)return;compareBtn.disabled=true;compareBtn.innerHTML="Comparing…";try{const base=clean(config().pricing);if(!base)throw Error("No pricing service URL");const data=await getJson(base+"/allprice/"+encodeURIComponent(product));if(!Array.isArray(data.prices)||!data.prices.length)throw Error("No prices");render(data.prices,false)}catch{render((DEMO_PRICES[product]||DEMO_PRICES.Laptop).map(x=>({...x})),true)}finally{compareBtn.disabled=productSelect.disabled;compareBtn.innerHTML='Compare prices <span>↗</span>'}}
 function toggleSettings(){const panel=$("connections");const visible=panel.classList.contains("hidden");panel.classList.toggle("hidden",!visible);$("settings-toggle").setAttribute("aria-expanded",String(visible));if(visible){$("products-url").value=config().products;$("pricing-url").value=config().pricing;panel.scrollIntoView({behavior:"smooth",block:"nearest"})}}
 $("settings-toggle").addEventListener("click",toggleSettings);$("close-settings").addEventListener("click",toggleSettings);
 $("save-settings").addEventListener("click",()=>{const product=clean($("products-url").value),pricing=clean($("pricing-url").value);localStorage.setItem("pricescope-products-url",product);localStorage.setItem("pricescope-pricing-url",pricing);location.reload()});
 $("reset-settings").addEventListener("click",()=>{localStorage.removeItem("pricescope-products-url");localStorage.removeItem("pricescope-pricing-url");location.reload()});
 document.querySelectorAll(".category-card").forEach(card=>card.addEventListener("click",()=>{const value=card.dataset.product;if(productSelect.disabled&&productSelect.options.length===0)return;productSelect.value=value;document.getElementById("compare").scrollIntoView({behavior:"smooth",block:"start"});compareBtn.disabled=!productSelect.value;}));
 productSelect.addEventListener("change",()=>compareBtn.disabled=!productSelect.value);
 compareBtn.addEventListener("click",compare);loadCatalogue();
})();