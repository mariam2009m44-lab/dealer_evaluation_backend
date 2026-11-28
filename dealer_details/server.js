// Adapted from IBM Developer Skills Network course starter; modified for portfolio learning by repository owner (November 2026).
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const catalogue = require("./utils/dealers.json");

function findDealer(name) {
  return catalogue.dealers.find(
    (dealer) => dealer.Dealer.toLowerCase() === name.toLowerCase()
  );
}

function findProductPrice(dealer, productName) {
  const actualProduct = Object.keys(dealer.products).find(
    (name) => name.toLowerCase() === productName.toLowerCase()
  );
  return actualProduct ? dealer.products[actualProduct] : undefined;
}

app.get("/health", (_request, response) => {
  response.json({ status: "ok", service: "dealer-pricing" });
});

app.get("/price/:dealer/:product", (request, response) => {
  const dealer = findDealer(request.params.dealer);
  const product = request.params.product;

  if (!dealer) {
    return response.status(404).json({
      message: "The product is not available with this dealer",
    });
  }

  const price = findProductPrice(dealer, product);
  if (price === undefined) {
    return response.status(404).json({
      message: `${product} is not available with ${dealer.Dealer}`,
    });
  }

  return response.json({
    message: `${product} costs ${price} at ${dealer.Dealer}`,
  });
});

app.get("/allprice/:product", (request, response) => {
  const productName = request.params.product;
  const prices = catalogue.dealers.reduce((results, dealer) => {
    const price = findProductPrice(dealer, productName);
    if (price !== undefined) {
      results.push({ key: dealer.Dealer, value: price });
    }
    return results;
  }, []);

  if (prices.length === 0) {
    return response.status(404).json({
      message: "The product is not available with any dealer",
    });
  }

  return response.json({ prices });
});

const port = Number(process.env.PORT || 8080);
if (require.main === module) {
  app.listen(port, "0.0.0.0", () => {
    console.log(`Dealer Pricing service listening on port ${port}`);
  });
}

module.exports = app;
