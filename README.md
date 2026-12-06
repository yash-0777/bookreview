# Book Review Platform (MERN)

Discover books, read reviews, and share your own ratings.

**Stack:** MongoDB · Express.js · React.js · Node.js, with JWT authentication.

## Features
- Browse books with search, genre filter, sorting (newest / top rated / title) and pagination
- Average rating and review count on every book
- Secure registration and login (bcrypt-hashed passwords, JWT, rate-limited auth routes)
- Create, edit and delete your own book reviews (one review per user per book, rating 1–5)
- Add new books when logged in
- Responsive UI (works on phones), protected routes, friendly error messages

## Project structure
```
backend/    Express API (config, models, middleware, controllers, routes, seed + smoke test)
frontend/   React app (create-react-app): components, auth context, API client
```

## Run it locally

You need **Node.js 18+** and **MongoDB** running locally (or a MongoDB Atlas connection string).

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env        # then edit JWT_SECRET (and MONGO_URI if needed)
npm run seed                # adds 12 books + a demo account (demo@bookreview.com / demo1234)
npm run dev                 # API on http://localhost:5000
```

### 2. Frontend (new terminal)
```bash
cd frontend
npm install
npm start                   # app on http://localhost:3000
```
If your API is not on port 5000, copy `frontend/.env.example` to `frontend/.env` and change `REACT_APP_API_URL`.

### 3. (Optional) check the API end to end
With the backend running and seeded:
```bash
cd backend
node smoke-test.mjs
```

## API overview
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | – | Create account `{name, email, password}` |
| POST | `/api/auth/login` | – | Login `{email, password}` |
| GET | `/api/auth/me` | ✔ | Current user |
| GET | `/api/books` | – | List books: `?search=&genre=&sort=newest\|rating\|title&page=&limit=` |
| GET | `/api/books/genres` | – | Distinct genres |
| GET | `/api/books/:id` | – | Book with reviews and average rating |
| POST | `/api/books` | ✔ | Add a book |
| POST | `/api/reviews` | ✔ | Create review `{bookId, rating, comment}` |
| PUT | `/api/reviews/:id` | ✔ owner | Edit your review |
| DELETE | `/api/reviews/:id` | ✔ owner | Delete your review |
| GET | `/api/reviews/mine` | ✔ | Your reviews |

Authenticated requests send `Authorization: Bearer <token>`.

## Deploy on Vercel (two projects from this one repo)

Use the same MongoDB Atlas database for both. In Atlas -> Network Access, allow `0.0.0.0/0` (Vercel has no fixed IPs).

**1. Backend** - Vercel -> Add New -> Project -> import this repo
- Root Directory: `backend` (Framework Preset: Other)
- Environment Variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (temporary value `http://localhost:3000`)
- Deploy, then copy the project domain, e.g. `https://bookreview-api.vercel.app`

**2. Frontend** - Add New -> Project -> import the same repo
- Root Directory: `frontend` (Framework Preset: Create React App)
- Environment Variable: `REACT_APP_API_URL` = `https://<your-backend-domain>/api`
- Deploy, then copy the frontend domain

**3. Connect them** - in the backend project set `CLIENT_URL` to the frontend domain (no trailing slash; comma-separate if you have several) and redeploy the backend.

`REACT_APP_*` values are baked in at build time, so redeploy the frontend after changing it.

## Notes
- Never commit `.env`. Use a long random `JWT_SECRET` in any deployed environment.
- To deploy, set `CLIENT_URL` on the backend to your frontend URL and `REACT_APP_API_URL` on the frontend to your API URL.
