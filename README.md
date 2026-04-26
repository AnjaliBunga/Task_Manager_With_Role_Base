# Task Manager with Roles

A full-stack role-based task management app where:
- **Admins** can create, update, delete, and assign tasks.
- **Users** can view their assigned tasks and update progress.

The project is split into:
- `Backend` (Node.js + Express + MongoDB)
- `Frontend-web` (React + Vite)

## Tech Stack

### Frontend
- React
- React Router
- Vite
- Plain CSS (custom UI styling + skeleton loaders)

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- JWT (authentication)
- bcrypt (password hashing)
- CORS + dotenv

## Project Flow

### 1) Authentication and Authorization
- User signs up or logs in from the frontend.
- Backend validates credentials and returns a JWT token on login.
- Frontend stores token and sends it in `Authorization: Bearer <token>` for protected APIs.
- Backend middleware verifies token and role before allowing protected actions.

### 2) Role-based behavior
- **Admin role**
  - Create task
  - View all tasks
  - Update/Delete any task
  - View all users
  - Update/Delete users
- **User role**
  - View only their assigned tasks
  - Update task status on assigned tasks

### 3) Task lifecycle
- Task starts as `pending`
- User can move to `in_progress`
- User can then move to `completed`
- Backend validates allowed status transitions

## Main Features

- Role-based login/signup
- Admin dashboard pages:
  - Create Task
  - Task Board (search + update + delete)
  - Team Directory (search + user cards)
- User dashboard page:
  - My Tasks with status controls
- Profile page for both roles
- Improved modern UI across pages
- Skeleton card loaders during API loading states

## API Overview

Base URL (default): `http://localhost:5000/api`

### Auth/User routes
- `POST /api/role/signup`
- `POST /api/role/login`
- `GET /api/role/allusers` (admin)
- `GET /api/role/user/:id` (admin)
- `PUT /api/role/user/:id` (admin)
- `DELETE /api/role/user/:id` (admin)

### Task routes
- `POST /api/task` (admin)
- `GET /api/task` (user/admin, returns assigned tasks for current user flow)
- `GET /api/task/all` (admin)
- `PUT /api/task/:id` (admin)
- `PATCH /api/task/:id` (user status update)
- `DELETE /api/task/:id` (admin)

## Folder Structure

```txt
Task_Manager_with_Roles/
  Backend/
    config/
    controllers/
    MiddleWare/ or middleware/   # existing project naming
    models/
    routes/
    index.js
  Frontend-web/
    src/
      pages/
      services/
      styles.css
    package.json
```

## Setup Instructions

## 1) Clone and install

```bash
git clone <your-repo-url>
cd Task_Manager_with_Roles
```

Install backend dependencies:

```bash
cd Backend
npm install
```

Install frontend dependencies:

```bash
cd ../Frontend-web
npm install
```

## 2) Configure environment variables

Create `Backend/.env`:

```env
MONGODBURL=your_mongodb_connection_string
JWTSECRETKEY=your_jwt_secret
PORT=5000
```

Optional frontend env (if backend runs on different host/port):

Create `Frontend-web/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## 3) Run the project

Run backend:

```bash
cd Backend
npm run dev
```

Run frontend in another terminal:

```bash
cd Frontend-web
npm run dev
```

## 4) Open app

- Frontend: `http://localhost:5173` (default Vite port)
- Backend health check: `http://localhost:5000/health`

## Usage Guide

### Admin flow
1. Login as admin.
2. Go to **Create Task** and assign tasks to users.
3. Use **Task Board** to search, edit, and delete tasks.
4. Use **Team Directory** to manage users.

### User flow
1. Login as user.
2. Open **My Tasks** to see assigned work.
3. Update task status until completed.
4. Check **My Profile** for account info.

## Available Scripts

### Backend (`Backend/package.json`)
- `npm run dev` - start with nodemon
- `npm start` - start with node

### Frontend (`Frontend-web/package.json`)
- `npm run dev` - start Vite dev server
- `npm run build` - production build
- `npm run preview` - preview production build

## Notes

- This project uses role checks on backend routes; always test with both admin and user accounts.
- If CORS/API issues occur, confirm:
  - backend is running on port `5000`
  - `VITE_API_BASE_URL` matches backend URL

