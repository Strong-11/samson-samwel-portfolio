from django.shortcuts import render
from .models import Project
from django.db.models import Count

def projects_view(request):
    projects = Project.objects.filter(is_published=True)
    unique_clients = projects.values('client_name').distinct().count()
    all_technologies = []
    for project in projects:
        all_technologies.extend(project.get_technologies_list())
    technologies_count = len(set(all_technologies))
    
    context = {
        'projects': projects,
        'unique_clients': unique_clients,
        'technologies_count': technologies_count,
    }
    
    return render(request, 'project/project.html', context)