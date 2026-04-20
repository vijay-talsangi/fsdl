# Backend (Bun + Express + MongoDB)

## 1) Setup

- Install Bun if not installed: https://bun.sh
- Make sure local MongoDB is running on `mongodb://127.0.0.1:27017`

## 2) Configure environment

Copy `.env.example` to `.env` and update values if needed.

## 3) Install and run

```bash
cd backend
bun install
bun run dev
```

The API runs on `http://localhost:4000`.

## Endpoints

- `GET /api/health`
- `GET /api/students`
- `POST /api/students`

### POST body

```json
{
  "name": "Paresh",
  "email": "paresh.23@gmail.com",
  "course": "FSD"
}
```