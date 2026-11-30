from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.shortcuts import render, redirect, get_object_or_404
from .forms import RegisterForm
from .models import Dealer, Review, CarMake, CarModel
import os
import requests

def home(request):
    dealers = Dealer.objects.all()
    return render(request, "dealers/home.html", {"dealers": dealers, "state_filter": ""})

def about(request): return render(request, "about.html")
def contact(request): return render(request, "contact.html")

def login_view(request):
    if request.method == "POST":
        user = authenticate(request, username=request.POST.get("username"), password=request.POST.get("password"))
        if user:
            login(request, user)
            messages.success(request, "Signed in successfully.")
            return redirect("home")
        messages.error(request, "Invalid username or password.")
    return render(request, "dealers/login.html")

def logout_view(request):
    logout(request)
    messages.info(request, "You have been logged out.")
    return redirect("home")

def register_view(request):
    form = RegisterForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        form.save()
        messages.success(request, "Account created. Please log in.")
        return redirect("login")
    error = "; ".join(str(e) for errors in form.errors.values() for e in errors) if form.errors else ""
    return render(request, "dealers/register.html", {"form": form, "error": error})

def dealers_page(request, state=None):
    state = (state or request.GET.get("state", "")).strip()
    dealers = Dealer.objects.filter(state__iexact=state) if state else Dealer.objects.all()
    return render(request, "dealers/home.html", {"dealers": dealers, "state_filter": state})

def get_dealers_api(request, state=None):
    qs = Dealer.objects.filter(state__iexact=state) if state else Dealer.objects.all()
    return JsonResponse({"dealers":[{"id":d.external_id,"name":d.name,"city":d.city,"state":d.state,"address":d.address} for d in qs]})

def get_cars_api(request):
    rows=[]
    for make in CarMake.objects.prefetch_related("models").all():
        rows.append({"make":make.name,"models":[{"name":m.name,"year":m.year} for m in make.models.all()]})
    return JsonResponse({"car_makes":rows})

def dealer_detail(request, dealer_id):
    dealer = get_object_or_404(Dealer, external_id=dealer_id)
    return render(request, "dealers/detail.html", {"dealer": dealer, "reviews": dealer.reviews.all().order_by("-created_at")})

@login_required
def review_form(request, dealer_id):
    dealer = get_object_or_404(Dealer, external_id=dealer_id)
    return render(request, "dealers/review_form.html", {"dealer": dealer})

@login_required
def review_create(request):
    if request.method != "POST": return redirect("home")
    dealer = get_object_or_404(Dealer, external_id=request.POST.get("dealer_id"))
    text = request.POST.get("review", "").strip()
    try:
        rating = int(request.POST.get("rating", "5"))
    except ValueError:
        rating = 0
    if not text or rating not in range(1, 6):
        messages.error(request, "Enter a review and select a rating from 1 to 5.")
        return redirect("review-form", dealer_id=dealer.external_id)
    Review.objects.create(dealer=dealer, author=request.user, name=request.user.get_username(), review=text, rating=rating)
    api_url = os.environ.get("DEALER_API_URL", "http://localhost:3001")
    try:
        requests.post(api_url.rstrip("/") + "/insertReview", json={"dealerId": dealer.external_id, "name": request.user.get_username(), "review": text, "rating": rating}, timeout=2)
    except requests.RequestException:
        pass
    messages.success(request, "Review submitted.")
    return redirect("dealer-detail", dealer_id=dealer.external_id)

def cars_page(request):
    return render(request, "dealers/cars.html", {"makes": CarMake.objects.prefetch_related("models").all()})

def sentiment_page(request):
    text = request.GET.get("text", "").strip()
    result = None
    score = None
    if text:
        positives = ("great", "excellent", "good", "helpful", "wonderful", "amazing", "رائع", "ممتاز", "جيد")
        negatives = ("bad", "poor", "terrible", "awful", "rude", "slow", "سيء", "سيئة", "وحش")
        low = text.lower()
        pos = sum(1 for word in positives if word in low)
        neg = sum(1 for word in negatives if word in low)
        result = "positive" if pos > neg else "negative" if neg > pos else "neutral"
        score = pos - neg
    return render(request, "dealers/sentiment.html", {"text": text, "sentiment": result, "score": score})
