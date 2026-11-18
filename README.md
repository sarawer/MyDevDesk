# MyDevDesk 🖥️

> **Your personal computer, everywhere — tailored for developers and students.**

`MyDevDesk` is a browser-native personal computing and productivity environment designed to eliminate context-switching for computer science students and software engineers. It integrates an operating-system-like desktop workspace with essential academic and engineering tools: window manager, markdown notes, deadline tracking, cloud document storage, in-browser code scratchpad, and context-aware AI analysis.

---

## 🏗️ Architecture Overview

```text
MyDevDesk/
├── backend-core/          # Core Enterprise Service (Java 21, Spring Boot 3, Spring Security, JPA)
├── frontend/              # Browser Desktop OS (React 18+, TypeScript, Vite, Tailwind CSS, Zustand)
├── ai-service/            # AI Intelligence Service (Python 3.12, FastAPI, Google Gemini API)
└── docs/                  # Architecture specs & system design diagrams
```

### Polyglot Microservices Topology

```text
                           ┌───────────────────────────────┐
                           │   Browser / Client Workspace  │
                           │   (React + TS + Tailwind)     │
                           └───────────────┬───────────────┘
                                           │
                                  HTTPS / REST API
                                           │
                                           ▼
                           ┌───────────────────────────────┐
                           │   backend-core (Spring Boot)  │
                           │   - Auth & Security (JWT)     │
                           │   - Multi-tenant Isolation    │
                           │   - Notes, Events, Metadata   │
                           └───────┬───────────────┬───────┘
                                   │               │
                     Internal HTTP │               │ PostgreSQL / JPA
                                   ▼               ▼
                   ┌───────────────────────┐   ┌───────────────────────┐
                   │  ai-service (FastAPI) │   │ PostgreSQL (Supabase) │
                   │  - AST & Code Analysis│   │ Cloud Relational DB   │
                   │  - Gemini LLM Engine  │   └───────────────────────┘
                   └───────────────────────┘
```

---

## 🛠️ Technology Stack

| Component | Technology | Rationale |
| :--- | :--- | :--- |
| **Frontend** | React, TypeScript, Vite | High performance, type safety, modular window manager |
| **Styling** | Tailwind CSS | Sleek, modern desktop OS UI with dark mode support |
| **State Management** | Zustand | Lightweight, zero-boilerplate window & session state |
| **Core Backend** | Java 21, Spring Boot 3 | Enterprise-grade security, robust data isolation |
| **Security** | Spring Security + JWT | Stateless multi-tenant authentication |
| **Database** | PostgreSQL (Supabase) | Relational integrity, ACID compliance, JSONB support |
| **Cloud Storage** | Supabase Storage | Secure cloud vault for slides, PDFs, and assets |
| **AI Microservice** | Python, FastAPI, Gemini API | Lightweight async microservice for code complexity & AI summaries |

---

## 🚀 Getting Started

### Prerequisites
- Java 21 (Amazon Corretto / Temurin)
- Node.js 20+ & npm
- Python 3.11+
- PostgreSQL (or Supabase account)

### Project Layout
1. **Core Backend**: `cd backend-core && ./mvnw spring-boot:run`
2. **Frontend UI**: `cd frontend && npm install && npm run dev`
3. **AI Service**: `cd ai-service && uvicorn main:app --reload`
