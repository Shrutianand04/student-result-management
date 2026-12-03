# Student Result Management System

A backend-based Student Result Management System built using **Node.js, Express.js, and MongoDB**. This project provides APIs to manage students, their academic results, and secure user authentication using JWT.

## Features

### 1. Authentication
- User Registration
- User Login
- Password Hashing using bcrypt
- JWT-based Authentication
- Protected API Routes

### 2. Student Management
- Add New Student
- View All Students
- Search Student by Roll Number
- Update Student Details
- Delete Student

### 3. Result Management
- Add Student Results
- View All Results
- Search Result by Roll Number
- Update Results
- Delete Results
- Automatic Total Marks Calculation
- Automatic Percentage Calculation
- Automatic Grade Calculation
- Pass/Fail Status

### 4. Result Calculation Rules

- Total Subjects: 5
- Maximum Marks per Subject: 100
- Maximum Total Marks: 500
- Minimum Passing Marks per Subject: 33

| Percentage | Grade |
|---|---|
| 90% and above | A+ |
| 80% – 89% | A |
| 70% – 79% | B |
| 60% – 69% | C |
| 50% – 59% | D |
| Below 50% | F |

A student passes only when they score at least 33 marks in every subject.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- JWT (JSON Web Token)
- bcryptjs
- dotenv
- Postman
- Git & GitHub

## Project Structure

```text
student-result-management/
│
├── backend/
│   ├── controllers/
│   │   ├── resultController.js
│   │   └── studentController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── result.js
│   │   ├── student.js
│   │   └── userModel.js
│   │
│   ├── routes/
│   │   ├── resultRoutes.js
│   │   └── studentRoutes.js
│   │
│   ├── database.js
│   ├── register.js
│   ├── login.js
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Shrutianand04/student-result-management.git
```

### 2. Navigate to Backend

```bash
cd student-result-management/backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

Add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own credentials. Never upload your `.env` file to GitHub.

### 5. Start the Server

```bash
node server.js
```

Server runs at:

```text
http://localhost:5000
```

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |

### Student APIs

All student routes require a valid JWT token.

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/students | Add Student |
| GET | /api/students | Get All Students |
| GET | /api/students/:rollNumber | Get Student |
| PUT | /api/students/:rollNumber | Update Student |
| DELETE | /api/students/:rollNumber | Delete Student |

### Result APIs

All result routes require a valid JWT token.

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/results | Add Result |
| GET | /api/results | Get All Results |
| GET | /api/results/:rollNumber | Get Result |
| PUT | /api/results/:rollNumber | Update Result |
| DELETE | /api/results/:rollNumber | Delete Result |

### Profile API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/profile | Get Authenticated User Profile |

## Authentication

Protected routes use JWT authentication.

Add the following header in Postman:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## API Testing

All APIs have been tested using Postman, including:

- Registration and Login
- JWT Authentication
- Student CRUD Operations
- Result CRUD Operations
- Marks Validation
- Grade and Percentage Calculation
- Pass/Fail Validation
- Duplicate Result Prevention
- Student Existence Validation

## Team Members and Contributions

| Team Member | Contribution |
|---|---|
| Shruti Anand | Authentication and JWT |
| Ashi Agarwal | Student Management |
| Harshita Varshney | Result Management |

## Repository

GitHub: https://github.com/Shrutianand04/student-result-management

---

**Student Result Management System**  
A collaborative backend development project.
