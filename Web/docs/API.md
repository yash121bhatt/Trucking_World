# API Integration

Frontend uses a centralized typed Axios client (`src/services/api.ts`) with base URL from `VITE_API_BASE_URL`.

Services:
- auth: src/services/auth.ts
- members: src/services/members.ts
- events: src/services/events.ts
- shopping: src/services/shopping.ts
- careers: src/services/careers.ts
- dashboard: src/services/dashboard.ts

Endpoint paths are proposed to match REST conventions and MUST be aligned with the separate backend API contract. No backend code lives in this repo.
