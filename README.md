# Lab 4 — Auth + SQL JOIN Reports

This project extends the Lab 3 authentication API by adding JOIN-based reports in MySQL/MariaDB.  
Reports are protected with JWT authentication.

---

## 📘 JOIN Types Explained

- **INNER JOIN** → Returns only rows with matches in both tables.  
- **LEFT JOIN** → Returns all rows from the left table (users), plus matches from the right (profiles) if available.  
- **RIGHT JOIN** → Returns all rows from the right table (roles), even if no user is assigned.  
- **FULL OUTER JOIN (emulated)** → Combines LEFT and RIGHT joins with `UNION`, so you keep all records from both sides.  
- **CROSS JOIN** → Returns every combination of rows from both tables (cartesian product).  
- **SELF JOIN** → Joins a table to itself, e.g., referrals (user referring another user).  
- **LEFT JOIN + Subquery** → Useful for "latest per user" queries, e.g., latest login record.

---

## 📡 API Endpoints

All endpoints are under `/api/reports` and require a valid JWT.  

| Endpoint                          | Purpose |
|----------------------------------|---------|
| **GET /api/reports/users-with-roles** | Users who have at least one role (INNER JOIN). |
| **GET /api/reports/users-with-profiles** | All users with profile info if available (LEFT JOIN). |
| **GET /api/reports/roles-right-join** | All roles listed even if no user is assigned (RIGHT JOIN). |
| **GET /api/reports/profiles-full-outer** | Users and profiles combined, even if missing one side (FULL OUTER emulation). |
| **GET /api/reports/user-role-combos** | Every user × every role (CROSS JOIN). |
| **GET /api/reports/referrals** | Who referred whom (SELF JOIN). |
| **GET /api/reports/latest-login** | Latest login attempt per user (LEFT JOIN + subquery). |

---

## ⚙️ .env.example

```env
DB_HOST=localhost
DB_USER=root
DB_PASS=yourpassword
DB_NAME=lab_crud
PORT=3000
JWT_SECRET=your_jwt_secret
