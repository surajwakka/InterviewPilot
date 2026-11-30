# InterviewPilot

Resume-driven IT interview preparation platform. Runnable foundation: React + TypeScript frontend, Java 21 / Spring Boot API, PostgreSQL, Docker, and Render deployment configuration.

## Requirements
- Docker Desktop / Docker Engine + Compose
- Optional for local development without Docker: Java 21, Maven 3.9+, Node 20+

## Run everything
```bash
cp .env.example .env
docker compose up --build
```
- Frontend: http://localhost:5173
- API health: http://localhost:8080/api/health
- PostgreSQL: localhost:5432

The initial foundation includes:
- Responsive dashboard shell and navigation
- Health/status endpoint
- Resume upload endpoint (PDF/DOCX/TXT; stored locally in development)
- Roadmap endpoint with starter Java-backend roadmap
- Topic and question bank starter endpoints
- PostgreSQL persistence for users, resumes, roadmaps, topics, questions and progress
- Docker Compose for local development
- Render Docker deployment blueprint

## Project layout
```text
InterviewPilot/
├── backend/                 Spring Boot API
├── frontend/                React + TypeScript + Vite
├── infra/                   PostgreSQL initialization
├── render.yaml              Render blueprint
├── docker-compose.yml
├── Dockerfile               Multi-stage production image
└── .env.example
```

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/roadmap` | Starter roadmap |
| GET | `/api/topics` | Starter topic catalogue |
| GET | `/api/questions` | Starter interview questions |
| POST | `/api/resumes` | Upload a resume |

Resume upload uses multipart form field `file`. Files are stored under the configured `UPLOAD_DIR`; for production, replace local disk storage with private object storage because Render container filesystems are ephemeral.

## Configuration
See `.env.example`. Never commit real API keys or JWT secrets. The configurable AI provider is intentionally represented by environment configuration; AI calls are not enabled until a provider adapter is implemented in a later phase.

## Render deployment
1. Push this repository to GitHub.
2. In Render, create a Blueprint and select the repository.
3. Review `render.yaml`; provision the managed PostgreSQL database.
4. Set `JWT_SECRET` and (later) `AI_API_KEY` in the Render dashboard.
5. Add private object storage before accepting production resumes.

The Render blueprint deploys the combined React + Spring Boot container. Spring serves the compiled frontend and API from one service.

## Next implementation phases
1. Authentication, user profiles and private resume storage.
2. Resume parsing, skill extraction and role/company onboarding.
3. Personalised roadmap engine and assessments.
4. DSA problem bank with TakeUForward source links and original explanations.
5. Company interview intelligence with source/date/verification metadata.
6. Mock interviews, analytics and admin tooling.

## Important
This is a runnable foundation, not a finished production hiring platform. Authentication, authorization, malware scanning, cloud file storage, rate limiting and privacy workflows must be completed before handling real candidate resumes.
