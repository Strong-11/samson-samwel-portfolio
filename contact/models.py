# from django.db import models
# from django.utils import timezone

# class Contact(models.Model):
#     id = models.BigAutoField
#     name = models.CharField(max_length=255)
#     subject = models.CharField(max_length=255)
#     message = models.TextField()
#     created_at = models.DateTimeField(auto_now_add=True)

#     class Meta:
#         ordering = ['subject']
#         indexes = [
#             models.Index(fields=['subject'])
#         ]

#         def __str__(self):
#             return self.name