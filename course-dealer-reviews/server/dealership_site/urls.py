from django.contrib import admin
from django.urls import path
from dealers import views

urlpatterns = [
    path("admin/", admin.site.urls),
    path("", views.home, name="home"),
    path("about/", views.about, name="about"),
    path("contact/", views.contact, name="contact"),
    path("login/", views.login_view, name="login"),
    path("logout/", views.logout_view, name="logout"),
    path("register/", views.register_view, name="register"),
    path("dealers/", views.dealers_page, name="dealers"),
    path("get_dealers/", views.dealers_page, name="get-dealers"),
    path("get_dealers/<str:state>/", views.dealers_page, name="get-dealers-state"),
    path("dealers/<int:dealer_id>/", views.dealer_detail, name="dealer-detail"),
    path("reviews/new/<int:dealer_id>/", views.review_form, name="review-form"),
    path("reviews/create/", views.review_create, name="review-create"),
    path("cars/", views.cars_page, name="cars"),
    path("get_cars/", views.get_cars_api, name="get-cars-api"),
    path("api/get_dealers/", views.get_dealers_api, name="get-dealers-api"),
    path("api/get_dealers/<str:state>/", views.get_dealers_api, name="get-dealers-by-state-api"),
    path("sentiment/", views.sentiment_page, name="sentiment"),
]
