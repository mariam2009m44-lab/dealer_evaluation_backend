# Affiliate setup (PriceScope)

PriceScope links each product to its verified product page on Amazon.eg, Noon (Egypt) and Jumia (Egypt) where one exists (the `links` map on each product in `frontend/app.js`); products without a verified page fall back to the store's search for that product.
Prices: the site never scrapes or invents store prices. `frontend/prices.json` holds prices you verified by hand or got from an approved API/feed (each entry: price in EGP, date YYYY-MM-DD, source). It ships empty. Visitors can also type the price they see; that is kept only in their browser. Prices are always labeled indicative with a date.
To plug in an approved source later (for example the Amazon Associates API after approval), change `PriceLayer.load()` in `frontend/app.js` so it fills `PriceLayer.data` in the same shape.
Ordering: the cart and order steps never take payment; the last step opens each product's store page (with your affiliate settings applied).

Affiliate settings live in `frontend/index.html`:

```js
window.AFFILIATE = {
  amazon: { tag: '' },   // Amazon Associates tracking ID, for example 'yourid-21'
  noon:   { wrap: '' },  // tracking link template containing {url}
  jumia:  { wrap: '' }   // tracking link template containing {url}
};
```

- `amazon.tag` is added to every Amazon.eg link as `&tag=...`.
- `wrap` is for programs that give you a tracking-link template. Put `{url}` where the store URL goes.
- Leave a value empty and that store link stays a normal link (no commission).

Only fill these after the program has approved your account. Read each program's rules first
(Amazon requires an affiliate disclosure and does not allow showing prices copied from its pages without its API).
