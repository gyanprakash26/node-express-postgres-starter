# PostgreSQL Setup Guide

This project has been converted from MongoDB to PostgreSQL. Follow these steps to set up your environment:

## 1. Install PostgreSQL

Make sure you have PostgreSQL installed on your system. You can download it from [postgresql.org](https://www.postgresql.org/download/).

## 2. Create Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Port number
PORT=3000

# Node environment
NODE_ENV=development

# PostgreSQL Database
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=node_boilerplate
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password

# JWT secret key
JWT_SECRET=thisisasamplesecret

# Number of minutes after which an access token expires
JWT_ACCESS_EXPIRATION_MINUTES=30

# Number of days after which a refresh token expires
JWT_REFRESH_EXPIRATION_DAYS=30

# Number of minutes after which a reset password token expires
JWT_RESET_PASSWORD_EXPIRATION_MINUTES=10

# Number of minutes after which a verify email token expires
JWT_VERIFY_EMAIL_EXPIRATION_MINUTES=10

# SMTP configuration (optional)
SMTP_HOST=email-server
SMTP_PORT=587
SMTP_USERNAME=your-email@example.com
SMTP_PASSWORD=your-password
EMAIL_FROM=support@yourapp.com
```

## 3. Create Database

Connect to PostgreSQL and create the database:

```sql
CREATE DATABASE node_boilerplate;
```

For test environment:
```sql
CREATE DATABASE node_boilerplate_test;
```

## 4. Install Dependencies

```bash
npm install
```

## 5. Run Database Migrations (Optional)

The application will automatically sync the database schema on startup, but you can also use Sequelize CLI:

```bash
# Run migrations
npm run db:migrate

# Undo migrations
npm run db:migrate:undo

# Run seeders
npm run db:seed

# Undo seeders
npm run db:seed:undo
```

## 6. Start the Application

```bash
# Development mode
npm run dev

# Production mode
npm start
```

## Key Changes Made

1. **Database**: Switched from MongoDB/Mongoose to PostgreSQL/Sequelize
2. **Models**: Converted Mongoose schemas to Sequelize models
3. **Services**: Updated to use Sequelize methods instead of Mongoose
4. **Configuration**: Updated to use PostgreSQL connection settings
5. **Dependencies**: Replaced MongoDB packages with PostgreSQL packages

## Database Schema

The application creates two main tables:

- **Users**: Stores user information (id, name, email, password, role, isEmailVerified)
- **Tokens**: Stores authentication tokens (id, token, userId, type, expires, blacklisted)

## Testing

The test database will be automatically created with the suffix `_test` when running tests:

```bash
npm test
``` 