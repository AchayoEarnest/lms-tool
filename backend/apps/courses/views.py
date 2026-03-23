from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from apps.courses.models import Course
from apps.courses.serializers import CourseSerializer


class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['instructor_id', 'status']
    search_fields = ['title', 'description']
    ordering_fields = ['created_at', 'price', 'title']
    ordering = ['-created_at']
    
    def get_queryset(self):
        if self.request.user.is_authenticated and self.request.user.role == 'instructor':
            return Course.objects.filter(instructor=self.request.user)
        return Course.objects.filter(status='published')
    
    def perform_create(self, serializer):
        serializer.save(instructor=self.request.user)
    
    @action(detail=True, methods=['post'])
    def publish(self, request, pk=None):
        course = self.get_object()
        
        if course.instructor != request.user:
            return Response(
                {'error': 'Not authorized'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        if not course.sections.exists():
            return Response(
                {'error': 'Course must have at least one section'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        course.status = 'published'
        course.save()
        
        return Response(
            CourseSerializer(course).data,
            status=status.HTTP_200_OK
        )
    
    @action(detail=True, methods=['post'])
    def enroll(self, request, pk=None):
        from apps.enrollments.models import Enrollment
        
        course = self.get_object()
        
        if not request.user.is_authenticated:
            return Response(
                {'error': 'Authentication required'},
                status=status.HTTP_401_UNAUTHORIZED
            )
        
        enrollment, created = Enrollment.objects.get_or_create(
            user=request.user,
            course=course
        )
        
        if not created:
            return Response(
                {'error': 'Already enrolled'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        return Response({
            'message': 'Successfully enrolled',
            'enrollment_id': str(enrollment.id)
        }, status=status.HTTP_201_CREATED)
