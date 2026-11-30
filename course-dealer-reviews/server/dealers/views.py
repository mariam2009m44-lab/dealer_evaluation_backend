from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth.decorators import login_required
from django.shortcuts import render, redirect, get_object_or_404
from .models import Dealer, Review, CarMake, CarModel

def home(request):
    dealers = Dealer.objects.all()
    return render(request, "dealers/home.html", {"dealers": dealers})

def about(request): return render(request, "about.html")
def contact(request): return render(request, "contact.html")

def login_view(request):
    if request.method == "POST":
        user = authenticate(request, username=request.POST.get("username"), password=request.POST.get("password"))
        if user:
            login(request, user)
            return redirect("home")
        messages.error(request, "Invalid username or password.")
    return render(request, "dealers/login.html")

def logout_view(request):
    logout(request)
    messages.info(request, "You have been logged out.")
    return redirect("home")

def register_view(request):
    form = UserCreationForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        form.save()
        messages.success(request, "Account created. Please log in.")
        return redirect("login")
    return render(request, "dealers/register.html", {"form": form})

def dealers_page(request):
    state = request.GET.get("state", "").strip()
    dealers = Dealer.objects.filter(state__iexact=state) if state else Dealer.objects.all()
    return render(request, "dealers/home.html", {"dealers": dealers, "state_filter": state})

def dealer_detail(request, dealer_id):
    dealer = get_object_or_404(Dealer, external_id=dealer_id)
    return render(request, "dealers/detail.html", {"dealer": dealer, "reviews": dealer.reviews.all()})

@login_required
def review_form(request, dealer_id):
    dealer = get_object_or_404(Dealer, external_id=dealer_id)
    return render(request, "dealers/review_form.html", {"dealer": dealer})

@login_required
def review_create(request):
    if request.method != "POST": return redirect("home")
    dealer = get_object_or_404(Dealer, external_id=request.POST.get("dealer_id"))
    text = request.POST.get("review", "").strip()
    rating = int(request.POST.get("rating", "5"))
    if not text or rating not in range(1, 6):
        messages.error(request, "Enter a review and select a rating from 1 to 5.")
        return redirect("review-form", dealer_id=dealer.external_id)
    Review.objects.create(dealer=dealer, author=request.user, name=request.user.get_username(), review=text, rating=rating)
    messages.success(request, "Review submitted.")
    return redirect("dealer-detail", dealer_id=dealer.external_id)

def cars_page(request):
    return render(request, "dealers/cars.html", {"makes": CarMake.objects.prefetch_related("models").all()})

def sentiment_page(request):
    return render(request, "dealers/sentiment.html")
