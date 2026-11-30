from django.core.management.base import BaseCommand
from dealers.models import Dealer, CarMake, CarModel

DEALERS = [
    (1, "North Star Motors", "Wichita", "Kansas", "1200 E Central Ave"),
    (2, "Prairie Auto Group", "Topeka", "Kansas", "400 SW 10th Ave"),
    (3, "Metro Car Center", "Kansas City", "Missouri", "800 Main St"),
    (4, "Sunrise Auto", "Dallas", "Texas", "90 Market Road"),
]
CARS = {
    "Toyota": ["Camry", "Corolla", "RAV4"],
    "Honda": ["Civic", "Accord", "CR-V"],
    "Ford": ["Mustang", "F-150", "Escape"],
    "BMW": ["3 Series", "X5"],
}
class Command(BaseCommand):
    help = "Load sample dealers and car makes/models for local demonstration."
    def handle(self, *args, **kwargs):
        for dealer_id, name, city, state, address in DEALERS:
            Dealer.objects.update_or_create(external_id=dealer_id, defaults={"name": name, "city": city, "state": state, "address": address})
        for make_name, models in CARS.items():
            make, _ = CarMake.objects.get_or_create(name=make_name)
            for model_name in models:
                CarModel.objects.get_or_create(make=make, name=model_name, year=2025)
        self.stdout.write(self.style.SUCCESS("Demo dealers and car models loaded."))
