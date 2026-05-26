# RateStore — Store Rating Platform

A full-stack web application that allows users to submit ratings for stores. Built with **React.js**, **Express.js**, and **MySQL**.

---

## 📋 Features by Role

### System Administrator
- Dashboard with total users, stores, and ratings counts
- Add new users (normal, admin, store owner roles)
- Add new stores (optionally assign to a store owner)
- View & filter all users by name, email, address, role
- View & filter all stores with average ratings
- View individual user details (store owners show their store ratings)
- Sortable tables (ascending/descending) on all key fields

### Normal User
- Register and log in
- Browse all stores with search by name/address
- See each store's overall average rating
- Submit or update a personal rating (1–5 stars) for any store
- Change password from Settings

### Store Owner
- Log in (account created by admin)
- Dashboard showing their store's average rating
- View list of all users who rated their store
- Change password from Settings

---

## 🛠️ Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Frontend  | React.js (v18), React Router v6 |
| Backend   | Node.js, Express.js     |
| Database  | MySQL                   |
| Auth      | JWT (jsonwebtoken) + bcryptjs |
| Validation| express-validator       |

---

## 📁 Project Structure

```
store-rating-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js           # MySQL connection pool
│   │   │   └── schema.sql      # Database schema + seed
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── adminController.js
│   │   │   ├── storeController.js
│   │   │   └── ownerController.js
│   │   ├── middleware/
│   │   │   ├── auth.js         # JWT authentication + role authorization
│   │   │   └── validate.js     # express-validator rules
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── adminRoutes.js
│   │   │   ├── storeRoutes.js
│   │   │   └── ownerRoutes.js
│   │   └── index.js            # Express app entry point
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Sidebar.js
    │   │   └── StarRating.js
    │   ├── context/
    │   │   └── AuthContext.js  # Global auth state (Context API)
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── admin/
    │   │   │   ├── AdminDashboard.js
    │   │   │   ├── AdminUsers.js
    │   │   │   ├── AdminUserDetail.js
    │   │   │   ├── AdminStores.js
    │   │   │   ├── AdminAddUser.js
    │   │   │   └── AdminAddStore.js
    │   │   ├── user/
    │   │   │   ├── UserStores.js
    │   │   │   └── Settings.js
    │   │   └── owner/
    │   │       ├── OwnerDashboard.js
    │   │       └── OwnerSettings.js
    │   ├── utils/
    │   │   └── api.js          # Axios instance with interceptors
    │   ├── App.js              # Routes + protected route logic
    │   ├── index.js
    │   └── index.css           # Global design system + styles
    └── package.json
```

---

## 🚀 Setup & Installation

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v16 or higher) — https://nodejs.org
- **npm** (comes with Node.js)
- **MySQL** (v8 or higher) — https://dev.mysql.com/downloads/

---

### Step 1: Set up the Database

1. Open MySQL Workbench or your MySQL terminal and log in:
   ```bash
   mysql -u root -p
   ```

2. Run the schema file to create the database, tables, and seed the admin user:
   ```sql
   source /path/to/store-rating-app/backend/src/config/schema.sql;
   ```
   
   Or copy-paste the contents of `backend/src/config/schema.sql` directly into MySQL Workbench and execute.

   This will:
   - Create the `store_rating_db` database
   - Create `users`, `stores`, and `ratings` tables
   - Insert a default admin user

---

### Step 2: Configure Backend Environment

1. Navigate to the backend folder:
   ```bash
   cd store-rating-app/backend
   ```

2. Copy the example env file:
   ```bash
   cp .env.example .env
   ```

3. Open `.env` and fill in your MySQL credentials:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_actual_mysql_password
   DB_NAME=store_rating_db
   JWT_SECRET=replace_this_with_a_long_random_string
   JWT_EXPIRES_IN=7d
   ```

---

### Step 3: Install Backend Dependencies & Start Server

```bash
cd store-rating-app/backend
npm install
npm run dev        # Development (with auto-reload via nodemon)
# or
npm start          # Production
```

The backend will run at: **http://localhost:5000**

---

### Step 4: Install Frontend Dependencies & Start React App

Open a **new terminal** window:

```bash
cd store-rating-app/frontend
npm install
npm start
```

The frontend will run at: **http://localhost:3000**

> The React app proxies API calls to `http://localhost:5000` via the `"proxy"` field in `frontend/package.json`.

---

## 🔐 Default Login Credentials

After running the schema, use these credentials to log in as admin:

| Field    | Value                      |
|----------|----------------------------|
| Email    | admin@storerating.com      |
| Password | Admin@123                  |

> ⚠️ Change this password after your first login!

---

## 📐 Form Validation Rules

| Field    | Rule                                                              |
|----------|-------------------------------------------------------------------|
| Name     | Min 20 characters, Max 60 characters                              |
| Email    | Standard email format                                             |
| Password | 8–16 characters, at least one uppercase letter, one special char  |
| Address  | Max 400 characters                                                |

---

## 🗄️ Database Schema

### `users`
| Column     | Type         | Notes                          |
|------------|--------------|--------------------------------|
| id         | INT PK AUTO  |                                |
| name       | VARCHAR(60)  | 20–60 chars                    |
| email      | VARCHAR(255) | Unique                         |
| password   | VARCHAR(255) | bcrypt hashed                  |
| address    | VARCHAR(400) |                                |
| role       | ENUM         | admin / user / store_owner     |
| created_at | TIMESTAMP    |                                |

### `stores`
| Column     | Type         | Notes                          |
|------------|--------------|--------------------------------|
| id         | INT PK AUTO  |                                |
| name       | VARCHAR(60)  |                                |
| email      | VARCHAR(255) | Unique                         |
| address    | VARCHAR(400) |                                |
| owner_id   | INT FK       | References users(id)           |

### `ratings`
| Column     | Type    | Notes                              |
|------------|---------|------------------------------------|
| id         | INT PK  |                                    |
| user_id    | INT FK  | References users(id)               |
| store_id   | INT FK  | References stores(id)              |
| rating     | INT     | 1–5, UNIQUE per user+store pair    |

---

## 🌐 API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint           | Access       | Description         |
|--------|--------------------|--------------|---------------------|
| POST   | /register          | Public       | Register new user   |
| POST   | /login             | Public       | Login (all roles)   |
| PUT    | /update-password   | Authenticated| Change password     |

### Admin (`/api/admin`) — Admin only
| Method | Endpoint       | Description             |
|--------|----------------|-------------------------|
| GET    | /dashboard     | Stats summary           |
| GET    | /users         | List users (filterable) |
| GET    | /users/:id     | User details            |
| POST   | /users         | Create user             |
| GET    | /stores        | List stores             |
| POST   | /stores        | Create store            |

### Stores (`/api/stores`) — Normal User only
| Method | Endpoint | Description                |
|--------|----------|----------------------------|
| GET    | /        | List stores with user rating|
| POST   | /rate    | Submit/update rating        |

### Owner (`/api/owner`) — Store Owner only
| Method | Endpoint   | Description             |
|--------|------------|-------------------------|
| GET    | /dashboard | Store ratings dashboard |

---

## 🧑‍💻 How to Test the Application

1. **As Admin:** Log in with `admin@storerating.com / Admin@123`
   - Go to "Add User" to create a normal user and a store owner
   - Go to "Add Store" to create a store (assign it to the store owner)
   - View the dashboard stats
   - Browse the users and stores tables with filters and sorting

2. **As Normal User:** Register a new account (or use one created by admin)
   - Browse the stores list
   - Click "⭐ Rate" to submit a rating
   - Click "✏️ Modify" to update it

3. **As Store Owner:** Log in with the store owner account created by admin
   - View your store's average rating
   - See the list of users who rated your store

---

## 📦 Build for Production

```bash
# Build the React frontend
cd frontend
npm run build

# Serve the build folder with a static server, or configure Express to serve it
```

To serve the React build from Express, add this to `backend/src/index.js`:
```js
const path = require('path');
app.use(express.static(path.join(__dirname, '../../frontend/build')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../../frontend/build', 'index.html'));
});
```

---

## 🐞 Troubleshooting

| Problem | Solution |
|---------|----------|
| `ECONNREFUSED` on backend start | Check MySQL is running and `.env` credentials are correct |
| `Cannot GET /api/...` | Make sure backend is running on port 5000 |
| CORS errors | Ensure `CORS_ORIGIN` in backend matches `http://localhost:3000` |
| React proxy not working | Ensure `"proxy": "http://localhost:5000"` is in `frontend/package.json` |
| JWT errors | Check that `JWT_SECRET` in `.env` is set and not empty |

---

*Built as a full-stack intern coding challenge project.*
