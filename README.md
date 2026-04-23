# FileAxis
Organize. Control. Access - All in One Axis.

FileAxis is a document management platform inspired by Google Drive and SharePoint workflows, focused on controlled collaboration for teams.

## Overview

This system is designed as a modular mini Drive-like product with:

- Identity and role-based authentication
- Searchable and taggable document metadata
- Permission-aware collaboration
- Revision history per document
- Activity visibility for accountability

## Current Status

Phase 1 is implemented:

- JWT authentication (register, login, current user)
- Role support (`admin`, `user`)
- Protected frontend routes
- Role-gated frontend route for admin-only access

## Tech Stack

- Backend: Node.js, Express, MongoDB, Mongoose, JWT
- Frontend: React + Vite, React Router, Axios
- Dev tooling: ESLint, Nodemon

## Architecture

### Backend

```text
backend/
	src/
		core/
			identity/
			documents/
			access/
			revisions/
			activity/
			search/
		api/
			routes/
		infra/
			database/
		shared/
			middleware/
```

### Frontend

```text
frontend/
	src/
		features/
			auth/
			dashboard/
		shared/
			components/
			services/
```

## Setup Instructions

### Prerequisites

- Node.js 20+ recommended
- npm 10+
- MongoDB 6+

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
```

Update `.env` values:

```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/fileaxis
JWT_SECRET=replace_with_secure_secret
JWT_EXPIRES_IN=1d
```

Run backend:

```bash
npm install
npm run dev
```

API base URL: `http://localhost:4000/api`

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Optional environment override (`frontend/.env`):

```env
VITE_API_BASE_URL=http://localhost:4000/api
```

Run frontend:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173`

## Phase Roadmap

1. Authentication + route protection (completed)
2. Document upload + tagging
3. Search + filtering
4. Permissions system (owner/viewers/editors)
5. Version control
6. Activity log timeline
7. Inline preview panel
8. Drag-and-drop upload with progress
9. UI polish + responsiveness

## Core API Endpoints (Phase 1)

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (auth required)
- `GET /api/protected` (auth required)
- `GET /api/admin-only` (admin role required)

## Validation Commands

Backend syntax check:

```bash
cd backend
Get-ChildItem -Path src -Filter *.js -Recurse | ForEach-Object { node --check $_.FullName }
```

Frontend validation:

```bash
cd frontend
npm run build
npm run lint
```
