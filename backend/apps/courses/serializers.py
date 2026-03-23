from rest_framework import serializers
from apps.courses.models import Course, Section
from apps.lessons.models import Lesson

class LessonSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lesson
        fields = ['id', 'title', 'description', 'content_type', 'content_url', 
                  'duration_minutes', 'order', 'is_preview', 'created_at']
        read_only_fields = ['id', 'created_at']


class SectionSerializer(serializers.ModelSerializer):
    lessons = LessonSerializer(many=True, read_only=True)
    
    class Meta:
        model = Section
        fields = ['id', 'title', 'description', 'order', 'lessons']
        read_only_fields = ['id']


class CourseSerializer(serializers.ModelSerializer):
    sections = SectionSerializer(many=True, read_only=True)
    instructor_name = serializers.CharField(source='instructor.get_full_name', read_only=True)
    enrollment_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Course
        fields = ['id', 'title', 'description', 'slug', 'price', 'status', 
                  'thumbnail_url', 'instructor', 'instructor_name', 'sections',
                  'enrollment_count', 'created_at', 'updated_at']
        read_only_fields = ['id', 'slug', 'created_at', 'updated_at']
    
    def get_enrollment_count(self, obj):
        return obj.enrollments.filter(status='active').count()
    
    def create(self, validated_data):
        validated_data['instructor'] = self.context['request'].user
        return super().create(validated_data)
