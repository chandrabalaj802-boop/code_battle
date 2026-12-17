# Code Battle

Code Battle is a real-time 1v1 Python coding game. Create a room, invite a friend, and race to solve a shared challenge.

## Features

- 1v1 rooms with shareable room codes
- Choose a topic and difficulty level
- Question bank with sample and full test cases
- In-browser Python execution powered by Pyodide
- AI Coach hints with optional voice and English/Tamil text
- Winner certificate
- Realtime leaderboard

## Tech stack

- React 19 and Vite
- Supabase Auth (anonymous sessions), PostgreSQL, RPC, and Realtime
- Monaco Editor
- Pyodide
- Browser Speech Synthesis API

## Run locally

1. Install Node.js and npm.
2. Install dependencies:

   ```sh
   npm install
   ```

3. Copy `.env.example` to `.env` and set the Supabase project URL and anon key.
4. In the Supabase dashboard, enable anonymous sign-ins and run `supabase-schema.sql` in the SQL Editor.
5. Start the development server:

   ```sh
   npm run dev
   ```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Environment variables

| Variable | Description |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon/public key; never use a `service_role` key in this frontend |

Both variables are required for room creation, joining, results, and the leaderboard.

## Live link

_Add the deployed Vercel URL here._
