# Course Project Run Guide

Start each command from the repository root unless noted. The implementation lives in the `course-dealer-reviews` folder; the existing PriceScope app is preserved.

## 1. Express API (Terminal 1)
```bash
cd course-dealer-reviews/services/dealer-api
npm install
npm test
npm start
```
API base: `http://localhost:3001`
- `/health`
- `/fetchDealers`
- `/fetchDealers/Kansas`
- `/fetchDealer/1`
- `/fetchReviews/dealer/1`
- `/analyze/Great%20service`

## 2. Django (Terminal 2)
```bash
cd course-dealer-reviews/server
python -m venv .venv
# Windows PowerShell:
.venv\\Scripts\\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo
python manage.py createsuperuser
python manage.py runserver
```
Django: `http://127.0.0.1:8000`
- Homepage: `/` or `/get_dealers/`
- Kansas filter: `/get_dealers/Kansas/`
- Car models JSON: `/get_cars/`
- Django admin: `/admin/`

## 3. React UI (Terminal 3, optional)
```bash
cd course-dealer-reviews/frontend
npm install
npm run dev
```
React: `http://localhost:5173`. The React auth forms are UI examples; Django pages provide working account registration and login.

## 4. MongoDB
Set `MONGODB_URI` and optionally `MONGODB_DB` for Mongo-backed API data. Without a URI, the Express API uses bundled sample records. Never commit secrets.

## 5. Docker Compose
```bash
cd course-dealer-reviews
docker compose up --build
```
The Django container runs migrations, seeds sample data, and serves with Gunicorn. The local demo admin user must be created manually for admin screenshots.

## Deployment
No cloud deployment has been completed or verified yet. Only add a deployment URL after the services are actually published. Hosting requires environment variables for secret key, allowed hosts, CSRF trusted origins, and MongoDB if persistent storage is desired.
