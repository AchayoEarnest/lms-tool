'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Course } from '@/types/models';
import { Button } from '@/components/ui/Button';

interface CourseCardProps {
  course: Course;
  isEnrolled?: boolean;
  onEnroll?: (courseId: string) => Promise<void>;
}

export function CourseCard({ course, isEnrolled = false, onEnroll }: CourseCardProps) {
  const [isEnrolling, setIsEnrolling] = React.useState(false);

  const handleEnroll = async () => {
    if (onEnroll) {
      setIsEnrolling(true);
      try {
        await onEnroll(course.id);
      } finally {
        setIsEnrolling(false);
      }
    }
  };

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden">
      {/* Thumbnail */}
      {course.thumbnail_url && (
        <div className="relative h-48 bg-gray-200">
          <Image
            src={course.thumbnail_url}
            alt={course.title}
            fill
            className="object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 line-clamp-2">{course.title}</h3>

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {course.description}
        </p>

        {/* Instructor */}
        <p className="text-xs text-gray-500 mb-3">
          By {course.instructor_name}
        </p>

        {/* Price */}
        <div className="mb-4">
          <span className="text-2xl font-bold text-blue-600">
            ${course.price.toFixed(2)}
          </span>
          <span className="text-xs text-gray-500 ml-2">
            ({course.enrollment_count} enrolled)
          </span>
        </div>

        {/* CTA Button */}
        {isEnrolled ? (
          <Link href={`/dashboard/student/courses/${course.id}`} className="block">
            <Button fullWidth variant="primary">
              Continue Learning
            </Button>
          </Link>
        ) : (
          <Button
            fullWidth
            variant="primary"
            isLoading={isEnrolling}
            onClick={handleEnroll}
          >
            {course.price === 0 ? 'Enroll Free' : 'Enroll Now'}
          </Button>
        )}
      </div>
    </div>
  );
}
