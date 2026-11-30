from django.db import migrations, models
import django.db.models.deletion
from django.conf import settings

class Migration(migrations.Migration):
    initial = True
    dependencies = [migrations.swappable_dependency(settings.AUTH_USER_MODEL)]
    operations = [
        migrations.CreateModel(name="CarMake",fields=[("id",models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name="ID")),("name",models.CharField(max_length=80,unique=True))]),
        migrations.CreateModel(name="Dealer",fields=[("id",models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name="ID")),("external_id",models.PositiveIntegerField(unique=True)),("name",models.CharField(max_length=150)),("city",models.CharField(max_length=80)),("state",models.CharField(max_length=80)),("address",models.CharField(blank=True,max_length=200)),("website",models.URLField(blank=True))]),
        migrations.CreateModel(name="CarModel",fields=[("id",models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name="ID")),("name",models.CharField(max_length=80)),("year",models.PositiveIntegerField(default=2025)),("make",models.ForeignKey(on_delete=django.db.models.deletion.CASCADE,related_name="models",to="dealers.carmake"))]),
        migrations.CreateModel(name="Review",fields=[("id",models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name="ID")),("name",models.CharField(blank=True,max_length=100)),("review",models.TextField()),("rating",models.PositiveSmallIntegerField(default=5)),("created_at",models.DateTimeField(auto_now_add=True)),("author",models.ForeignKey(blank=True,null=True,on_delete=django.db.models.deletion.SET_NULL,to=settings.AUTH_USER_MODEL)),("dealer",models.ForeignKey(on_delete=django.db.models.deletion.CASCADE,related_name="reviews",to="dealers.dealer"))]),
    ]
