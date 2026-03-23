from django.db import models
from django.core.validators import MinValueValidator
import uuid

class Lesson(models.Model):
    CONTENT_TYPE_CHOICES = [
        ('video', 'Video'),
        ('pdf', 'PDF'),
        ('text', 'Text Content'),
        ('attachment', 'Attachment'),
    ]
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    section = models.ForeignKey(
        'courses.Section',
        on_delete=models.CASCADE,
        related_name='lessons'
    )
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    content_type = models.CharField(
        max_length=20,
        choices=CONTENT_TYPE_CHOICES,
        default='video'
    )
    content_url = models.URLField()
    duration_minutes = models.PositiveIntegerField(
        default=0,
        validators=[MinValueValidator(0)]
    )
    order = models.PositiveIntegerField(default=0)
    is_preview = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['section', 'order']
        indexes = [
            models.Index(fields=['section', 'order']),
        ]
    
    def __str__(self):
        return f"{self.section.title} - {self.title}"
