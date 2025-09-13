📌 Users Management App

A simple CRUD application built with React + Redux Toolkit + TypeScript + TailwindCSS + Axios + Vite.
The app allows managing users (Create – Read – Update – Delete) connected to an external API.

🚀 Features

🔹 Display Users in a styled table.

🔹 Add New User with email validation.

🔹 Update User (Optimistic Update without re-fetch).

🔹 Delete User easily.

🔹 Loading State while fetching data.

🔹 Error Handling for failed requests.

🛠️ Tech Stack

⚛️ React 18

🎯 TypeScript

🎨 TailwindCSS

📦 Redux Toolkit for state management

🌐 Axios for API calls

⚡ Vite as a build tool

📂 Project Structure
src/
│── App.tsx            # Main app file
│── Form.tsx           # Form to add a new user
│── Table.tsx          # Table to view/edit/delete users
│── APi/api.ts         # API base URL
│── Store/             # Redux store & slices
│── index.css          # Tailwind styles

⚡ Installation & Setup

Clone the repo:

git clone https://github.com/your-username/users-management-app.git
cd users-management-app


Install dependencies:

npm install


Run the development server:

npm run dev

🌐 API Endpoints

The app connects to an API that returns JSON data:

GET /users → Get all users

POST /users → Add a new user

GET /users/:id → Get a single user

PUT /users/:id → Update user

DELETE /users/:id → Delete user

🖼️ Screenshots
🔹 Users Table

(Insert screenshot here)

🔹 Add User Form

(Insert screenshot here)

🔹 Edit User

(Insert screenshot here)

👨‍💻 Author

Ali
Frontend Developer passionate about React, Tailwind, and Redux.
