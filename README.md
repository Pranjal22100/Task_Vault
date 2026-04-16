# TaskVault - Full Stack Task Management Application

A secure, scalable task management platform built with modern web technologies.

## Tech Stack

### Backend
- Node.js & Express.js
- PostgreSQL with Prisma ORM
- JWT Authentication
- bcryptjs for password hashing
- express-validator for input validation
- Helmet & CORS for security

### Frontend
- React 18
- Vite
- React Router DOM
- Axios for API calls
- Custom CSS styling

## Project Structure

```
task-vault/
├── task-vault-backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   ├── prisma/
│   │   └── schema.prisma
│   ├── package.json
│   └── .env.example
└── task-vault-frontend/
    ├── src/
    │   ├── components/
    │   ├── contexts/
    │   ├── pages/
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Backend Setup

1. Navigate to backend directory
```bash
cd task-vault-backend
```

2. Install dependencies
```bash
npm install
```

3. Copy environment file and configure
```bash
cp .env.example .env
# Edit .env with your database credentials and secrets
```

4. Set up database
```bash
# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:migrate
```

5. Start the server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

Backend will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory
```bash
cd task-vault-frontend
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

Frontend will be available at `http://localhost:3000`

## API Endpoints

All API endpoints are prefixed with `/api/v1`

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user (protected)

### Tasks (All protected)
- `GET /api/v1/tasks` - Get all tasks (with filters and pagination)
- `POST /api/v1/tasks` - Create new task
- `GET /api/v1/tasks/:id` - Get task by ID
- `PATCH /api/v1/tasks/:id` - Update task
- `DELETE /api/v1/tasks/:id` - Delete task

## Database Schema

### Users Table
| Field       | Type      | Description                  |
|-------------|-----------|------------------------------|
| id          | Int       | Primary key                  |
| username    | String    | Unique username              |
| email       | String    | Unique email                 |
| password    | String    | Hashed password              |
| role        | Enum      | USER or ADMIN                |
| createdAt   | DateTime  | Creation timestamp           |
| updatedAt   | DateTime  | Last update timestamp        |

### Tasks Table
| Field       | Type      | Description                  |
|-------------|-----------|------------------------------|
| id          | Int       | Primary key                  |
| title       | String    | Task title                   |
| description | String?   | Task description             |
| status      | Enum      | PENDING, IN_PROGRESS, etc.  |
| priority    | Enum      | LOW, MEDIUM, HIGH, URGENT   |
| authorId    | Int       | Foreign key to User          |
| dueDate     | DateTime? | Optional due date            |
| createdAt   | DateTime  | Creation timestamp           |
| updatedAt   | DateTime  | Last update timestamp        |

## Postman Collection

A Postman collection file is provided in the repository for easy API testing. Import the `TaskVault.postman_collection.json` file into Postman to get started.

## Scalability Considerations

For detailed scalability architecture, see SCALABILITY.md file. Key points:

1. **Database Optimization**:
   - Implement read replicas for heavy read operations
   - Add indexing on frequently queried fields
   - Consider database sharding for large datasets

2. **Caching Strategy**:
   - Redis for session and frequent data caching
   - Implement cache invalidation patterns

3. **Infrastructure**:
   - Containerize with Docker
   - Deploy on Kubernetes for orchestration
   - Use load balancers for traffic distribution

4. **Application Level**:
   - Implement microservices architecture
   - Add message queues for async processing
   - Implement rate limiting and throttling

## Security Features

- Password hashing with bcryptjs (12 rounds)
- JWT-based authentication
- HTTP-only cookies (can be added for production)
- Input validation and sanitization
- Helmet for security headers
- CORS configuration
- Rate limiting to prevent brute force attacks

## License

ISC
