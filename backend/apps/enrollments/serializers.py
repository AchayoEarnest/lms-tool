from rest_framework import serializers
from apps.enrollments.models import Enrollment
from apps.courses.serializers import CourseSerializer
from apps.auth.serializers import UserSerializer

class EnrollmentSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    course = CourseSerializer(read_only=True)
    
    class Meta:
        model = Enrollment
        fields = ['id', 'user', 'course', 'status', 'progress_percentage', 
                  'enrolled_at', 'completed_at']
        read_only_fields = ['id', 'user', 'enrolled_at']
