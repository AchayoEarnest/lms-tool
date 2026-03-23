# 🎓 LMS Platform - Complete Implementation

A production-ready Learning Management System built with Django, Next.js, PostgreSQL, and Redis.

## 📋 Features

### Core Features (Phase 1 - MVP)
- ✅ User authentication (JWT tokens)
- ✅ Role-based access control (Student, Instructor, Admin)
- ✅ Course management (Create, Edit, Publish)
- ✅ Lesson system (Video, PDF, Text)
- ✅ Course enrollment
- ✅ Progress tracking
- ✅ Student & Instructor dashboards

### Coming Soon (Phase 2-4)
- 📝 Quiz system with auto-grading
- 📊 Advanced analytics
- 💬 Discussion forums
- 💳 Payment integration (Stripe)
- 📜 Certificate generation
- 🎥 Live classes
- 🤖 AI recommendations

## 🛠️ Tech Stack

**Frontend:**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Zustand (State Management)
- Axios (HTTP Client)

**Backend:**
- Django 4.2
- Django REST Framework
- PostgreSQL
- Redis (Caching)
- Celery (Background Tasks)

**Infrastructure:**
- Docker & Docker Compose
- Nginx (Reverse Proxy)
- AWS S3 (File Storage)

## 🚀 Quick Start (5 minutes with Docker)

### Prerequisites
- Docker & Docker Compose installed
- Git

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/lms-platform.git
cd lms-platform
```

### Step 2: Create Environment Files
```bash
# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.local.example frontend/.env.local
```

### Step 3: Start Services
```bash
docker-compose up -d
```

Wait 2-3 minutes for services to initialize...

### Step 4: Create Superuser
```bash
docker-compose exec backend python manage.py createsuperuser
```

### Step 5: Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api/v1
- **Django Admin**: http://localhost:8000/admin

## 📁 Project Structure

```
lms-platform/
├── backend/
│   ├── apps/
│   │   ├── auth/           # Authentication & users
│   │   ├── courses/        # Course management
│   │   ├── lessons/        # Lesson content
│   │   ├── enrollments/    # Student enrollments
│   │   └── progress/       # Progress tracking
│   ├── config/
│   │   ├── settings.py     # Django settings
│   │   ├── urls.py         # URL routing
│   │   └── wsgi.py         # WSGI config
│   ├── manage.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
│
├── frontend/
│   ├── app/                # Next.js pages & layouts
│   │   ├── (auth)/         # Login/Register pages
│   │   ├── (dashboard)/    # Protected dashboard
│   │   └── login/
│   │   └── register/
│   ├── components/         # Reusable React components
│   │   ├── ui/            # Basic UI components
│   │   ├── forms/         # Form components
│   │   └── course/        # Course-specific components
│   ├── lib/               # Utilities & API client
│   │   └── api.ts         # Axios instance
│   ├── store/             # Zustand stores
│   │   └── authStore.ts   # Auth state management
│   ├── types/             # TypeScript definitions
│   │   └── models.ts      # Data models
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── next.config.js
│   ├── Dockerfile
│   ├── Dockerfile.dev
│   └── .env.local.example
│
├── docker-compose.yml      # Docker Compose config
└── README.md
```

## 🔧 Manual Setup (Without Docker)

### Backend Setup

```bash
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Start server
python manage.py runserver
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local
cp .env.local.example .env.local

# Start dev server
npm run dev
```

### Start Redis (in another terminal)

```bash
redis-server
```

## 🧪 Creating Test Data

### 1. Login to Django Admin
Visit: http://localhost:8000/admin

### 2. Create Test Instructor

```bash
docker-compose exec backend python manage.py shell
```

Then in the shell:

```python
from apps.auth.models import CustomUser
from apps.courses.models import Course, Section
from apps.lessons.models import Lesson

# Create instructor
instructor = CustomUser.objects.create_user(
    email='instructor@test.com',
    password='testpass123',
    first_name='John',
    last_name='Instructor',
    role='instructor'
)

# Create course
course = Course.objects.create(
    title='Python Basics',
    description='Learn Python programming from scratch',
    instructor=instructor,
    price=0,
    status='published'
)

# Create section
section = Section.objects.create(
    course=course,
    title='Getting Started',
    order=1
)

# Create lesson
lesson = Lesson.objects.create(
    section=section,
    title='Introduction to Python',
    content_type='video',
    content_url='https://example.com/videos/python-intro.mp4',
    duration_minutes=15,
    order=1
)

print("Test data created successfully!")
exit()
```

### 3. Register as Student

Visit: http://localhost:3000/register

```
Email: student@test.com
Password: testpass123
First Name: Jane
Last Name: Student
Account Type: Student
```

### 4. Login and Enroll

Login with student account and enroll in the Python course.

## 📡 API Endpoints

### Authentication
```
POST   /api/v1/auth/login/      # Login
POST   /api/v1/auth/register/   # Register
GET    /api/v1/users/me/        # Get current user
```

### Courses
```
GET    /api/v1/courses/         # List courses
POST   /api/v1/courses/         # Create course (instructor)
GET    /api/v1/courses/{id}/    # Get course details
PATCH  /api/v1/courses/{id}/    # Update course
POST   /api/v1/courses/{id}/publish/  # Publish course
POST   /api/v1/courses/{id}/enroll/   # Enroll in course
```

### Enrollments
```
GET    /api/v1/enrollments/     # List user enrollments
GET    /api/v1/enrollments/{id}/ # Get enrollment details
```

## 🔒 Security Features

- JWT token-based authentication
- Role-based access control (RBAC)
- Input validation & sanitization
- CORS protection
- CSRF protection
- SQL injection prevention (ORM)
- XSS protection
- Rate limiting

## 📈 Performance Optimizations

- Database query optimization
- Redis caching
- Pagination support
- Image optimization
- Code splitting
- Lazy loading

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process using port
lsof -i :5432      # PostgreSQL
lsof -i :6379      # Redis
lsof -i :8000      # Backend
lsof -i :3000      # Frontend
```

### Database Connection Error

```bash
# Reset database
docker-compose down -v
docker-compose up -d
```

### Frontend can't reach backend

Check `CORS_ORIGINS` in `backend/.env`:
```
CORS_ORIGINS=http://localhost:3000
```

### Frontend build issues

```bash
# Clear cache and reinstall
docker-compose exec frontend npm install
docker-compose exec frontend npm run build
```

## 📚 Additional Documentation

- **LMS_ARCHITECTURE.md** - Complete system design
- **QUICK_START_GUIDE.md** - Detailed setup guide
- **DATABASE_DEPLOYMENT_GUIDE.md** - Production deployment
- **PHASE1_BACKEND_SETUP.md** - Backend implementation details
- **PHASE1_FRONTEND_SETUP.md** - Frontend implementation details

## 🚀 Deployment

### Deploy to AWS EC2

1. Create EC2 instance (Ubuntu 22.04)
2. Clone repository
3. Copy `.env` files and configure
4. Run: `docker-compose -f docker-compose.yml up -d`
5. Setup SSL with Let's Encrypt

### Environment Variables for Production

```
DEBUG=False
SECRET_KEY=<secure-random-key>
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com
CORS_ORIGINS=https://yourdomain.com
DATABASE_URL=postgresql://user:pass@host/db
REDIS_URL=redis://localhost:6379/0
```

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review documentation files
3. Check Docker logs: `docker-compose logs -f`
4. Open an issue on GitHub

## 📝 License

MIT License - feel free to use for personal and commercial projects.

## 🎯 Next Steps

1. ✅ Run the application locally
2. ✅ Create test data
3. ✅ Explore the admin interface
4. ✅ Build Phase 2 features (Quizzes, Analytics)
5. ✅ Deploy to production

---

**Built with ❤️ using Django & Next.js**
