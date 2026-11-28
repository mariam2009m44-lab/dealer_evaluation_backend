(() => {
  const DEFAULT_PRODUCTS_URL = "http://localhost:5000";
  const DEFAULT_PRICING_URL = "http://localhost:8080";
  const $ = (id) => document.getElementById(id);
  const select = $("product-select");
  const compare = $("compare-btn");
  const results = $("results");
  const statusText = $("status-text");
  const statusDot = $("catalogue-status");
  let products = [];

  function getConfig() {
    return {
      productsUrl: localStorage.getItem("pricescope-products-url") || DEFAULT_PRODUCTS_URL,
      pricingUrl: localStorage.getItem("pricescope-pricing-url") || DEFAULT_PRICING_URL
    };
  }
  function baseUrl(value) { return value.trim().replace(/\/+$/, ""); }
  function setStatus(message, state) {
    statusText.textContent = message;
    statusDot.className = "status-dot" + (state ? " " + state : "");
  }
  async function getJson(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error("API returned HTTP " + response.status);
    return response.json();
  }
  async function connectCatalogue() {
    const config = getConfig();
    select.disabled = true;
    compare.disabled = true;
    setStatus("Connecting to Product Catalogue…", "");
    try {
      const data = await getJson(baseUrl(config.productsUrl) + "/products");
      products = Array.isArray(data.products) ? data.products : [];
      select.replaceChildren();
      products.forEach((name) => {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        select.appendChild(option);
      });
      $("product-count").textContent = products.length + " items";
      select.disabled = products.length === 0;
      compare.disabled = products.length === 0;
      setStatus("Product Catalogue connected", "ok");
    } catch (error) {
      products = [];
      select.replaceChildren(new Option("Could not load products", ""));
      $("product-count").textContent = "Unavailable";
      setStatus("Catalogue connection failed — check API settings", "error");
      showMessage("Service unavailable", "Unable to load catalogue. Check the API URL and that the service is running.");
    }
  }
  function showMessage(title, description) {
    results.replaceChildren();
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const h = document.createElement("h3");
    h.textContent = title;
    const p = document.createElement("p");
    p.textContent = description;
    empty.append(h, p);
    results.appendChild(empty);
  }
  function renderPrices(priceList) {
    results.replaceChildren();
    const sorted = [...priceList].sort((a, b) => Number(String(a.value).replace(/[^\d.]/g, "")) - Number(String(b.value).replace(/[^\d.]/g, "")));
    const bestDealer = sorted.length ? sorted[0].key : null;
    sorted.forEach((item) => {
      const card = document.createElement("article");
      card.className = "result-card" + (item.key === bestDealer ? " best" : "");
      const dealer = document.createElement("div");
      dealer.className = "dealer-name";
      dealer.textContent = item.key;
      const price = document.createElement("div");
      price.className = "price";
      price.textContent = item.value;
      card.append(dealer, price);
      if (item.key === bestDealer) {
        const tag = document.createElement("div");
        tag.className = "best-label";
        tag.textContent = "Lowest sample price";
        card.appendChild(tag);
      }
      results.appendChild(card);
    });
    $("result-count").textContent = sorted.length + " dealers";
  }
  async function comparePrices() {
    const product = select.value;
    if (!product) return;
    const config = getConfig();
    compare.disabled = true;
    compare.textContent = "Loading comparison…";
    showMessage("Fetching prices", "Contacting the Dealer Pricing service…");
    try {
      const url = baseUrl(config.pricingUrl) + "/allprice/" + encodeURIComponent(product);
      const data = await getJson(url);
      if (!Array.isArray(data.prices) || data.prices.length === 0) {
        showMessage("No prices available", "The service did not return dealer prices for this product.");
        $("result-count").textContent = "0 dealers";
      } else {
        renderPrices(data.prices);
      }
    } catch (error) {
      showMessage("Pricing service unavailable", "Check the Dealer Pricing API URL and confirm the service is running.");
      $("result-count").textContent = "Unavailable";
    } finally {
      compare.disabled = select.disabled;
      compare.innerHTML = "Compare prices <span>→</span>";
    }
  }
  $("settings-toggle").addEventListener("click", () => {
    const panel = $("settings-panel");
    const visible = panel.classList.toggle("hidden") === false;
    $("settings-toggle").setAttribute("aria-expanded", String(visible));
    const config = getConfig();
    $("products-url").value = config.productsUrl;
    $("pricing-url").value = config.pricingUrl;
  });
  $("save-settings").addEventListener("click", () => {
    localStorage.setItem("pricescope-products-url", baseUrl($("products-url").value) || DEFAULT_PRODUCTS_URL);
    localStorage.setItem("pricescope-pricing-url", baseUrl($("pricing-url").value) || DEFAULT_PRICING_URL);
    connectCatalogue();
  });
  $("reset-settings").addEventListener("click", () => {
    localStorage.removeItem("pricescope-products-url");
    localStorage.removeItem("pricescope-pricing-url");
    $("products-url").value = DEFAULT_PRODUCTS_URL;
    $("pricing-url").value = DEFAULT_PRICING_URL;
    connectCatalogue();
  });
  compare.addEventListener("click", comparePrices);
  connectCatalogue();
})();