(() => {
  const DEFAULT_PRODUCTS_URL = "";
  const DEFAULT_PRICING_URL = "";
  const $ = (id) => document.getElementById(id);
  const productSelect = $("product-select");
  const compareButton = $("compare-btn");
  const resultArea = $("results");
  let currentProducts = [];

  const config = () => ({
    products: localStorage.getItem("pricescope-products-url") ?? DEFAULT_PRODUCTS_URL,
    pricing: localStorage.getItem("pricescope-pricing-url") ?? DEFAULT_PRICING_URL
  });
  const cleanUrl = (url) => String(url || "").trim().replace(/\/+$/, "");
  const setStatus = (message, state = "") => {
    $("status-text").textContent = message;
    $("catalogue-status").className = "connection-dot" + (state ? " " + state : "");
  };
  async function requestJson(url) {
    const response = await fetch(url, { headers: { Accept: "application/json" } });
    let payload;
    try { payload = await response.json(); } catch { payload = {}; }
    if (!response.ok) throw new Error(payload.message || `Request failed (${response.status})`);
    return payload;
  }
  function showEmpty(title, message) {
    resultArea.replaceChildren();
    const box = document.createElement("div");
    box.className = "empty-state";
    const symbol = document.createElement("div");
    symbol.className = "empty-symbol";
    symbol.textContent = "↗";
    const heading = document.createElement("h3");
    heading.textContent = title;
    const paragraph = document.createElement("p");
    paragraph.textContent = message;
    box.append(symbol, heading, paragraph);
    resultArea.append(box);
  }
  async function loadProducts() {
    productSelect.disabled = true;
    compareButton.disabled = true;
    setStatus("Connecting to product catalogue…");
    try {
      const response = await requestJson((cleanUrl(config().products) || "") + "/products");
      currentProducts = Array.isArray(response.products) ? response.products : [];
      productSelect.replaceChildren();
      currentProducts.forEach((product) => {
        const option = document.createElement("option");
        option.value = product;
        option.textContent = product;
        productSelect.append(option);
      });
      $("product-count").textContent = currentProducts.length + " products";
      productSelect.disabled = currentProducts.length === 0;
      compareButton.disabled = currentProducts.length === 0;
      setStatus("Catalogue service connected", "connected");
      if (!currentProducts.length) showEmpty("No products found", "The catalogue returned an empty product list.");
    } catch (error) {
      currentProducts = [];
      productSelect.replaceChildren(new Option("Catalogue unavailable", ""));
      $("product-count").textContent = "Unavailable";
      setStatus("Could not connect to product catalogue", "error");
      showEmpty("Catalogue connection failed", "Open Settings to check the Product Catalogue URL, then try again.");
    }
  }
  function numericPrice(value) {
    const n = Number(String(value).replace(/[^0-9.\-]/g, ""));
    return Number.isFinite(n) ? n : Infinity;
  }
  function renderPrices(items) {
    const prices = [...items].sort((a,b) => numericPrice(a.value) - numericPrice(b.value));
    const minimum = prices.length ? numericPrice(prices[0].value) : Infinity;
    resultArea.replaceChildren();
    prices.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "result-card" + (numericPrice(item.value) === minimum ? " best" : "");
      card.style.animationDelay = (index * 45) + "ms";
      const row = document.createElement("div");
      row.className = "dealer-row";
      const dealer = document.createElement("span");
      dealer.className = "dealer-name";
      dealer.textContent = item.key || "Dealer";
      const logo = document.createElement("span");
      logo.className = "dealer-logo";
      logo.textContent = (item.key || "D").trim().charAt(0).toUpperCase();
      row.append(dealer, logo);
      const price = document.createElement("div");
      price.className = "price";
      price.textContent = item.value;
      card.append(row, price);
      if (numericPrice(item.value) === minimum) {
        const best = document.createElement("span");
        best.className = "best-label";
        best.textContent = "✦ Lowest returned price";
        card.append(best);
      } else {
        const meta = document.createElement("span");
        meta.className = "price-meta";
        meta.textContent = "Sample dealer quote";
        card.append(meta);
      }
      resultArea.append(card);
    });
    $("result-count").textContent = prices.length + " dealers found";
    $("comparison-note").classList.remove("hidden");
  }
  async function comparePrices() {
    const product = productSelect.value;
    if (!product) return;
    compareButton.disabled = true;
    compareButton.textContent = "Comparing…";
    $("comparison-note").classList.add("hidden");
    showEmpty("Checking dealer prices", "Requesting the comparison from the Dealer Pricing service.");
    try {
      const pricingBase = cleanUrl(config().pricing);\n      if (!pricingBase) throw new Error("Configure the Dealer Pricing URL first.");\n      const endpoint = pricingBase + "/allprice/" + encodeURIComponent(product);
      const payload = await requestJson(endpoint);
      if (!Array.isArray(payload.prices) || payload.prices.length === 0) {
        $("result-count").textContent = "No results";
        showEmpty("No dealer prices found", "No prices were returned for this product.");
      } else renderPrices(payload.prices);
    } catch {
      $("result-count").textContent = "Connection issue";
      showEmpty("Dealer Pricing service unavailable", "Check the service URL in Settings and make sure the deployment is running.");
    } finally {
      compareButton.disabled = productSelect.disabled;
      compareButton.innerHTML = 'Compare prices <span>↗</span>';
    }
  }
  function openSettings() {
    const panel = $("settings-panel");
    const show = panel.classList.contains("hidden");
    panel.classList.toggle("hidden", !show);
    $("settings-toggle").setAttribute("aria-expanded", String(show));
    if (show) {
      const saved = config();
      $("products-url").value = saved.products;
      $("pricing-url").value = saved.pricing;
      panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
  $("settings-toggle").addEventListener("click", openSettings);
  $("close-settings").addEventListener("click", openSettings);
  $("save-settings").addEventListener("click", () => {
    const products = cleanUrl($("products-url").value);
    const pricing = cleanUrl($("pricing-url").value);
    if (!products || !pricing) return;
    localStorage.setItem("pricescope-products-url", products);
    localStorage.setItem("pricescope-pricing-url", pricing);
    loadProducts();
  });
  $("reset-settings").addEventListener("click", () => {
    localStorage.removeItem("pricescope-products-url");
    localStorage.removeItem("pricescope-pricing-url");
    $("products-url").value = DEFAULT_PRODUCTS_URL;
    $("pricing-url").value = DEFAULT_PRICING_URL;
    loadProducts();
  });
  $("retry-btn").addEventListener("click", loadProducts);
  compareButton.addEventListener("click", comparePrices);
  loadProducts();
})();