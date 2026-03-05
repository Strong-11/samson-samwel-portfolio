from django.shortcuts import render
from project.models import Project, Testimonial

def home_view(request):
    try:
        projects = Project.objects.filter(is_published=True)[:3]
        # print(f"DEBUG: Found {projects.count()} published projects")  
        # print(f"DEBUG: Project titles: {[p.title for p in projects]}")
        
        testimonials = Testimonial.objects.filter(is_active=True).order_by('-created_at')[:5]
        # print(f"DEBUG: Found {testimonials.count()} active testimonials")
        # print(f"DEBUG: Testimonial clients: {[t.client_name for t in testimonials]}")
        
    except Exception as e:
        # print(f"DEBUG: Error fetching data: {str(e)}")  
        import traceback
        traceback.print_exc()
        projects = []
        testimonials = []
    
    context = {
        'projects': projects,
        'testimonials': testimonials,
    }
    # print(f"DEBUG: Context keys: {context.keys()}")
    return render(request, 'home/home.html', context)