# Architecture

## Goal

Provide a reusable authentication platform for multiple applications with clean separation of concerns.

---

## High-Level Design

Client → API → Auth Layer → Database

---

## Modules

### Auth Module
Handles:
- login
- registration
- OAuth providers
- token generation

### User Module
Handles:
- user profile
- user data
- account management

### App Module
Handles:
- application registration
- multi-tenant logic

### Token Module
Handles:
- JWT generation
- token validation
- expiration handling

---

## Data Flow

1. User logs in
2. Auth module validates credentials
3. Token module generates JWT
4. Client stores token
5. Requests include token → validated on each request

---

## Key Decisions

### JWT
Stateless authentication for scalability

### PostgreSQL
Reliable relational database

### Modular structure
Allows future migration to microservices

---

## Scalability Notes

- Can evolve to microservices
- Can add Redis for sessions
- Can add API Gateway later

---

## Tradeoffs

- Simplicity over full enterprise features
- No RBAC in MVP
- No refresh tokens (initially)