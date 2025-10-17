from django.urls import path
from .views import product_view  # Import the Product_view function


urlpatterns = [
    path('', product_view, name='Product_view'),
]
