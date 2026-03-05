from django.shortcuts import render
from django.contrib import messages

def contact(request):
    if request.method == 'POST':
        # Process form data here
        name = request.POST.get('name')
        email = request.POST.get('email')
        subject = request.POST.get('subject')
        message = request.POST.get('message')
        
        # Here you would typically save to database or send email
        messages.success(request, 'Thank you for your message!')
        
    return render(request, 'contact/contact.html')