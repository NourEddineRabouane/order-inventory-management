# Gestion — Order & Inventory Management System

A full-stack web application for managing clients, product catalogs, stock, and orders, with an admin dashboard and a client-facing portal. Built as an end-of-internship (PFE/stage) project.

## Overview

The app has two sides:
- **Admin space** — manage users, clients, categories, articles/products, packs & packaging, stock movements, orders and their status history, and view analytics on a dashboard. Export data (CSV/PDF).
- **Client space** — browse the catalogue, place and track orders, manage a profile, and receive real-time notifications.

Authentication uses JWT, with email verification on signup. Real-time notifications are delivered over WebSocket (STOMP). Product images are hosted on Cloudinary.

## Tech Stack

**Backend**
- Java 21, Spring Boot 4
- Spring Security + JWT (jjwt)
- Spring Data JPA / Hibernate, SQL Server
- Spring Mail (email verification)
- Spring WebSocket (STOMP) for real-time notifications
- Cloudinary (image hosting)
- OpenCSV, OpenPDF (data export)
- Maven

**Frontend**
- React 19 + Vite
- React Router
- Zustand (state management)
- TanStack Query (server state/data fetching)
- Axios
- MUI + Tailwind CSS
- Chart.js (dashboard analytics)
- Zod (validation)
- @stomp/stompjs + SockJS (real-time notifications)

## Project Structure

```
projet_stage/
├── gestion/            # Spring Boot backend
│   └── src/main/java/com/commande/gestion/
│       ├── auth/         # authentication (JWT, login, register)
│       ├── admin/        # admin-only endpoints
│       ├── client/        # client-facing endpoints
│       ├── controller/    # REST controllers
│       ├── service/       # business logic
│       ├── repository/    # Spring Data JPA repositories
│       ├── entity/        # JPA entities
│       ├── dto/           # request/response DTOs
│       ├── mapper/        # entity <-> DTO mapping
│       ├── config/        # security, CORS, websocket config
│       ├── exception/     # centralized error handling
│       ├── scheduler/     # scheduled jobs
│       └── specification/ # dynamic JPA queries/filtering
└── frontend/            # React + Vite frontend
    └── src/
        ├── features/       # feature modules: auth, admin, client
        ├── routes/         # route definitions per role
        ├── stores/         # Zustand stores
        ├── hooks/          # shared hooks
        └── lib/            # api client, websocket, utilities
```

## Features

- 🔐 JWT authentication with role-based access (admin / client) and email verification
- 📦 Product catalogue: categories, articles, packs & packaging
- 🧾 Order management with status history tracking
- 📊 Admin dashboard with charts and analytics
- 🔔 Real-time notifications via WebSocket
- 🖼️ Image upload/hosting via Cloudinary
- 📤 CSV and PDF export
- 📱 Responsive UI (MUI + Tailwind)

## Getting Started

### Prerequisites
- Java 21+ and Maven
- Node.js 18+ and npm
- SQL Server instance
- A Gmail account (or other SMTP) with an app password, for email verification
- A Cloudinary account (free tier works) for image hosting

### 1. Backend setup

```bash
cd gestion
cp .env.example .env   # then fill in your own values
```

Edit `.env` with your database credentials, JWT secret, mail credentials, and Cloudinary keys (see `.env.example` for the full list of required variables).

```bash
./mvnw spring-boot:run
```

The API starts on `http://localhost:8080` by default.

### 2. Frontend setup

```bash
cd frontend
cp .env.example .env   # then fill in your own value
npm install
npm run dev
```

The app starts on `http://localhost:5173` by default.

## Environment Variables

Both `gestion/` and `frontend/` include a `.env.example` file listing every variable the app expects. Copy each to `.env` in the same folder and fill in your own values — **never commit a real `.env` file**.

## screenshots

| Admin Dashboard | Admin clients cards |
|---|---|
| ![Admin Dashboard](docs/screenshots/admin-dashboard.png) | ![Admin Clients Cards](docs/screenshots/admin-clients-cards.png) |
| Admin commands table | Client home page |
|---|---|
| ![Admin commands table](docs/screenshots/admin-cmds-table.png) | ![Client home page](docs/screenshots/client-home-page.png) |
| Client catalogue | Client commands |
|---|---|
| ![Cllient catalogue](docs/screenshots/client-catalogue.png) | ![Client commands](doncs/screenshots/client-cmds.png)  |

## Author

RABOUANE Nour-eddine — [LinkedIn](#www.linkedin.com/in/nour-eddine-rabouane-a2b09a313) · rabouanenoureddine1@gmail.com
