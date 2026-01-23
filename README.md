# KaamKaaj - Task Management System

A full-stack task management application built with modern web technologies, featuring role-based access control, real-time analytics, and a responsive user interface.

## 🚀 Features

- **User Authentication & Authorization**: Secure JWT-based authentication with role-based access control (User, Manager, Admin)
- **Task Management**: Create, update, assign, and track tasks through multiple status stages (Created → In Progress → Review → Completed)
- **Dashboard**: Personalized dashboard with task overview and quick actions
- **Analytics**: Comprehensive analytics dashboard for managers and admins with task metrics and user performance insights
- **Responsive Design**: Mobile-first design using Tailwind CSS and shadcn/ui components
- **Real-time Updates**: Optimized state management with TanStack Query for seamless data synchronization
- **RESTful API**: Well-structured Express.js API with proper middleware and error handling

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js with ES6 modules
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens) with bcrypt password hashing
- **Middleware**: CORS, Morgan (logging), Cookie Parser
- **Validation**: Built-in Express validation with custom middleware

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui (Radix UI primitives) for accessible, customizable components
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: React Router DOM with protected routes
- **Forms**: React Hook Form with Zod validation
- **HTTP Client**: Axios for API communication
- **Charts**: Recharts for data visualization
- **Testing**: Vitest with React Testing Library
- **Linting**: ESLint with TypeScript support

### DevOps & Tools
- **Version Control**: Git
- **Package Management**: npm
- **Environment**: dotenv for configuration management
- **Development**: Nodemon for backend hot reloading

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **MongoDB** (local installation or MongoDB Atlas)
- **npm** or **yarn** package manager

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/atharvadudhe/kaamkaj.git
   cd kaamkaj
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

   Create a `.env` file in the backend directory:
   ```env
   PORT=8000
   MONGODB_URI=mongodb://localhost:27017/kaamkaj
   JWT_SECRET=your-super-secret-jwt-key
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Seed the database** (optional)
   ```bash
   cd ../backend
   npm run seed
   ```

## 🚀 Usage

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev  # Development mode with nodemon
   # or
   npm start    # Production mode
   ```

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Access the Application**
   - Frontend: http://localhost:8080
   - Backend API: http://localhost:8000

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Tasks
- `GET /api/tasks` - Get all tasks (filtered by user role)
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Analytics
- `GET /api/analytics/overview` - Get analytics overview
- `GET /api/analytics/tasks` - Get task analytics

### Users
- `GET /api/users` - Get all users (admin only)
- `PUT /api/users/:id/role` - Update user role (admin only)

## 🏗 Project Structure

```
kaamkaj/
├── backend/
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Custom middleware (auth, authorization)
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API route definitions
│   ├── services/       # Business logic layer
│   ├── utils/          # Utility functions
│   ├── server.js       # Express server setup
│   └── package.json
├── frontend/
│   ├── public/         # Static assets
│   ├── src/
│   │   ├── api/        # API client configuration
│   │   ├── components/ # Reusable UI components
│   │   ├── context/    # React context providers
│   │   ├── hooks/      # Custom React hooks
│   │   ├── lib/        # Utility libraries
│   │   ├── pages/      # Page components
│   │   └── test/       # Test files
│   └── package.json
└── README.md
```

## 🧪 Testing

Run tests for the frontend:
```bash
cd frontend
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 👨‍💻 Author

**Atharva Dudhe** - [GitHub](https://github.com/atharvadudhe) | [LinkedIn](https://linkedin.com/in/atharvadudhe)

---

Built with ❤️ using modern web technologies and lots of ☕️