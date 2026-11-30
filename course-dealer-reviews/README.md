# Dealer Evaluation & Reviews — Course Project

This implementation is in a separate folder so the existing PriceScope project in the repository root is not overwritten.

## Features included
- Django pages for home, About, Contact, login, logout, registration, dealer listings and state filtering, dealer details/reviews, review submission, car catalog, and sentiment UI.
- Django admin models for dealers, reviews, car makes and models.
- Express API with dealer/review endpoints and sentiment analysis.
- Optional MongoDB persistence via `MONGODB_URI`; bundled sample data works without a database.
- React components for Register (five required fields) and Login, plus a small Vite UI for dealers, reviews, state filtering, and sentiment.
- GitHub Actions CI workflow for API tests, Django checks, and React build.

## Run locally
See [SETUP.md](SETUP.md) for commands.

## Status
Code scaffold and local demo data are committed. Local runtime checks and deployment still need to be performed on a computer with Python/Node installed. Deployment links and screenshots are intentionally not claimed until verified.

## Repository
`https://github.com/mariam2009m44-lab/dealer_evaluation_backend`
