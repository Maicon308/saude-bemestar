from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import HabitoViewSet

router = DefaultRouter()
router.register(r'habitos', HabitoViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
