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

## Deployment (Render)

This project is fully configured to be deployed on [Render](https://render.com/) using the included `render.yaml` Blueprint.

1. Push your code to a GitHub repository.
2. Go to your Render Dashboard and click **New > Blueprint**.
3. Connect your GitHub repository.
4. Render will automatically detect the `render.yaml` file and set up both the **Frontend (Static Site)** and **Backend (Web Service)** for you!
5. *Important*: Once the services are created, go to the Backend service settings in Render, navigate to "Environment", and paste your MongoDB Atlas connection string into the `MONGODB_URI` environment variable.
6. (Optional) Once deployed, update the `http://localhost:5000` fetch URLs in `frontend/src/pages/*.jsx` to point to your new live backend URL on Render, then trigger a manual deploy for the frontend in the Render dashboard.

## Technologies Used
- **Frontend**: React, Vite, React Router, React Icons, Vanilla CSS
- **Backend**: Node.js, Express, Mongoose, JWT, bcrypt, Helmet, CORS
- **Database**: MongoDB
