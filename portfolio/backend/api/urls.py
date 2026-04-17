from django.urls import path
from .views import get_projects, send_contact

urlpatterns = [
    path('projects/', get_projects),
    path('contact/', send_contact),
]
