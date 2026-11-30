from django.core.management.base import BaseCommand
from dealers.models import Dealer, CarMake, CarModel, Review

DEALERS = [
    (1, "North Star Motors", "Wichita", "Kansas", "1200 E Central Ave", [
        ("Alex", 5, "Great service and clear communication."),
        ("Taylor", 4, "Helpful staff and a good selection."),
    ]),
    (2, "Prairie Auto Group", "Topeka", "Kansas", "400 SW 10th Ave", [
        ("Morgan", 5, "Excellent experience from start to finish."),
    ]),
    (3, "Metro Car Center", "Kansas City", "Missouri", "800 Main St", []),
    (4, "Sunrise Auto", "Dallas", "Texas", "90 Market Road", [
        ("Jordan", 3, "Average visit; follow-up could improve."),
    ]),
]
CARS = {"Toyota":["Camry","Corolla","RAV4"],"Honda":["Civic","Accord","CR-V"],"Ford":["Mustang","F-150","Escape"],"BMW":["3 Series","X5"]}
class Command(BaseCommand):
    help = "Load sample dealers, reviews and car models for the course demo."
    def handle(self, *args, **kwargs):
        for dealer_id,name,city,state,address,reviews in DEALERS:
            dealer,_=Dealer.objects.update_or_create(external_id=dealer_id,defaults={"name":name,"city":city,"state":state,"address":address})
            for reviewer,rating,text in reviews:
                Review.objects.get_or_create(dealer=dealer,name=reviewer,review=text,defaults={"rating":rating})
        for make_name,models in CARS.items():
            make,_=CarMake.objects.get_or_create(name=make_name)
            for model_name in models:
                CarModel.objects.get_or_create(make=make,name=model_name,year=2025)
        self.stdout.write(self.style.SUCCESS("Demo dealers, reviews, and car models loaded."))
