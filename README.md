# Student Placement Tracking API 🎓

A simple, robust Express and MongoDB backend application managing student placement records. 

This project efficiently handles storing and manipulating student details including course enrollments and placement statuses with full validation and centralized error handling logic to protect data integrity.

## Features ✨
- **Full CRUD Application**: Add, Retrieve, Update, and Delete student records.
- **Data Validation**: Enforced at the Mongoose Schema level (Required fields: `name`, `email`, `phone`, `course`).
- **Comprehensive Error Handling**: All endpoints feature Try/Catch implementations returning standardized JSON error codes.
- **RESTful Endpoints**: Proper status codes (`201 Created`, `400 Bad Request`, `404 Not Found`, `500 Server Error`).

## Prerequisites ⚙️
- Node.js installed
- MongoDB installed and running locally, or access to a MongoDB Atlas cluster URI.

## Installation 🚀

1. Clone the repository:
   ```bash
   git clone https://github.com/prashanth9894/Mongo-CRUD.git
   ```
2. Navigate to the project directory:
   ```bash
   cd Mongo-CRUD
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage 💻

Start the Express development server:
```bash
node app.js
# Or if you use nodemon
# npx nodemon app.js
```
The server will run on `http://localhost:3000`.

## API Endpoints 🛣️

| Method | Endpoint | Description |
|---|---|---|
| **POST** | `/students` | Add a new student into the database. |
| **GET** | `/students` | Fetch a list of all students. |
| **GET** | `/placed` | Filter list exclusively for placed students. |
| **PUT** | `/students/:id` | Update an existing student's record using their database ID. |
| **DELETE**| `/students/:id` | Delete a student's record entirely using their database ID. |

## Tech Stack 🛠️
- **JavaScript (Node.js)**
- **Express.js** (Web Server Framework)
- **MongoDB** (NoSQL Database)
- **Mongoose** (MongoDB Object Modeling)
