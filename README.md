# Lost & Found Management System (Demo)

## What you get
- Backend: Node.js + Express (MySQL). Simple routes for users, lost, found, claims.
- Frontend: Static HTML + JS pages to report/search/claim.
- SQL schema to create the database and tables: backend/models/schema.sql

## Quick start (Linux / Mac / Windows with WSL)
1. Install MySQL and create a database user. Run the SQL file:
   - `mysql -u root -p < backend/models/schema.sql`
2. Edit environment variables (optional): create a `.env` file in `backend/`:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASS=your_mysql_password
   DB_NAME=lost_found_db
   ```
3. Start backend:
   ```bash
   cd backend
   npm install
   npm start
   ```
4. Open frontend files in a browser (use Live Server or open `frontend/index.html`).
5. API base: `http://localhost:5000/api/`

## Notes & Next steps
- This is a minimal demo. For production add: JWT auth, image uploads (Multer), input validation, HTTPS.
- Admin workflows (approve claims) can be added by calling `/api/claims/decide`.
