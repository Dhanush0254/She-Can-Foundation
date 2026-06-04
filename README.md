# She Can Foundation Contact Form Project

This is a Full Stack Development project created for the "She Can Foundation" internship task. It features a modern, responsive frontend built with React (Vite) and a robust backend built with Node.js, Express, and MongoDB.

## Features

- **Modern UI**: Clean, mobile-first responsive design with glassmorphism and smooth micro-animations.
- **Contact Form**: Validates inputs (name, email, message) and displays success/error notifications.
- **Secure Admin Dashboard**: JWT-based authentication to view, search, and delete form submissions.
- **RESTful API**: Clean backend architecture for handling form submissions and admin tasks.
- **Database**: MongoDB integration for persistent storage of submissions.

## Project Structure

- `/frontend` - React application built with Vite and Vanilla CSS.
- `/backend` - Node.js/Express server and MongoDB schemas.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account (or local MongoDB instance)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables. The `.env` file is already created, but if you're using MongoDB Atlas, update the `MONGODB_URI`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/she-can-foundation # Replace with Atlas URI for production
   JWT_SECRET=super_secret_jwt_key_for_she_can_foundation
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=admin123
   ```
4. Start the backend server:
   ```bash
   npm start
   # or for development:
   # npx nodemon index.js
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Deployment

### Frontend (Vercel)
1. Push your code to GitHub.
2. Go to [Vercel](https://vercel.com/) and import your repository.
3. Set the **Root Directory** to `frontend`.
4. The Build Command (`npm run build`) and Output Directory (`dist`) will be automatically detected.
5. Deploy!

*(Note: After deploying the backend, update the `http://localhost:5000` URLs in `frontend/src/pages/*.jsx` to your deployed backend URL).*

### Backend (Render)
1. Push your code to GitHub.
2. Go to [Render](https://render.com/) and create a new **Web Service**.
3. Connect your repository and set the **Root Directory** to `backend`.
4. Set the Build Command to `npm install` and the Start Command to `node index.js`.
5. Under Environment Variables, add:
   - `MONGODB_URI` (Your MongoDB Atlas connection string)
   - `JWT_SECRET`
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD`
6. Deploy!

## Technologies Used
- **Frontend**: React, Vite, React Router, React Icons, Vanilla CSS
- **Backend**: Node.js, Express, Mongoose, JWT, bcrypt, Helmet, CORS
- **Database**: MongoDB
