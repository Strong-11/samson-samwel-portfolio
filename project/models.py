from django.db import models
from django.contrib.auth.models import User

class Project(models.Model):
    title = models.CharField(max_length=200)
    client_name = models.CharField(max_length=200)
    description = models.TextField()
    technologies_used = models.CharField(max_length=300, help_text="Comma-separated list of technologies")
    project_link = models.URLField(blank=True, null=True)
    screenshot = models.ImageField(upload_to='projects/')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_published = models.BooleanField(default=True)
    
    def get_technologies_list(self):
        return [tech.strip() for tech in self.technologies_used.split(',')]
    
    def __str__(self):
        return self.title
    
    class Meta:
        ordering = ['-created_at']

class Testimonial(models.Model):
    client_name = models.CharField(max_length=100)
    client_position = models.CharField(max_length=100, blank=True)
    client_company = models.CharField(max_length=100, blank=True)
    content = models.TextField()
    rating = models.IntegerField(choices=[(i, f"{i} Star{'s' if i != 1 else ''}") for i in range(1, 6)], default=5)
    client_image = models.ImageField(upload_to='testimonials/', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Testimonial'
        verbose_name_plural = 'Testimonials'
    
    def __str__(self):
        return f"{self.client_name} - {self.client_company or 'No Company'}"
    
    def get_stars(self):
        """Return range for filled stars"""
        return range(self.rating)
    
    def get_empty_stars(self):
        """Return range for empty stars"""
        return range(5 - self.rating)
    
    def get_client_initials(self):
        """Get client initials for avatar placeholder"""
        if self.client_name:
            names = self.client_name.split()
            if len(names) >= 2:
                return f"{names[0][0]}{names[-1][0]}".upper()
            return self.client_name[0].upper()
        return "C"