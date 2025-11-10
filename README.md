# 📝 Task Tracker

A full-stack **Task Management Application** built with **React (frontend)** and **Node.js + Express + SQLite (backend)**.  
Users can create, view, edit, and delete tasks with attributes like **priority, status, and due date**.  
Authentication is handled via **JWT tokens**, and the UI is clean, responsive, and styled with CSS.


## 🚀 Features

- 🔐 **User Authentication** using JWT tokens  
- 🧩 **CRUD Operations** for tasks (Create, Read, Update, Delete)  
- ⚡ **Responsive UI** built in React Class Components  
- 🕒 **Task Properties:** Title, Description, Priority, Status, Due Date  
- 💾 **SQLite Database** for lightweight persistent storage  
- 🧠 **Backend Validation** for task fields (priority/status constraints)  
- 🎨 **Inline Editing** with form-like cards  


## 🧱 Project Structure

```
task-tracker/
├── backend/
│   ├── node_modules/
│   ├── server.js             # Main Express application setup, database initialization
│   ├── package.json
│   ├── src/
│   │   ├── routes/           # Express routers (e.g., tasks.router.js)
│   │   └── db/               # Database connection and schema creation logic
│   └── task_tracker.db       
├── frontend/
│   ├── node_modules/
│   ├── package.json          
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/       
│       └── App.js / app.js   # Main application logic
├── README.md                 # Setup and run instructions
├── DECLARATION.md            # AI usage confirmation
└── notes.md                  # Design rationale
```


## ⚙️ Tech Stack

**Frontend:** React (Class Components), JavaScript, CSS  
**Backend:** Node.js, Express.js  
**Database:** SQLite  



## 🧩 API Endpoints

### 🔹 Authentication
| Method | Endpoint | Description |
|---------|-----------|-------------|
| `POST` | `/login` | Login and receive JWT token |

### 🔹 Tasks
| Method | Endpoint | Description |
|---------|-----------|-------------|
| `GET` | `/tasks` | Get all tasks for logged-in user |
| `POST` | `/tasks` | Create a new task |
| `PUT` | `/tasks/:id` | Update a specific task |
| `DELETE` | `/tasks/:id` | Delete a task |


## 🧩 Table Schema

**users Table**

| Column       | Type           |
| ------------ | -------------- |
| `id`         | INTEGER        |
| `username`   | VARCHAR(50)    |
| `password`   | TEXT           |
| `created_at` | DATETIME       |

**tasks Table**

| Column        | Type     |
| ------------- | -------- |
| `id`          | INTEGER  |
| `title`       | TEXT     |
| `due_date`    | TEXT     |
| `created_at`  | DATETIME |
| `user_id`     | INTEGER  |


## 🔐 JWT Authentication Flow

User logs in using valid credentials (/login)

Server issues a JWT token

Token is stored in browser cookies (js-cookie)

Every /tasks API call includes the Authorization: Bearer token header

## 🧑‍💻 Sample Login Credentials

You can use the following test user credentials to log in and explore the app:

| Field        | Value                 |
|--------------|-----------------------|
| **Email**    | `rahul2021@email.com` |
| **Password** | `rahul2021`           |

> ⚠️ These credentials are only for demo purposes.  
> You can also register a new user when registration is enabled.(future improvements)


## 🧰 Setup & Installation

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/Vinay-Sathupati/task-tracker.git
cd task-tracker
```

### 2️⃣ Backend Setup
```bash
cd backend
npm install
npm run dev
```
Server runs at: http://localhost:3000

### 3️⃣ Frontend Setup
```bash
cd ../frontend
npm install
npm start
```
Frontend runs at: http://localhost:3001
