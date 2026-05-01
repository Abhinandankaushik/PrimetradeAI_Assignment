# Primetrade AI — Backend API

This is the core engine of the Primetrade AI platform, providing a secure and documented RESTful interface for team and task management.

## 🌟 Key Features

- **JWT Authentication**: Secure stateless sessions with bcrypt-hashed passwords.
- **Role-Based Access**: Granular control for `user` and `admin` roles.
- **Asset Management**: Full CRUD operations for platform tasks and objectives.
- **Security Hardening**: Includes Helmet, CORS protection, Rate Limiting, and Input Sanitization.
- **Live Documentation**: Interactive Swagger UI for all API endpoints.

## 🚀 Quick Start

1.  **Configure Environment**:
    ```bash
    cp .env.example .env
    # Update MONGO_URI, JWT_SECRET, and CORS_ORIGIN
    ```
2.  **Install & Run**:
    ```bash
    npm install
    npm run dev
    ```
    The API will be live at `http://localhost:5000/api/v1`.

## 📖 API Documentation

- **Interactive Swagger UI**: [http://localhost:5000/api/docs](http://localhost:5000/api/docs)
- **Health Check**: `GET /health`
- **Postman Collection**: Available in `postman_collection.json` for easy import.

## 🛠 Tech Stack

- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Security**: jsonwebtoken, bcryptjs, helmet
- **Validation**: express-validator, express-mongo-sanitize
- **Documentation**: swagger-jsdoc, swagger-ui-express

## 📁 Structure

```text
├── src/
│   ├── config/         # DB and Swagger configurations
│   ├── controllers/    # API request handlers
│   ├── middleware/     # Auth, Validation, and Error handlers
│   ├── models/         # Mongoose schemas (User, Task)
│   ├── routes/v1/      # Versioned API routes
│   ├── utils/          # Logger and JWT helpers
│   ├── app.js          # Express application setup
│   └── server.js       # Entry point
```

## 🔐 Security & Reliability

- **Logging**: Custom structured logger for professional monitoring.
- **Error Handling**: Standardized error responses across all endpoints.
- **Stateless Design**: Optimized for horizontal scaling in containerized environments.
