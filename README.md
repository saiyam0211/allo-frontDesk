# Front Desk System - Clinic Management

A modern, full-stack web application for managing clinic front-desk operations including queue management, appointment booking, doctor profiles, and patient records.

## 🚀 Features

### ✅ Completed Features

- **User Authentication** - Secure login for front-desk staff
- **Dashboard** - Overview of daily operations and statistics
- **Queue Management** - Real-time patient queue with status tracking
- **Appointment System** - Book, reschedule, and cancel appointments
- **Doctor Management** - Complete CRUD operations for doctor profiles
- **Patient Management** - Patient records with search functionality
- **Responsive UI** - Beautiful, dark-themed interface optimized for clinic workflows

### 🎨 Design System

- **Dark Theme** - Professional dark UI optimized for extended use
- **Modern Components** - Clean, accessible interface components
- **Responsive Layout** - Works seamlessly on desktop and tablet devices
- **Status Indicators** - Color-coded badges for different states

## 🛠 Tech Stack

### Frontend
- **Next.js 14** (App Router) - React framework with server-side rendering
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - Modern React patterns for state management

### Backend
- **NestJS** - Scalable Node.js framework
- **TypeORM** - Object-relational mapping for database operations
- **MySQL** - Relational database for data persistence
- **JWT Authentication** - Secure token-based authentication
- **bcrypt** - Password hashing for security

### Infrastructure
- **Docker Compose** - Containerized development environment
- **pnpm** - Fast, efficient package management
- **ESLint + Prettier** - Code formatting and linting

## 📁 Project Structure

```
allo-frontDesk/
├── apps/
│   ├── web/                    # Next.js frontend application
│   │   ├── src/
│   │   │   ├── app/           # App router pages
│   │   │   ├── components/    # Reusable UI components
│   │   │   ├── lib/          # Utility functions and services
│   │   │   └── types/        # TypeScript type definitions
│   │   └── ...
│   └── api/                   # NestJS backend application
│       ├── src/
│       │   ├── auth/         # Authentication module
│       │   ├── doctors/      # Doctor management module
│       │   ├── patients/     # Patient management module
│       │   ├── queue/        # Queue management module
│       │   ├── appointments/ # Appointment management module
│       │   ├── entities/     # Database entities
│       │   └── dto/         # Data transfer objects
│       └── ...
├── packages/                  # Shared packages
├── docker-compose.yml        # Docker services configuration
└── ...
```

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- pnpm
- MySQL 8.0+
- Docker (optional, for containerized setup)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd allo-frontDesk
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env.local
   ```
   Update the environment variables in `.env.local` with your database credentials.

4. **Database Setup**
   
   **Option A: Using Docker (Recommended)**
   ```bash
   docker-compose up -d db adminer
   ```
   
   **Option B: Local MySQL**
   - Create a MySQL database named `clinic`
   - Update database credentials in `.env.local`

5. **Seed the Database**
   ```bash
   cd apps/api
   npm run seed
   ```

6. **Start Development Servers**
   ```bash
   pnpm dev
   ```

The application will be available at:
- **Frontend**: https://clinic-frontdesk-two.vercel.app
- **Backend API**: https://front-desk-allo-production.up.railway.app
- **Database Admin** (if using Docker): http://localhost:8080

### Default Login Credentials

- **Email**: `desk@clinic.test`
- **Password**: `desk123`

## 📱 Application Screens

### 🔐 Authentication
- **Login Page** - Secure staff authentication

### 📊 Dashboard
- **Overview** - Daily statistics and quick actions
- **Today's Appointments** - Upcoming appointments
- **Queue Status** - Current queue summary

### 👥 Queue Management
- **Real-time Queue** - Live patient queue with filtering
- **Status Updates** - Change patient status (Waiting → With Doctor → Completed)
- **Doctor Assignment** - Assign patients to available doctors

### 📅 Appointments
- **Appointment Booking** - Schedule new appointments
- **Filter & Search** - Filter by doctor, date, time, location
- **Status Management** - Cancel or reschedule appointments

### 👨‍⚕️ Doctor Management
- **Doctor Profiles** - Complete CRUD operations
- **Availability Scheduling** - Set weekly availability schedules
- **Specialization Tracking** - Organize by medical specialties

### 🏥 Patient Management
- **Patient Records** - Complete patient information
- **Search & Filter** - Quick patient lookup
- **Contact Information** - Phone numbers and notes

## 🔧 API Documentation

### Authentication Endpoints
```
POST /auth/login          # Staff login
POST /auth/refresh        # Refresh access token
POST /auth/logout         # Logout user
```

### Core Endpoints
```
GET    /doctors           # List all doctors
POST   /doctors           # Create new doctor
GET    /doctors/:id       # Get doctor details
PATCH  /doctors/:id       # Update doctor
DELETE /doctors/:id       # Delete doctor

GET    /patients          # List all patients
POST   /patients          # Create new patient
GET    /patients/:id      # Get patient details
PATCH  /patients/:id      # Update patient

GET    /queue             # Get queue entries
POST   /queue             # Add patient to queue
PATCH  /queue/:id/status  # Update queue entry status
PATCH  /queue/:id/assign  # Assign doctor to queue entry

GET    /appointments      # List appointments
POST   /appointments      # Create appointment
PATCH  /appointments/:id  # Update appointment
DELETE /appointments/:id  # Cancel appointment
```

## 🎨 Design System

The application follows a carefully crafted design system with:

- **Color Palette**: Professional dark theme with blue accents
- **Typography**: Inter font family with consistent sizing
- **Components**: Reusable UI components with consistent styling
- **Layout**: Grid-based responsive layouts
- **Icons**: Contextual status indicators and action buttons

## 🔒 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcrypt for secure password storage
- **Input Validation** - Comprehensive server-side validation
- **CORS Protection** - Configured for development and production
- **Role-based Access** - Frontend staff role authentication

## 🚀 Deployment

### Docker Deployment
```bash
docker-compose up -d
```

### Manual Deployment
1. Build the applications:
   ```bash
   pnpm build
   ```

2. Set production environment variables

3. Deploy using your preferred hosting platform:
   - **Frontend**: Vercel, Netlify, or similar
   - **Backend**: Railway, Render, DigitalOcean, or similar
   - **Database**: Managed MySQL service

## 🧪 Testing

Run the test suites:
```bash
# Frontend tests
cd apps/web
npm test

# Backend tests
cd apps/api
npm test
```

## 🔧 Development

### Code Quality
- **ESLint** - Code linting and style enforcement
- **Prettier** - Code formatting
- **TypeScript** - Type safety and better developer experience

### Database Management
- **TypeORM** - Database migrations and schema management
- **Seeding** - Sample data for development and testing

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📧 Support

For support and questions, please open an issue in the repository.

---

**Built with ❤️ for modern clinic management**
