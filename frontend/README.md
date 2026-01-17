# KaamKaj - Task Management System

A comprehensive task management application built with modern web technologies. This full-stack application allows users to manage tasks efficiently with role-based access control, real-time updates, and analytics.

## Features

- **User Authentication**: Secure login and registration with JWT tokens
- **Role-Based Access Control**: Admin, Manager, and Employee roles with different permissions
- **Task Management**: Create, update, assign, and track tasks through various statuses
- **Task History**: Track all status changes and transitions
- **Analytics Dashboard**: Visualize task completion rates and user productivity
- **Responsive Design**: Modern UI built with React and Tailwind CSS

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- shadcn/ui for components
- Axios for API calls
- React Router for navigation

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS for cross-origin requests

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB database

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd kaamkaj
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

4. Set up environment variables

Create a `.env` file in the backend directory:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=8000
```

5. Seed the database (optional)
```bash
npm run seed
```

6. Start the backend server
```bash
npm run dev
```

7. Start the frontend (in a new terminal)
```bash
cd ../frontend
npm run dev
```

The application will be available at `http://localhost:8080`

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Tasks
- `GET /api/tasks` - Get all tasks (filtered by role)
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

### Analytics
- `GET /api/analytics/summary` - Get analytics summary

## Project Structure

```
kaamkaj/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── api/
│   └── public/
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Author

Atharva Dudhe
