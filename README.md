# MyBlog - MERN Stack Blog Application

A full-stack Blog Application built using MongoDB, Express.js, React.js and Node.js.

## Features

- User Registration and Login
- JWT Authentication
- Create Blog Posts
- Upload Blog Images
- View All Blog Posts
- View Single Blog Details
- Edit Own Blog Posts
- Delete Own Blog Posts
- Search Blogs by Title
- Pagination
- Ownership Authorization

## Technologies Used

### Frontend

- React.js
- Vite
- Axios
- React Router DOM
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Multer

## Project Structure

```text
Blog App/
├── client/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── Login.jsx
│       ├── Register.jsx
│       ├── CreatePost.jsx
│       ├── EditPost.jsx
│       └── PostDetail.jsx
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   ├── .env
│   └── server.js
│
└── README.md
```

## Installation

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend URL:

http://localhost:5173

Backend URL:

http://localhost:5000

## API Endpoints

| Method | Endpoint           | Description     |
| ------ | ------------------ | --------------- |
| POST   | /api/auth/register | Register User   |
| POST   | /api/auth/login    | Login User      |
| POST   | /api/posts         | Create Blog     |
| GET    | /api/posts         | Get All Blogs   |
| GET    | /api/posts/:id     | Get Single Blog |
| PUT    | /api/posts/:id     | Update Blog     |
| DELETE | /api/posts/:id     | Delete Blog     |

## Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Only the blog owner can update or delete their posts.
- Unauthorized access returns HTTP 403.

## Author

MERN Stack Internship Project
