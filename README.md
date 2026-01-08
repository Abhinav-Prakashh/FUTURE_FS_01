# Personal Portfolio Website (FUTURE_FS_01)

A full‑stack **personal portfolio website** built to showcase projects, skills, and contact information.

The project includes:

* **Frontend** built with HTML, CSS, and JavaScript
* **Backend** built with Node.js and Express
* **Database** using MySQL

---

## 🚀 Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript (Vanilla)

### Backend

* Node.js
* Express.js

### Database

* MySQL

---

## 📁 Project Structure

```
project-root/
│
├── public/              # Frontend files
│   ├── assets/
│   ├── js/
│   │   └── form.js
│   ├── index.html
│   └── style.css
│
├── server/              # Backend files
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   ├── node_modules/
│   └── .env
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Abhinav-Prakashh/FUTURE_FS_01.git
cd your-repo-name
```

---

### 2️⃣ Install dependencies

Navigate to the server folder and install dependencies:

```bash
cd server
npm install
```

---

### 3️⃣ Environment Variables

Create a `.env` file inside the `server` folder and add your MySQL credentials:

```
DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASS=your_database_password
DB_NAME=your_database_name
```

> ⚠️ **Do not commit `.env` to GitHub**

---

## ▶️ Running the Application

From the `server` directory:

### Development mode

```bash
nodemon server.js
```

### Production mode

```bash
node server.js
```

The server will start and serve the frontend from the `public` folder.

---

## 🌐 Features

* Responsive personal portfolio UI
* Backend API using Express
* Contact form connected to MySQL database
* Single application serving frontend and backend

---

## 📌 Notes

* Make sure MySQL is running before starting the server
* Update database credentials correctly in the `.env` file
* The frontend communicates with the backend using relative API paths

---

## 📄 License

This project is for personal and educational use.

---

⭐ If you like this project, consider giving it a star!
