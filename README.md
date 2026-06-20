# 📋 TaskFlow — Mini Project Management Portal

A full-stack web application that allows users to **view, create, complete, and delete tasks**. Built with React.js on the frontend and Node.js/Express.js on the backend, with MongoDB Atlas as the database.

---

## 🛠️ Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React.js, Axios, Bootstrap 5, React Router v6 |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB Atlas (Mongoose ODM)        |
| Platform   | macOS                               |

---

## 📁 Folder Structure

```
project-management-portal/
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Navbar.js
│       │   └── TaskCard.js
│       ├── pages/
│       │   ├── Dashboard.js
│       │   └── AddTask.js
│       ├── services/
│       │   └── api.js
│       ├── App.js
│       ├── App.css
│       └── index.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── README.md
```

---

## ⚙️ Setup Instructions

### Prerequisites

- **Node.js** (v16 or higher) — [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Atlas** account — [Sign up](https://www.mongodb.com/atlas)

### Step 1: Clone / Navigate to the Project

```bash
cd project-management-portal
```

### Step 2: Configure MongoDB Atlas

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/) and create a free cluster.
2. Create a database user with a username and password.
3. Whitelist your IP address (or use `0.0.0.0/0` for development).
4. Get your connection string (click **Connect → Connect your application**).
5. Open `backend/.env` and replace the placeholder:

```
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/projectDB?retryWrites=true&w=majority
```

### Step 3: Start the Backend

```bash
cd backend
npm install
npm run dev
```

The backend API will run on **http://localhost:5000**.

### Step 4: Start the Frontend

Open a **new terminal** window:

```bash
cd frontend
npm install
npm start
```

The frontend will run on **http://localhost:3000**.

---

## 🔗 API Endpoints

| Method   | Endpoint        | Description              | Request Body                                    |
|----------|-----------------|--------------------------|------------------------------------------------|
| `GET`    | `/tasks`        | Fetch all tasks          | None                                           |
| `POST`   | `/tasks`        | Create a new task        | `{ "title", "description", "status" }`         |
| `PUT`    | `/tasks/:id`    | Update a task by ID      | `{ "title", "description", "status" }` (any)   |
| `DELETE` | `/tasks/:id`    | Delete a task by ID      | None                                           |

### Example: Create a Task (using cURL)

```bash
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Complete assignment", "description": "Finish the project management portal", "status": "In Progress"}'
```

---

## ✨ Features

- **Dashboard** — View all tasks as responsive cards with status badges
- **Add Task** — Form with validation (title, description, status dropdown)
- **Complete Task** — Mark any task as "Completed" with one click
- **Delete Task** — Remove tasks with a confirmation dialog
- **Dark Mode** — Toggle between light and dark themes (persisted in localStorage)
- **Loading Spinner** — Shown while tasks are being fetched
- **Empty State** — Friendly message when no tasks exist
- **Error Handling** — Retry button if the backend is unreachable
- **Responsive Design** — Works on desktop, tablet, and mobile

---

## 📝 Assumptions

1. **MongoDB Atlas** is used as the database; a valid connection string must be provided in `backend/.env`.
2. The backend runs on **port 5000** and the frontend on **port 3000**.
3. **CORS** is enabled on the backend to allow cross-origin requests from the frontend.
4. Task **status** can be one of: `Pending`, `In Progress`, or `Completed`.
5. The `created_at` field is **auto-generated** by MongoDB when a task is created.
6. **No authentication** is implemented — this is a simple project management tool for demonstration purposes.
7. The application is designed for **local development** and is not configured for production deployment.

---

## 👨‍💻 Author

Built as a Full Stack Developer assignment using the MERN stack (MongoDB, Express, React, Node.js).
