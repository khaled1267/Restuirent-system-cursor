# Staff Authentication Setup

Better Auth runs inside the Next.js client at `/api/auth/*` and stores users in MongoDB (`user`, `session`, `account`, `verification` collections).

## Environment variables

Copy `client/.env.local.example` to `client/.env.local` and set:

- `MONGODB_URI` — same database as the Express API
- `BETTER_AUTH_SECRET` — at least 32 random characters
- `BETTER_AUTH_URL` — `http://localhost:3000` in development
- `NEXT_PUBLIC_API_URL` — `http://localhost:4000`

## Create the first admin user

1. Start MongoDB, the Express server, and the Next.js client.
2. Open `http://localhost:3000/login` and **Sign up** with your admin email and password.
3. New users default to role `waiter`. Promote the first account to admin:

```powershell
cd client
node scripts/set-admin-role.mjs your-email@example.com admin
```

Supported roles: `admin`, `manager`, `waiter`, `kitchen`.

4. Sign out and sign in again so the session picks up the updated role.

## Verify auth

- Visit `/dashboard` while logged out — you should redirect to `/login`.
- Sign in — `/dashboard` should load with your name and role.
- Public `/` should remain accessible without login.

## Notes

- Staff `role` is stored on the Better Auth `user` document and exposed on the session as `session.user.role`.
- Dashboard access requires a valid staff role (`admin`, `manager`, `waiter`, or `kitchen`).
