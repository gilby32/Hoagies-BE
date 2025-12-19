# Hoagies Backend API

REST API built with NestJS and MongoDB for managing hoagies (sandwiches) and comments.

## Tech Stack

- **NestJS** - Node.js framework
- **MongoDB** - Database with Mongoose
- **TypeScript** - Language
- **Swagger** - API documentation

## Prerequisites

- Node.js >= 18
- MongoDB (local or cloud)
- npm or yarn

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/hoagies
```

3. Start MongoDB (if using Docker):
```bash
docker-compose up -d
```

4. Run the application:
```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

## API Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:3000/api

## Main Endpoints

### Authentication
- `POST /auth/sign-in` - Sign in (creates user if doesn't exist)

### Hoagies
- `POST /hoagies` - Create hoagie (protected)
- `GET /hoagies` - List hoagies (paginated, with commentCount)
- `GET /hoagies/:id` - Get hoagie detail

### Comments
- `POST /comments` - Create comment (protected)
- `GET /comments` - List comments (filterable by hoagieId)

### Users
- `GET /users` - List users
- `GET /users/:id` - Get user by id

## Authentication

The API uses mock authentication with Bearer tokens:
1. Sign in via `POST /auth/sign-in` to get an `accessToken` (which is the userId)
2. Include the token in requests: `Authorization: Bearer <accessToken>`

## Features

- ✅ Pagination on hoagie list
- ✅ Aggregation (commentCount per hoagie)
- ✅ Populate references (hoagie.creator, comment.user, comment.hoagie.creator)
- ✅ Input validation with class-validator
- ✅ Swagger documentation

## Project Structure

```
src/
├── auth/           # Authentication module
├── users/          # Users module
├── hoagies/        # Hoagies module
├── comments/       # Comments module
├── common/         # Shared utilities (pagination, pipes)
└── config/         # Configuration
```

## License

MIT
