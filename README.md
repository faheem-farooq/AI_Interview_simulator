<div align="center">

# AI Interview Simulator

**Practice technical interviews against an AI interviewer that generates role-specific questions and scores your answers — no account required.**

[![Python](https://img.shields.io/badge/Python-3.10-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-async-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Gemini](https://img.shields.io/badge/Gemini_2.5_Flash-Google_AI-8E75B2?logo=googlegemini&logoColor=white)](https://ai.google.dev/)

[![Watch the demo](docs/screenshots/06-results.png)](docs/demo.webm)

**[▶ Watch the full demo walkthrough](docs/demo.webm)**

</div>

---

## What it does

AI Interview Simulator generates a realistic, role-specific mock technical interview, lets you answer each question, and then scores every answer with an LLM-written critique — the same way a human interviewer would leave feedback.

The whole flow works instantly in **guest mode**: no signup, no login, nothing written to a database. Click "Continue as Guest" and you're answering AI-generated questions in seconds. An account system also exists for users who want a persistent workspace.

## Key features

- **AI-generated interview questions** — tailored to role, years of experience, and difficulty via Google's Gemini 2.5 Flash with structured JSON output, not a static question bank.
- **AI-scored answers with written feedback** — every answer is graded 0–10 on technical accuracy, depth, and clarity, with a short critique explaining the score, plus an overall average.
- **Zero-friction guest mode** — the entire interview flow (question generation, answering, scoring) runs without an account and never touches the database, so nothing is stored unless you choose to sign up.
- **JWT-based authentication** — username/password auth with bcrypt password hashing and signed access tokens.
- **Fully async backend** — FastAPI + SQLAlchemy 2.0's async ORM + `asyncpg` end to end, no blocking I/O on the request path.
- **Type-safe, modern frontend** — React 19 + TypeScript + React Router 7, built on Vite, styled with Tailwind CSS v4 in a clean, Stripe/Linear-inspired design system.

## Demo

The 90-second walkthrough above covers the full product surface:

1. Creating a real account and landing on the authenticated dashboard
2. Guest mode — jumping straight into a mock interview with no signup
3. AI-generated questions for a chosen role, experience level, and difficulty
4. Answering all 10 questions
5. AI-scored results with per-question feedback and an overall score

| Sign in | Guest mode setup |
|---|---|
| ![Login](docs/screenshots/01-login.png) | ![Create interview](docs/screenshots/04-create-interview.png) |

| Answering questions | AI-scored results |
|---|---|
| ![Interview](docs/screenshots/05-interview-question.png) | ![Results](docs/screenshots/06-results.png) |

## Architecture

```
┌──────────────────┐      REST/JSON       ┌───────────────────┐      async SQL      ┌──────────────┐
│  React + Vite SPA │  ──────────────────▶ │  FastAPI backend   │  ──────────────────▶ │  PostgreSQL   │
│  (TypeScript)      │ ◀────────────────── │  (async endpoints)  │ ◀────────────────── │  (SQLAlchemy) │
└──────────────────┘                       └─────────┬──────────┘                     └──────────────┘
                                                       │
                                                       ▼
                                            ┌─────────────────────┐
                                            │ Google Gemini 2.5    │
                                            │ Flash (question gen  │
                                            │ + answer scoring)    │
                                            └─────────────────────┘
```

Guest-mode endpoints (`/guest/interview`, `/guest/evaluate`) intentionally take no database dependency — they call Gemini and return the result directly, so it's structurally impossible for a guest session to persist data.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite, React Router 7, Tailwind CSS v4, Axios |
| Backend | FastAPI, SQLAlchemy 2.0 (async), asyncpg, Pydantic |
| Database | PostgreSQL |
| AI | Google Gemini 2.5 Flash (`google-genai`), structured JSON output |
| Auth | bcrypt password hashing, hand-rolled HMAC-SHA256 signed JWTs |

## Getting started

### Prerequisites

- Python 3.10+
- Node.js 18+
- A running PostgreSQL instance
- A [Gemini API key](https://ai.google.dev/)

### 1. Clone and configure

```bash
git clone https://github.com/faheem-farooq/AI_Interview_simulator.git
cd AI_Interview_simulator
```

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your-gemini-api-key
DATABASE_URL=postgresql+asyncpg://<user>:<password>@localhost:5432/<database>
```

### 2. Backend

```bash
cd backend
pip install -r requirements.txt
cd app
uvicorn main:app --reload --port 8000
```

The API is now live at `http://127.0.0.1:8000` (interactive docs at `/docs`). Tables are created automatically on startup.

### 3. Frontend

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://127.0.0.1:8000
```

```bash
npm run dev
```

Open `http://localhost:5173` — click **Continue as Guest** to try a mock interview immediately.

## API reference

| Method | Endpoint | Description | Persisted? |
|---|---|---|---|
| `POST` | `/register` | Create an account | Yes |
| `POST` | `/login` | Authenticate, receive a JWT | — |
| `POST` | `/guest/interview` | Generate 10 AI interview questions for a role/experience/difficulty | No |
| `POST` | `/guest/evaluate` | Score a set of question/answer pairs with AI feedback | No |
| `POST` | `/interview` | Create a persisted interview for a signed-in user | Yes |
| `GET` | `/interview/{id}` | Fetch a persisted interview | — |

## Project structure

```
AI_Interview_simulator/
├── backend/
│   ├── requirements.txt
│   └── app/
│       ├── main.py        # FastAPI app, routes, ORM models
│       ├── AI.py           # Gemini question generation + answer scoring
│       ├── security.py     # bcrypt hashing, JWT signing
│       └── database.py     # Async SQLAlchemy engine/session
├── frontend/
│   └── src/
│       ├── pages/           # Route-level views (login, dashboard, interview flow...)
│       ├── components/      # Shared UI primitives, route guards
│       ├── context/          # Auth context
│       ├── services/         # Axios API clients
│       └── layouts/          # Shared page layouts
└── docs/                     # Demo video + screenshots
```

## Roadmap

- Persist authenticated users' interview history and scores (guest mode is intentionally ephemeral by design; the authenticated path is the next slice)
- Analytics dashboard tracking score trends across sessions
- Voice-based interview mode

---

<div align="center">

Built by [Faheem Farooq](https://github.com/faheem-farooq)

</div>
</content>
