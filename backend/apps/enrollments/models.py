from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid

class Enrollment(models.Model):
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('completed', 'Completed'),
        ('dropped', 'Dropped'),
    ]
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        'accounts.CustomUser',
        on_delete=models.CASCADE,
        related_name='enrollments'
    )
    course = models.ForeignKey(
        'courses.Course',
        on_delete=models.CASCADE,
        related_name='enrollments'
    )
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='active'
    )
    progress_percentage = models.IntegerField(
        default=0,
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    enrolled_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        unique_together = ['user', 'course']
        ordering = ['-enrolled_at']
        indexes = [
            models.Index(fields=['user', 'status']),
            models.Index(fields=['course', 'status']),
        ]
    
    def __str__(self):
        return f"{self.user.email} -> {self.course.title}"
    
    def update_progress(self):
        """Calculate progress from completed lessons"""
        total_lessons = self.course.sections.all().values_list(
            'lessons', flat=True
        ).count()
        completed_lessons = self.progress_records.filter(
            completed_at__isnull=False
        ).values('lesson_id').distinct().count()
        
        if total_lessons > 0:
            self.progress_percentage = int((completed_lessons / total_lessons) * 100)
        self.save()