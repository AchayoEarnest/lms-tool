'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Course } from '@/types/models';
import { courseApi, enrollmentApi } from '@/lib/api';
import { CourseCard } from '@/components/course/CourseCard';
import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';

export default function StudentCoursesPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Fetch available courses
        const coursesResponse = await courseApi.listCourses({ status: 'published' });
        setCourses(coursesResponse || []);

        // Fetch enrolled courses
        const enrollments = await enrollmentApi.getEnrollments();
        const enrolledIds = new Set(
          (enrollments || []).map((e: any) => e.course.id)
        );
        setEnrolledCourseIds(enrolledIds);
      } catch (error) {
        console.error('Error loading courses:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const handleEnroll = async (courseId: string) => {
    try {
      await enrollmentApi.enroll(courseId);
      setEnrolledCourseIds((prev) => new Set([...prev, courseId]));
    } catch (error) {
      alert('Failed to enroll in course');
    }
  };

  if (isLoading) {
    return <div className="text-center py-12">Loading courses...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Explore Courses</h1>
        <p className="text-gray-600">Learn from industry experts</p>
      </div>

      {courses.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">No courses available yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isEnrolled={enrolledCourseIds.has(course.id)}
              onEnroll={handleEnroll}
            />
          ))}
        </div>
      )}
    </div>
  );
}
