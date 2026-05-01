# Primetrade AI — Professional Workspace

Primetrade AI is a secure and intuitive workspace designed for teams to manage tasks and assets with ease. It combines a high-performance Node.js backend with a modern React frontend, providing a solid foundation for enterprise-level operations while remaining simple and human-friendly.

## 🚀 Quick Start (Docker)

The fastest way to get the entire platform running is using Docker:

1.  **Start the platform**:
    ```bash
    docker compose up --build -d
    ```
2.  **Access the applications**:
    - **Frontend**: [http://localhost:8081](http://localhost:8081)
    - **Backend API**: [http://localhost:5000/api/v1](http://localhost:5000/api/v1)
    - **API Documentation (Swagger)**: [http://localhost:5000/api/docs](http://localhost:5000/api/docs)

---

## ✨ Key Features

- **Secure Access**: Industry-standard authentication with encrypted passwords and safe session tokens.
- **Team Roles**: Built-in permissions to manage what users and administrators can see and do.
- **Task Management**: A clean, organized system for tracking objectives and assets.
- **Developer First**: Fully documented API with Swagger UI and an importable Postman collection.
- **Security by Design**: Protection against common attacks (XSS, NoSQL Injection, Brute-force) included by default.

---

## 🛠 Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS & Shadcn UI
- **State Management**: React Query

### Backend
- **Runtime**: Node.js & Express
- **Database**: MongoDB (with Mongoose ODM)
- **Security**: JWT, Bcrypt, Helmet, Express Validator
- **Logging**: Custom structured logger

### DevOps
- **Containerization**: Docker & Docker Compose
- **Orchestration**: Ready for easy deployment to cloud providers.

---

## 💻 Manual Setup (Local Development)

If you prefer to run the services individually:

### 1. Backend Setup
1.  Navigate to the backend folder: `cd backend`
2.  Set up your environment: `cp .env.example .env` (then update your `MONGO_URI`)
3.  Install dependencies: `npm install`
4.  Run development server: `npm run dev`

### 2. Frontend Setup
1.  From the root directory, install dependencies: `npm install`
2.  Run development server: `npm run dev`
3.  Access the app at: [http://localhost:8080](http://localhost:8080)

---

## 📂 Project Structure

```text
├── backend/            # Express API, MongoDB models, and business logic
├── src/                # React components, pages, and context
├── public/             # Static assets (logos, etc.)
├── Dockerfile          # Frontend container configuration
├── docker-compose.yml  # Full system orchestration
└── README.md           # You are here
```

## 📄 License

This project is built for professional use and is ready for further customization.
