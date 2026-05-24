# 📚 School Library Management API

A RESTful API for managing a school library — books, authors, students, attendants, and borrowing/returning.

Built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.

---

## 🚀 Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd library-system
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and set your MongoDB URI:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/library-system
```

### 4. Start the server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server runs at `http://localhost:5000`

---

## 📖 API Documentation

### Base URL
```
http://localhost:5000
```

---

### 👤 Authors

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/authors` | Create a new author |
| GET | `/authors` | Get all authors |
| GET | `/authors/:id` | Get a single author |
| PUT | `/authors/:id` | Update an author |
| DELETE | `/authors/:id` | Delete an author |

**Create / Update Author — Request Body:**
```json
{
  "name": "Chinua Achebe",
  "bio": "Nigerian novelist and poet"
}
```

---

### 📗 Books

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/books` | Create a new book |
| GET | `/books` | Get all books |
| GET | `/books/:id` | Get a single book |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |
| POST | `/books/:id/borrow` | Borrow a book |
| POST | `/books/:id/return` | Return a book |

**Create Book — Request Body:**
```json
{
  "title": "Things Fall Apart",
  "isbn": "978-0-385-47454-2",
  "authors": ["<authorId>"]
}
```

**Borrow Book — Request Body:**
```json
{
  "studentId": "<studentId>",
  "attendantId": "<attendantId>",
  "returnDate": "2026-04-01"
}
```

> ℹ️ When a book is OUT, the response includes full student details, attendant details, and return date.

---

### 🎓 Students

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/students` | Create a new student |
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get a single student |

**Create Student — Request Body:**
```json
{
  "name": "Emeka Okafor",
  "email": "emeka@school.edu",
  "studentId": "STU-001"
}
```

---

### 🏫 Library Attendants

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/attendants` | Create a new attendant |
| GET | `/attendants` | Get all attendants |

**Create Attendant — Request Body:**
```json
{
  "name": "Mr. Bello",
  "staffId": "STAFF-001"
}
```

---

## 📐 Project Structure

```
/library-system
  /config
    db.js              ← MongoDB connection
  /controllers
    authorController.js
    bookController.js
    studentController.js
    attendantController.js
  /models
    Author.js
    Book.js
    Student.js
    Attendant.js
  /routes
    authorRoutes.js
    bookRoutes.js
    studentRoutes.js
    attendantRoutes.js
  server.js            ← Entry point
  .env.example
  package.json
  README.md
```

---

## 🔁 Borrowing & Returning Logic

### Borrow
- Book **must** have status `"IN"`
- On success: status → `"OUT"`, sets `borrowedBy`, `issuedBy`, `returnDate`

### Return
- Book **must** have status `"OUT"`
- On success: status → `"IN"`, clears `borrowedBy`, `issuedBy`, `returnDate`
