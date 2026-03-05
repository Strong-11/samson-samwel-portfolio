from django.contrib import admin
from .models import Project, Testimonial

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'client_name', 'is_published', 'created_at')
    list_filter = ('is_published', 'created_at')
    search_fields = ('title', 'client_name', 'description')
    list_editable = ('is_published',)
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'client_name', 'description')
        }),
        ('Project Details', {
            'fields': ('technologies_used', 'project_link', 'screenshot')
        }),
        ('Publication', {
            'fields': ('is_published',)
        }),
    )

@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('client_name', 'client_company', 'rating', 'is_active', 'created_at')
    list_filter = ('is_active', 'rating', 'created_at')
    search_fields = ('client_name', 'client_company', 'content')
    list_editable = ('is_active', 'rating')
    ordering = ('-created_at',)
    readonly_fields = ('created_at', 'updated_at')
    
    fieldsets = (
        ('Client Information', {
            'fields': ('client_name', 'client_position', 'client_company', 'client_image')
        }),
        ('Testimonial Content', {
            'fields': ('content', 'rating')
        }),
        ('Settings', {
            'fields': ('is_active',)
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        })
    )