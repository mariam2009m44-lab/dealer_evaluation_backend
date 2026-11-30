from django.db import models
from django.contrib.auth.models import User

class CarMake(models.Model):
    name = models.CharField(max_length=80, unique=True)
    def __str__(self): return self.name

class CarModel(models.Model):
    make = models.ForeignKey(CarMake, on_delete=models.CASCADE, related_name="models")
    name = models.CharField(max_length=80)
    year = models.PositiveIntegerField(default=2025)
    def __str__(self): return f"{self.make} {self.name} ({self.year})"

class Dealer(models.Model):
    external_id = models.PositiveIntegerField(unique=True)
    name = models.CharField(max_length=150)
    city = models.CharField(max_length=80)
    state = models.CharField(max_length=80)
    address = models.CharField(max_length=200, blank=True)
    website = models.URLField(blank=True)
    def __str__(self): return self.name

class Review(models.Model):
    dealer = models.ForeignKey(Dealer, on_delete=models.CASCADE, related_name="reviews")
    author = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    name = models.CharField(max_length=100, blank=True)
    review = models.TextField()
    rating = models.PositiveSmallIntegerField(default=5)
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self): return f"Review for {self.dealer} ({self.rating}/5)"
