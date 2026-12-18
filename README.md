# Futsal Booking System

A futsal turf booking web app.

- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Database:** MySQL (via XAMPP)

Currently implemented: customer **signup** and **login** (passwords hashed with bcrypt, login returns a JWT).

---

## Project structure

```
cse370/
├── frontend/          React + Vite app
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── Signup.jsx
│       └── Login.jsx
└── backend/           Express API
    ├── index.js       Server, DB pool, signup and login endpoints
    ├── .env           Your local secrets (NOT in git)
    └── package.json
```

---

## Prerequisites

Install these first:

- [Node.js](https://nodejs.org/) (v18 or newer)
- [Git](https://git-scm.com/)
- [XAMPP](https://www.apachefriends.org/) (for MySQL and phpMyAdmin)

---

## Setup

### 1. Clone the repo

```
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO
```

### 2. Set up the database

1. Open the **XAMPP Control Panel** and start **MySQL**.
2. Open phpMyAdmin at <http://localhost/phpmyadmin>.
3. Go to the **SQL** tab and run:

```sql
CREATE DATABASE IF NOT EXISTS futsal_booking_db;
USE futsal_booking_db;

CREATE TABLE IF NOT EXISTS customer (
    CustID INT AUTO_INCREMENT PRIMARY KEY,
    Fname VARCHAR(50) NOT NULL,
    Lname VARCHAR(50) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE,
    Password_hash VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS customer_phone (
    CustID INT NOT NULL,
    Phone VARCHAR(20) NOT NULL,
    PRIMARY KEY (CustID, Phone),
    FOREIGN KEY (CustID) REFERENCES customer(CustID) ON DELETE CASCADE
);
```

> If the team has a full SQL dump of the project database, import that instead. Just make sure `customer` has a `Password_hash VARCHAR(255) NOT NULL` column, and `customer_phone` has `CustID` and `Phone`.

### 3. Set up the backend

```
cd backend
npm install
```

Create a file named `.env` inside `backend/` (copy `.env.example` if it exists):

```
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=futsal_booking_db
DB_PORT=3306

JWT_SECRET=paste_a_long_random_string_here
```

Generate a JWT secret with:

```
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

- Default XAMPP MySQL has user `root` and an empty password. If you set a password, put it in `DB_PASSWORD`.
- Every teammate generates their own `JWT_SECRET` for local development.
- **Never commit `.env`** (it is listed in `.gitignore`).

Start the backend:

```
npm run dev
```

You should see: `Server running on port 5000`

### 4. Set up the frontend

Open a **second terminal**:

```
cd frontend
npm install
npm run dev
```

Open the URL it prints (usually <http://localhost:5173>).

---

## Running the project (every time)

1. Start **MySQL** in XAMPP.
2. Terminal 1: `cd backend` then `npm run dev`
3. Terminal 2: `cd frontend` then `npm run dev`
4. Open <http://localhost:5173>

---

## API endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint           | Purpose            |
|--------|--------------------|--------------------|
| POST   | `/api/auth/signup` | Register customer  |
| POST   | `/api/auth/login`  | Log in, get a JWT  |

**Signup body**

```json
{
  "Fname": "Sadman",
  "Lname": "Sakib",
  "Email": "test@example.com",
  "Password": "Test@12345",
  "Phone": "01700000000"
}
```

**Login body**

```json
{
  "Email": "test@example.com",
  "Password": "Test@12345"
}
```

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `'nodemon' is not recognized` | Run `npm install` in `backend/` (or `npm install -D nodemon`) |
| `Cannot use import statement outside a module` | Make sure `backend/package.json` has `"type": "module"` |
| `ER_ACCESS_DENIED_ERROR` | Wrong `DB_USER` / `DB_PASSWORD` in `.env` |
| `Unknown database` | Create `futsal_booking_db` (step 2) or fix `DB_NAME` |
| `Unknown column 'Password_hash'` | The `customer` table is missing that column (step 2) |
| `data and hash arguments required` | The user's row has no `Password_hash`. Delete the row and sign up again through the app |
| `secretOrPrivateKey must have a value` | `JWT_SECRET` is missing in `.env`. Restart the backend after editing |
| `bcrypt` fails to install on Windows | `npm uninstall bcrypt && npm install bcryptjs`, then change the import in `index.js` to `import bcrypt from 'bcryptjs';` |
| Network Error / CORS in browser | Backend isn't running on port 5000 |
| Port 5000 already in use | Change `PORT` in `.env` and update the URLs in `Signup.jsx` and `Login.jsx` |

---

## Git workflow

```
git pull                      # get the latest changes before you start
git checkout -b your-feature  # work on a separate branch
git add .
git commit -m "Describe your change"
git push -u origin your-feature
```

Then open a Pull Request on GitHub.
