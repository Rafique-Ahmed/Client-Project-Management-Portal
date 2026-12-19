# Project Context — Client & Project Management Portal

## Overview
A full-stack portal for managing clients, projects, tasks, and team collaboration. The backend is a Laravel 13 API; the frontend is a Next.js application using Framer Motion for animations and React Toastify for user notifications.

## Goals
- Provide a clean, responsive UI for clients and project managers to track project progress.
- Deliver smooth, purposeful animations (page transitions, modals, list enter/exit) via Framer Motion.
- Show consistent, accessible toast notifications via React Toastify.
- Maintain a clear separation between backend API and frontend UI.

## Scope (Initial)
- Client management (CRUD)
- Project creation and assignment
- Task tracking within projects
- User authentication and authorization
- Dashboard with project overview
- Toast notifications for create/update/delete actions
- Animated page and modal transitions

## Stakeholders
- Product owner
- Frontend developer(s)
- Backend developer(s)
- QA / testing

## Tech Decisions (Summary)
- **Next.js App Router** — server components + client components where interactivity is needed.
- **Framer Motion** — declarative animations, layout animations, exit animations with `AnimatePresence`.
- **React Toastify** — toast notifications with auto-dismiss, custom styling, and promise-based toasts.
- **Laravel 13** — RESTful API resources, Sanctum authentication, Eloquent ORM.

## Out of Scope (v1)
- Real-time chat / WebSockets
- File attachments beyond basic uploads
- Mobile native apps (iOS/Android)