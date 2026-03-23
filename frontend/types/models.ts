// User types
export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  role: 'student' | 'instructor' | 'admin';
  avatar_url?: string;
  created_at: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  first_name: string;
  last_name: string;
  role: 'student' | 'instructor';
  password_confirm: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user: User;
}

// Course types
export interface Course {
  id: string;
  title: string;
  description: string;
  slug: string;
  price: number;
  status: 'draft' | 'published' | 'archived';
  thumbnail_url?: string;
  instructor: string;
  instructor_name: string;
  sections: Section[];
  enrollment_count: number;
  created_at: string;
  updated_at: string;
}

export interface Section {
  id: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content_type: 'video' | 'pdf' | 'text' | 'attachment';
  content_url: string;
  duration_minutes: number;
  order: number;
  is_preview: boolean;
  created_at: string;
}

// Enrollment types
export interface Enrollment {
  id: string;
  user: User;
  course: Course;
  status: 'active' | 'completed' | 'dropped';
  progress_percentage: number;
  enrolled_at: string;
  completed_at?: string;
}
