# 🚀 Leevelop Auth

A lightweight authentication and identity platform designed for modern web applications.

Leevelop Auth provides a simple and extensible solution for handling authentication, authorization, and user management across multiple applications.

---

## 🧠 Overview

Leevelop Auth is a **SaaS-ready authentication service** that supports:

* Email/password authentication
* Social login (Google, GitHub)
* JWT-based sessions
* Multi-application support
* Reusable across multiple SaaS products

This project is designed to be:

* **Developer-friendly**
* **Extensible**
* **Production-oriented (foundation level)**

---

## 🎯 Goals

* Provide a reusable authentication layer for all Leevelop products
* Demonstrate real-world backend architecture
* Serve as a portfolio project for remote engineering roles
* Enable future SaaS monetization

---

## ✨ Features (MVP)

* [x] User registration (email/password)
* [x] User login
* [x] JWT authentication
* [x] Google OAuth login
* [x] GitHub OAuth login
* [x] User profile endpoint
* [x] Application registration (multi-app support)

---

## 🛠️ Tech Stack

* **Backend:** Node.js + TypeScript
* **Framework:** Express (or Fastify)
* **Database:** PostgreSQL
* **Auth:** JWT + OAuth 2.0
* **ORM:** Prisma (recommended)
* **Testing:** Jest / Vitest
* **Containerization:** Docker

---

## 🏗️ Architecture

Leevelop Auth follows a **modular backend architecture**:

* Auth Module (login, register, OAuth)
* User Module (profile, user data)
* App Module (multi-tenant support)
* Token Module (JWT handling)

👉 See full details in: `docs/ARCHITECTURE.md`

---

## 🚀 Getting Started

### Prerequisites

* Node.js (v18+)
* PostgreSQL
* Docker (optional)

### Installation

```bash
npm install
```

### Environment Setup

Copy:

```bash
cp .env.example .env
```

Fill in required values.

---

### Run the project

```bash
npm run dev
```

---

## 🔐 Environment Variables

See `.env.example` for all required variables.

---

## 🧪 Testing

```bash
npm test
```

---

## 📍 API Overview

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| POST   | /auth/register | Register new user |
| POST   | /auth/login    | Login             |
| GET    | /auth/me       | Get current user  |
| GET    | /auth/google   | Google login      |
| GET    | /auth/github   | GitHub login      |

Full API docs: `docs/API.md`

---

## 🗺️ Roadmap

See: `docs/ROADMAP.md`

---

## 📊 Status

🟡 MVP in progress

---

## 👨‍💻 Author

Billy Lee
GitHub: https://github.com/billyleew

---

## ⚡ Vision

Leevelop Auth will evolve into a **complete identity platform** with:

* Role-based access control
* Organization/workspaces
* Audit logs
* API keys
* SaaS billing integration

---
