# Brownsine Backend API

A powerful REST API for the Brownsine Library Management System built with Node.js and Express.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
```

The API will be available at `http://localhost:5000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get single book
- `POST /api/books` - Create book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

### Members
- `GET /api/members` - Get all members
- `GET /api/members/:id` - Get single member
- `POST /api/members` - Register member
- `PUT /api/members/:id` - Update member

### Borrowings
- `GET /api/borrowings` - Get all borrowings
- `POST /api/borrowings/issue` - Issue book
- `POST /api/borrowings/:id/return` - Return book

### Reports
- `GET /api/reports/dashboard` - Dashboard statistics
- `GET /api/reports/top-books` - Top borrowed books
- `GET /api/reports/member-activity/:memberId` - Member activity
- `GET /api/reports/pending-fines` - Pending fines

## 🔐 Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## 📝 Environment Variables

Create a `.env` file:

```env
NODE_ENV=development
PORT=5000
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:3000
```

## 📦 Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server
- `npm test` - Run tests
- `npm run lint` - Run linter

## 🏗️ Project Structure

```
backend/
├── routes/
│   ├── auth.js
│   ├── books.js
│   ├── members.js
│   ├── borrowings.js
│   └── reports.js
├── server.js
├── package.json
└── README.md
```

## 🔄 Response Format

All responses follow this format:

```json
{
  "success": true/false,
  "message": "description",
  "data": {}
}
```

## ✅ API Health Check

```bash
curl http://localhost:5000/api/health
```

## 📄 License

MIT License
