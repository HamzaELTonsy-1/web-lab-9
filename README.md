# CSE343 Web Development — Lab 9

## Course Management API (Express, MongoDB, Mongoose, and Express Router)

This project replaces the Lab 8 in-memory Mini-Twitter arrays with the Lab 9 Course Management API. Course data is saved in MongoDB through Mongoose, and the course endpoints are separated into an Express router.

## Project structure

```text
course-api/
├── server.js
├── package.json
├── .env.example
├── routes/
│   └── courseRouter.js
└── models/
    └── Course.js
```

- `server.js` creates the Express app, uses JSON middleware, connects to MongoDB, and mounts the router.
- `models/Course.js` defines the Mongoose schema and Course model.
- `routes/courseRouter.js` contains the CRUD endpoints using `express.Router()`.

## Course fields

| Field | Type | Required | Default / rule |
| --- | --- | --- | --- |
| `title` | String | Yes | Trimmed |
| `description` | String | Yes | Trimmed |
| `instructor` | String | Yes | Instructor's name; trimmed |
| `price` | Number | Yes | Must be 0 or greater |
| `category` | String | Yes | Trimmed |
| `enrolledStudents` | Number | No | Defaults to `0`; must be 0 or greater |

Mongoose also adds `createdAt` and `updatedAt` timestamps.

## Setup and run

1. Install Node.js.
2. In this project folder, install the packages:

   ```bash
   npm install
   ```

3. Create a MongoDB database using MongoDB Atlas or a local MongoDB server.
4. Copy `.env.example` and rename the copy to `.env`.
5. Put your MongoDB connection string in `MONGODB_URI` inside `.env`. Replace the example username, password, and cluster URL with your own values. Do not share or upload your real connection string.
6. Start the server:

   ```bash
   npm start
   ```

The server runs at `http://localhost:3000` by default. Visit `/` to check that the API is running.

## API endpoints

All course routes start with `/api/courses`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/courses` | Create a course |
| `GET` | `/api/courses` | Get all courses |
| `GET` | `/api/courses/:id` | Get one course by MongoDB ID |
| `PUT` | `/api/courses/:id` | Update a course |
| `DELETE` | `/api/courses/:id` | Delete a course |

## Test the endpoints

You can test these requests using Postman, Thunder Client, or curl. For `POST` and `PUT`, select **Body → raw → JSON** in Postman / Thunder Client and use `Content-Type: application/json`.

### 1. Create a course

`POST http://localhost:3000/api/courses`

```json
{
  "title": "Node.js and Express",
  "description": "Learn to build REST APIs with Node.js and Express.",
  "instructor": "Ahmed Hassan",
  "price": 49.99,
  "category": "Web Development"
}
```

`enrolledStudents` is optional and will be set to `0` automatically when it is not provided. MongoDB generates the course `_id`.

### 2. Get all courses

`GET http://localhost:3000/api/courses`

### 3. Get one course

`GET http://localhost:3000/api/courses/<course_id>`

Replace `<course_id>` with the `_id` returned by the create request.

### 4. Update a course

`PUT http://localhost:3000/api/courses/<course_id>`

```json
{
  "price": 59.99,
  "enrolledStudents": 12
}
```

You can send one or more of the course fields. The endpoint uses Mongoose `updateOne()` with schema validation, then reads the document again to return the updated course.

### 5. Delete a course

`DELETE http://localhost:3000/api/courses/<course_id>`

## Notes

- The API uses MongoDB, not JavaScript arrays, to store courses.
- Course IDs are MongoDB ObjectIds, not manually generated numbers.
- A missing course returns `404`; an invalid ID or invalid field value returns `400`.
- The server will not start until a valid `MONGODB_URI` is configured.
