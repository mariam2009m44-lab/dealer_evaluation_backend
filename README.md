# Dealer Price Comparison — Backend Microservices

[![Python tests](https://github.com/mariam2009m44-lab/dealer_evaluation_backend/actions/workflows/ci.yml/badge.svg)](https://github.com/mariam2009m44-lab/dealer_evaluation_backend/actions/workflows/ci.yml)

A learning and portfolio enhancement project that demonstrates a small **microservices architecture** for product and dealer-price lookup. The backend contains two independently runnable services: a Python/Flask product catalogue and a Node.js/Express pricing API.

> **Project status:** Portfolio-enhanced course project. Deployment URLs and screenshots will be added only after a real deployment is completed and verified.
>
> **Attribution:** This repository is based on the IBM Developer Skills Network dealer-evaluation course starter. The original Apache-2.0 license is retained. Enhancements and documentation are being added for learning and portfolio presentation; this is not presented as an original commercial product.

## Architecture

```mermaid
flowchart LR
  UI[Frontend / Dealer Evaluation UI]
  P[Product Catalogue Service<br/>Python + Flask]
  D[Dealer Pricing Service<br/>Node.js + Express]
  PD[(products.json)]
  DD[(dealers.json)]
  UI -->|GET products, dealers| P
  UI -->|GET individual / all prices| D
  P --> PD
  D --> DD
```

Each service can be built and deployed independently. The frontend uses each service's URL as its own API base URL.

## Services

| Service | Runtime | Directory | Purpose |
|---|---|---|---|
| Product Catalogue | Python / Flask | `products_list/` | Lists products and dealers that sell a selected product |
| Dealer Pricing | Node.js / Express | `dealer_details/` | Returns a selected dealer's price or all available dealer prices |

## API reference

### Product Catalogue (Python)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health/readiness response |
| GET | `/products` | Product names |
| GET | `/getdealers/<product>` | Dealers that carry the selected product |

### Dealer Pricing (Node.js)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health/readiness response |
| GET | `/price/<dealer>/<product>` | Price at one dealer |
| GET | `/allprice/<product>` | All available prices for a product |

Examples (run locally after starting each service):

```bash
curl http://localhost:5000/health
curl http://localhost:5000/products
curl http://localhost:5000/getdealers/Laptop
curl http://localhost:8080/health
curl http://localhost:8080/allprice/Headphones
curl http://localhost:8080/price/Binglee/Headphones
``

Responses are JSON. Product/dealer names are matched case-insensitively in the enhanced API. Price values are sample catalogue data, not live retail prices.

## Run locally

### 1. Python service

```bash
cd products_list
python -m venv .venv
# macOS/Linux:
source .venv/bin/activate
# Windows PowerShell:
# .venv\\Scripts\\Activate.ps1
pip install -r requirements.txt pytest
python app.py
``

By default, the service listens on port `5000`. Set `PORT` to override it.

### 2. Node.js service

```bash
cd dealer_details
npm install
npm start
``

The service listens on port `8080` by default. Set `PORT` to override it.

## Run both services with Docker Compose

From the repository root, start both services together:

```bash
docker compose up --build
```

- Product Catalogue: `http://localhost:5000`
- Dealer Pricing: `http://localhost:8080`

Stop the stack with `docker compose down`.

## Container builds

Build from each service's own directory so the Dockerfile's relative paths resolve correctly.

```bash
# Python
cd products_list
docker build -t dealer-products:local .
docker run --rm -p 5000:5000 -e PORT=5000 dealer-products:local

# Node.js (in a separate terminal)
cd dealer_details
docker build -t dealer-pricing:local .
docker run --rm -p 8080:8080 -e PORT=8080 dealer-pricing:local
``

## Tests

Install the test runner along with the service dependencies, then run the Python test suite from `products_list/`:

```bash
python -m pytest
``

Run the Node tests from `dealer_details/`:

```bash
npm test
``

Continuous integration runs the service checks on pushes and pull requests.

## Portfolio frontend

A small static UI is included in `frontend/`. It loads products from the Python API and dealer prices from the Node API, with configurable API base URLs in its settings panel. Run a static server from that folder (e.g. `python -m http.server 5173`) and open `http://localhost:5173`. It defaults to local API URLs; hosted use requires setting the deployed URLs in the UI.

See [deployment checklist](docs/deployment-checklist.md) for local verification and cloud deployment steps.

## Deploy to IBM Cloud Code Engine

The course lab deploys each backend as a separate Code Engine application. Follow the lab's prescribed build/deployment process, configure the service port, and verify the health endpoint and API endpoints before connecting the frontend.

Deployment status: **not yet verified**. Add the actual Code Engine URLs here after deploying; do not use placeholder URLs as portfolio evidence.

## Data & limitations

- Product and dealer catalogues are static JSON sample data.
- Prices are illustrative and are not live, verified market prices.
- This project is a learning demo; it does not provide accounts, checkout, payment, or retailer integrations.
- The course frontend may depend on specific response shapes. Keep the documented endpoints and verify the full integrated app after any API change.

## Repository layout

```
.
├── products_list/
│   ├── app.py
│   ├── products.json
│   ├── requirements.txt
│   ├── Dockerfile
│   └── tests/
├── dealer_details/
│   ├── server.js
│   ├── package.json
│   ├── Dockerfile
│   └── utils/
│       └── dealers.json
├── docs/
│   └── openapi.yaml
├── docker-compose.yml
├── .github/workflows/
└── README.md
```

## License

The starter project is distributed under the Apache License 2.0. See [LICENSE](LICENSE) and preserve the upstream attribution when redistributing derivative work.


## Image credits

Product photos are from Wikimedia Commons under free licences. See [CREDITS.md](CREDITS.md) for authors and licences.

## Stores and affiliate links
Products link to verified product pages on Amazon.eg, Noon (Egypt) and Jumia (Egypt) where available, otherwise to the store's search for the product. No store prices are stored or displayed. See `AFFILIATE.md` to add affiliate tracking.


## Course project: Dealer Evaluation & Reviews

A separate Django/React + Express/Mongo implementation for the peer-graded Dealer Evaluation assignment is being built in [`course-dealer-reviews/`](course-dealer-reviews/). See [run instructions](course-dealer-reviews/SETUP.md). The original PriceScope project remains in the repository root.
