# 🚀 Task Management API

A robust Node.js/Express.js backend for managing tasks, featuring dual-database integration (PostgreSQL for users and MongoDB for tasks), secure JWT authentication, and thorough input validation.

---

## 🛠️ Tech Stack

- **Framework**: Node.js with [Express.js](https://expressjs.com/)
- **Databases**: 
  - **PostgreSQL**: Stores relational user data (Accounts, Auth).
  - **MongoDB**: Stores flexible, document-based task data.
- **Data Access**:
  - `pg` (node-postgres) for raw SQL queries to PostgreSQL.
  - `mongoose` for object modeling in MongoDB.
- **Security**: 
  - `bcryptjs` for password hashing.
  - `jsonwebtoken` (JWT) for secure, stateless authentication.
- **Validation**: `joi` for schema-based request validation.

---

## 📋 Prerequisites

Before running this application, ensure you have the following installed:

- **Node.js**: v16.x or higher
- **PostgreSQL**: v12.x or higher (Running on default port 5432)
- **MongoDB**: v4.4 or higher (Running on default port 27017)

---

## ⚙️ Local Setup and Installation

### 1. Database Setup

#### PostgreSQL
1. Open your PostgreSQL terminal (psql) or a tool like pgAdmin.
2. Create a new database named `task_manager`:
   ```sql
   CREATE DATABASE task_manager;
   ```
3. The application will automatically create the `users` table upon the first successful connection.

#### MongoDB
1. Ensure your MongoDB service is running.
2. No manual database creation is required; MongoDB will create the `task_manager` database automatically when data is first written.

### 2. Environment Configuration
The project uses a `.env` file for configuration. Ensure the following variables are set:

```env
PORT=3000
PG_URL=postgresql://<username>:<password>@localhost:5432/taskdb
MONGODB_URI=mongodb://localhost:27017/task_manager
JWT_SECRET=your_super_secure_random_string
```
*(Replace `<username>` and `<password>` with your PostgreSQL credentials.)*

### 3. Installation
Navigate to the project root and install the necessary dependencies:
```bash
npm install
```

### 4. Running the Application
- **Development Mode** (with auto-reload):
  ```bash
  npm run dev
  ```
- **Production Mode**:
  ```bash
  npm start
  ```
The server will be available at `http://localhost:3000`.

## 🌐 Base URL

http://localhost:3000/api

---

## 📖 API Documentation

### 🔐 Authentication Endpoints

#### **Register a New User**
- **URL**: `POST /api/auth/register`
- **Request Body**:
  ```json
  {
    "email": "sam@example.com",
    "password": "SecurePassword123"
  }
  ```
- **Success Response (201 Created)**:
  ```json
  {
    "message": "Registration successful",
    "user": {
      "id": 1,
      "email": "sam@example.com"
    }
  }
  ```

#### **Login User**
- **URL**: `POST /api/auth/login`
- **Request Body**:
  ```json
  {
    "email": "sam@example.com",
    "password": "SecurePassword123"
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ..."
  }
  ```

#### **Get User Profile**
- **URL**: `GET /api/auth/profile`
- **Headers**: `Authorization: Bearer <token>`
- **Success Response (200 OK)**:
  ```json
  {
    "user": {
      "id": 1,
      "email": "sam@example.com",
      "created_at": "2024-04-05T10:00:00Z"
    }
  }
  ```

#### **Logout User**
- **URL**: `POST /api/auth/logout`
- **Headers**: `Authorization: Bearer <token>`
- **Success Response (200 OK)**:
  ```json
  {
    "message": "Logout successful"
  }
  ```

---

### 📝 Task Management Endpoints
*(All task endpoints require an `Authorization: Bearer <token>` header)*

#### **Create a Task**
- **URL**: `POST /api/tasks`
- **Request Body**:
  ```json
  {
    "title": "Fix Frontend Bugs",
    "description": "Resolve layout issues on the dashboard",
    "dueDate": "2024-05-10",
    "status": "pending"
  }
  ```
- **Success Response (201 Created)**:
  ```json
  {
    "task": {
      "_id": "60d...abc",
      "userId": 1,
      "title": "Fix Frontend Bugs",
      "description": "Resolve layout issues on the dashboard",
      "dueDate": "2024-05-10T00:00:00.000Z",
      "status": "pending",
      "createdAt": "2024-04-05T..."
    }
  }
  ```

#### **Get All Tasks**
- **URL**: `GET /api/tasks`
- **Success Response (200 OK)**:
  ```json
  {
    "tasks": [
      { "_id": "...", "title": "Fix Frontend Bugs", ... }
    ]
  }
  ```

#### **Get Task by ID**
- **URL**: `GET /api/tasks/:id`
- **Success Response (200 OK)**:
  ```json
  {
    "task": { ... }
  }
  ```

#### **Update a Task**
- **URL**: `PUT /api/tasks/:id`
- **Request Body**:
  ```json
  {
    "status": "completed"
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "task": { ... "status": "completed" }
  }
  ```

#### **Delete a Task**
- **URL**: `DELETE /api/tasks/:id`
- **Success Response (200 OK)**:
  ```json
  {
    "message": "Task deleted successfully"
  }
  ```

---

## 🏗️ Folder Structure

```text
src/
├── config/             # Database connection logic (PostgreSQL & MongoDB)
├── controllers/        # Business logic for auth and task operations
├── middleware/         # Auth verification and global error handling
├── models/             # Database schemas/models
│   ├── mongo/          # Mongoose models (Tasks)
│   └── postgres/       # PostgreSQL query adapters (Users)
├── routes/             # Express route definitions
├── validators/         # Joi validation schemas for incoming requests
├── app.js              # Express application configuration
└── server.js           # Entry point – starts the server
```

---

## 🎨 Design Decisions

### **1. Dual Database Strategy**
The application uses two different types of databases to leverage their respective strengths:
- **PostgreSQL (Users)**: Relational databases are excellent for structured data with strict schemas, such as user accounts and authentication details. It ensures data integrity and supports complex joins if needed in the future.
- **MongoDB (Tasks)**: Document-oriented databases provide flexibility for task data, which might vary in structure. It allows for easier scaling and handling of nested sub-tasks or dynamic metadata.

### **2. Layered Architecture**
By separating concerns into Routes, Controllers, Models, and Validators, the codebase remains modular:
- **Validation Layer**: Uses `joi` to ensure that only valid data reaches the controllers, preventing unnecessary database hits.
- **Middleware Layer**: Centralizes authentication logic and error handling, reducing code duplication.
- **Controller Layer**: Keeps the logic for processing requests clean and focused on business rules.

### **3. Ownership Isolation**
Security is a priority; the backend ensures that users can only retrieve or modify tasks they created. This is enforced at the database query level in every task-related endpoint by checking the `userId` associated with each task.

### **4. Error Handling**
Implemented a global error handler coupled with `express-async-errors` to catch all synchronous and asynchronous failures, ensuring the API always returns a structured JSON error response instead of crashing.
