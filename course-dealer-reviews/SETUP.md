# Course Project Run Guide

> Run from the folder `course-dealer-reviews`. The existing PriceScope project in the repository root is preserved.

## Express API (Terminal 1)
```bash
cd services/dealer-api
npm install
npm test
npm start
```
API at `http://localhost:3001`. Useful URLs:
- `/health`
- `/fetchDealers`
- `/fetchDealers/Kansas`
- `/fetchDealer/1`
- `/fetchReviews/dealer/1`
- `/analyze/Great%20service`

## Django (Terminal 2)
```bash
cd server
python -m venv .venv
# Windows:
.venv\\Scripts\\activate
# macOS/Linux:
# source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo
python manage.py createsuperuser
python manage.py runserver
```
Django at `http://127.0.0.1:8000`. Screenshots should be captured only after the server and pages have been checked in the browser.

## React UI (Terminal 3, optional)
```bash
cd frontend
npm install
npm run dev
```
React dev server is at `http://localhost:5173`. The React forms are UI samples; working account creation and login are provided by Django.

## MongoDB
Set `MONGODB_URI` and optionally `MONGODB_DB` in the environment for persistent Mongo-backed dealer and review reads/writes. Without a URI, the API uses its included sample dataset. Never commit credentials.

## Deployment
Deployment is not yet performed. Add hosting URLs only after publishing and verifying the Django and API services. Keep `DJANGO_SECRET_KEY`, Mongo credentials, and other secrets in hosting environment variables.
