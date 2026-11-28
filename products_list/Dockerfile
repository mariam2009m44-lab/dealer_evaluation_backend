# Adapted from IBM Developer Skills Network course starter; modified for portfolio learning by repository owner (November 2026).
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app.py products.json ./\nCOPY static ./static

ENV PORT=5000
EXPOSE 5000

CMD ["python", "app.py"]
