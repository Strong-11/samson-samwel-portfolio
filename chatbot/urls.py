from django.urls import path
from . import views

urlpatterns = [
    path('api/chat/', views.ChatbotAPI.as_view(), name='chatbot_api'),
    path('api/chat/history/', views.ChatbotHistory.as_view(), name='chatbot_history'),
]