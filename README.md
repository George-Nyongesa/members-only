# Members Only

An exclusive clubhouse message board built with Express, PostgreSQL, Passport (LocalStrategy), EJS, and Tailwind CSS (via CDN).

- **Everyone** can read messages.
- **Members** (`is_member = true`) can see who posted each message and when.
- **Admins** (`is_admin = true`) can delete any message.

## 1. Install dependencies

```bash
npm install
```

## 2. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and set your PostgreSQL connection details (`DATABASE_URL` or the individual `PG*` fields), a `SESSION_SECRET`, and optionally change `CLUB_PASSCODE` (defaults to `CLUB100`).

## 3. Create the database schema

Create a database (e.g. `members_only`), then run:

```bash
psql -U postgres -d members_only -f db/schema.sql
```

The `session` table used by `connect-pg-simple` is created automatically on first run (`createTableIfMissing: true`).

## 4. Run the app

```bash
npm run dev    # nodemon, auto-restarts on changes
# or
npm start
```

Visit **http://localhost:3000**.

## How to test each role

1. **Guest** — open the site without logging in. Messages show "Anonymous" / "Hidden".
2. **Sign up** at `/sign-up`. Check "Sign up as Admin" if you want an instant admin account for testing; otherwise you'll sign up as a regular (non-member) user.
3. **Log in** at `/log-in`.
4. **Become a Member** — visit `/join-club` and enter the passcode from `CLUB_PASSCODE` in your `.env` (default `CLUB100`). Author names and timestamps will now be visible.
5. **Post a message** at `/new-message` (any logged-in user).
6. **Delete a message** — only visible/allowed for accounts with `is_admin = true`, via the "Delete" button on the homepage.

## Project structure

```
app.js                   Express app setup, session, passport, routers, error handling
db/
  schema.sql              DDL for users & messages tables
  pool.js                 pg Pool configuration
  queries.js              All SQL queries (model layer)
config/
  passport.js              LocalStrategy + serialize/deserialize
middleware/
  auth.js                  ensureLoggedIn / ensureAdmin / ensureLoggedOut guards
controllers/
  indexController.js       Homepage message listing
  authController.js        Sign up / log in / log out / join club
  messageController.js     New message / delete message
routes/
  indexRouter.js
  authRouter.js
  messageRouter.js
views/
  layout.ejs               Shared layout (Tailwind CDN, nav bar)
  index.ejs                Message board, role-based conditional rendering
  sign-up.ejs / log-in.ejs / join-club.ejs / new-message.ejs
  error.ejs                 404 / error page
```
