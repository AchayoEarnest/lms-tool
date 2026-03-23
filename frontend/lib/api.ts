import axios, { AxiosInstance, AxiosError } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Handle token refresh on 401
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && originalRequest && typeof window !== 'undefined') {
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const response = await axios.post(`${API_BASE_URL}/token/refresh/`, {
          refresh: refreshToken,
        });

        const { access } = response.data;
        localStorage.setItem('accessToken', access);
        originalRequest.headers.Authorization = `Bearer ${access}`;

        return apiClient(originalRequest);
      } catch {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export const authApi = {
  login: async (email: string, password: string) => {
    const response = await apiClient.post('/auth/login/', {
      email,
      password,
    });
    return response.data;
  },

  register: async (data: any) => {
    const response = await apiClient.post('/auth/register/', data);
    return response.data;
  },

  getMe: async () => {
    const response = await apiClient.get('/users/me/');
    return response.data;
  },
};

export const courseApi = {
  listCourses: async (params?: Record<string, any>) => {
    const response = await apiClient.get('/courses/', { params });
    return response.data;
  },

  getCourse: async (id: string) => {
    const response = await apiClient.get(`/courses/${id}/`);
    return response.data;
  },

  createCourse: async (data: any) => {
    const response = await apiClient.post('/courses/', data);
    return response.data;
  },

  updateCourse: async (id: string, data: any) => {
    const response = await apiClient.patch(`/courses/${id}/`, data);
    return response.data;
  },

  publishCourse: async (id: string) => {
    const response = await apiClient.post(`/courses/${id}/publish/`);
    return response.data;
  },
};

export const enrollmentApi = {
  enroll: async (courseId: string) => {
    const response = await apiClient.post(`/courses/${courseId}/enroll/`);
    return response.data;
  },

  getEnrollments: async () => {
    const response = await apiClient.get('/enrollments/');
    return response.data;
  },
};
