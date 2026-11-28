# Deployment checklist

## Local integrated demo

1. Install Python 3.11+, Node.js 20+, and Docker Compose.
2. From repository root, run `docker compose up --build`.
3. Verify Product Catalogue: `http://localhost:5000/health` and `/products`.
4. Verify Dealer Pricing: `http://localhost:8080/health` and `/allprice/Headphones`.
5. Serve the `frontend/` folder using a static server (for example, from that directory run `python -m http.server 5173`).
6. Open `http://localhost:5173`, choose API settings, confirm local URLs, and compare a product.
7. Capture screenshots only after the flow is actually verified.

## IBM Cloud Code Engine (course deployment)

Deploy each backend service separately following the current course lab. Check the cloud provider's pricing/free-tier details before creating resources; cloud resources can incur charges. Use the account only with account-owner permission and appropriate adult guidance.

For each service:
- Deploy using the lab-supported source/build method.
- Configure Product Catalogue port `5000`, Dealer Pricing port `8080`, or the platform's `PORT` environment setting where supported.
- Set public access only as required by the course integration.
- Wait for the platform to report success and copy the real service URL.
- Verify health and API routes.

## Connect frontend

1. Open the frontend and click **API settings**.
2. Enter the verified Product Catalogue URL.
3. Enter the verified Dealer Pricing URL.
4. Save and reconnect; the catalogue should load.
5. Select a product and click **Compare prices**.
6. Verify cards render and lowest sample price is marked.
7. Refresh to verify settings persist in browser storage.
8. Do not call a service deployed until its URL and health route are confirmed.

## Evidence checklist

- Product Catalogue deployment page with successful status.
- Dealer Pricing deployment page with successful status.
- Health and API responses.
- Integrated frontend with results displayed.
- Screenshots must be genuine, not fabricated.

## Troubleshooting

- Catalogue issue: verify its URL, route, deployment status, and CORS.
- Pricing issue: verify base URL and `/allprice/<product>` route.
- CORS error: this learning demo currently permits cross-origin requests; production should restrict origins to the hosted frontend.
- 404 product: use a name returned by `/products`; lookup is case-insensitive.
- Hosted frontend cannot use `localhost` for cloud backends; set actual service URLs in API settings.
