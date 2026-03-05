from django.shortcuts import render

def services(request):
    return render(request, 'service/service.html')