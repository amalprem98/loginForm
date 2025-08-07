# Login Application

A full-stack login application built with React.js frontend, NestJS backend, and PostgreSQL database.

## Features

- 🔐 User registration and authentication
- 🛡️ JWT-based authorization
- ✅ Form validation and error handling
- 🎨 Modern, responsive UI design
- 🚀 Real-time token verification
- 📱 Mobile-friendly design

## Tech Stack

### Frontend
- **React.js 18.2.0** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management

### Backend
- **NestJS** - Node.js framework
- **TypeORM** - Database ORM
- **PostgreSQL** - Database
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **Passport** - Authentication middleware

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** or **yarn**
- **PostgreSQL** (version 12 or higher)

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd login-app
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Go back to root
cd ..
```

### 3. Database Setup

#### Option A: Local PostgreSQL
1. Install PostgreSQL on your system
2. Create a new database:
```sql
CREATE DATABASE loginapp;
```

3. Update the database configuration in `backend/.env`:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your_postgres_username
DB_PASSWORD=your_postgres_password
DB_NAME=loginapp
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

#### Option B: Using Docker
```bash
# Run PostgreSQL in Docker
docker run --name postgres-loginapp \
  -e POSTGRES_DB=loginapp \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -p 5432:5432 \
  -d postgres:13
```

### 4. Environment Configuration

Create a `.env` file in the `backend` directory with the following variables:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=loginapp
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**⚠️ Important:** Change the `JWT_SECRET` to a strong, unique secret in production.

## Running the Application

### Development Mode

1. **Start the Backend** (Terminal 1):
```bash
npm run dev:backend
```
The backend will start on `http://localhost:3001`

2. **Start the Frontend** (Terminal 2):
```bash
npm run dev:frontend
```
The frontend will start on `http://localhost:3000`

### Production Build

1. **Build the Backend**:
```bash
npm run build:backend
```

2. **Build the Frontend**:
```bash
npm run build:frontend
```

## API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register a new user | `{ email, password, firstName?, lastName? }` |
| POST | `/auth/login` | Login user | `{ email, password }` |
| GET | `/auth/profile` | Get user profile | Headers: `Authorization: Bearer <token>` |
| POST | `/auth/verify` | Verify JWT token | Headers: `Authorization: Bearer <token>` |

### Example API Usage

#### Register a new user:
```bash
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

#### Login:
```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

## Frontend Routes

| Route | Description | Access |
|-------|-------------|--------|
| `/` | Redirects to dashboard or login | Public |
| `/login` | Login/Register page | Public |
| `/dashboard` | User dashboard | Protected |

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  firstName VARCHAR(255),
  lastName VARCHAR(255),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Project Structure

```
login-app/
├── backend/                 # NestJS backend
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── user/           # User module
│   │   ├── app.module.ts   # Main app module
│   │   └── main.ts         # Application entry point
│   ├── package.json
│   └── .env
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── context/        # Context providers
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   └── App.js          # Main app component
│   └── package.json
├── package.json            # Root package.json
└── README.md              # This file
```

## Features Explained

### Authentication Flow
1. User registers or logs in through the frontend form
2. Backend validates credentials and returns JWT token
3. Frontend stores token in localStorage
4. Protected routes check for valid token
5. Token is included in subsequent API requests

### Security Features
- Password hashing with bcrypt
- JWT token expiration (24 hours)
- Protected routes with authentication guards
- Input validation on both frontend and backend
- CORS configuration for cross-origin requests

### Form Validation
- Email format validation
- Password minimum length (6 characters)
- Password confirmation matching
- Real-time error display
- Form submission loading states

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure PostgreSQL is running
   - Check database credentials in `.env`
   - Verify database exists

2. **CORS Errors**
   - Frontend should run on port 3000
   - Backend should run on port 3001
   - Check CORS configuration in `main.ts`

3. **JWT Token Issues**
   - Check if `JWT_SECRET` is set in `.env`
   - Verify token format in API requests
   - Check token expiration time

4. **Build Errors**
   - Run `npm install` in both directories
   - Check Node.js version compatibility
   - Clear node_modules and reinstall if needed

### Development Tips

- Use browser developer tools to inspect network requests
- Check backend logs for detailed error messages
- Use PostgreSQL client to verify database operations
- Test API endpoints with tools like Postman or curl

## License

This project is licensed under the MIT License.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Support

If you encounter any issues or have questions, please create an issue in the repository.
