# 🦒 Giraffe Apps - Typing Speed Test API

Welcome to the backend API for **Giraffe Apps**, a premium, high-performance, real-time typing speed test platform. This backend is built using **NestJS**, **TypeORM (PostgreSQL)**, **Redis (Sorted Sets)**, and **WebSockets (Socket.io)** to deliver zero-lag, instant global ranking updates.

---

## 🚀 Key Features

* **⚡ Real-Time Leaderboard Update**: Automatically syncs and broadcasts top 10 player rankings to all connected React clients using WebSockets.
* **🏆 Redis-Powered Sorted Sets**: Utilizes Redis high-speed sorted sets (`zadd`/`zrange`) under the key `global_leaderboard` for instant score categorization.
* **💾 Relational Persistence**: Persists detailed score metrics (WPM, Accuracy, Timestamps) linked to players using PostgreSQL and TypeORM.
* **🛡️ Data Validation**: Validates user inputs with class-validator (e.g. strict checks on accuracy parameters).

---

## 🛠️ Architecture Overview

The system is split into three primary modular domains:

1. **`ScoresModule`**: Receives, validates, and stores new typing scores.
2. **`LeaderboardModule`**: Organizes WebSocket gateways using Socket.io to push real-time scoreboard broadcasts.
3. **`RedisModule`**: Provides a global Redis connection provider supporting leaderboard sorted sets.

---

## ⚙️ Tech Stack & Prerequisites

Ensure you have the following installed on your machine:
* **Node.js** (v18 or higher)
* **PostgreSQL** Database
* **Redis** Server

---

## 📦 Project Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Create a `.env` file in the root of the `api` folder:
   ```env
   PORT=3000
   DATABASE_URL=postgresql://<username>:<password>@localhost:5432/<database_name>
   ```

3. **Start Redis Server**:
   Ensure Redis is running locally on the default port (`6379`).

---

## 🏃 Run the Application

```bash
# Development (with auto-reload/watch mode)
npm run start:dev

# Production build
npm run build

# Start production server
npm run start:prod
```

---

## 🔌 API & Socket Endpoints

### HTTP Endpoints

#### **Post Score Submission**
* **URL**: `POST /scores`
* **Content-Type**: `application/json`
* **Payload**:
  ```json
  {
    "username": "nukman",
    "wpm": 120,
    "accuracy": 98.5
  }
  ```
* **Response (201 Created)**:
  ```json
  {
    "message": "skor berhasil disimpan",
    "data": {
      "id": 1,
      "wpm": 120,
      "accuracy": 98.5,
      "user": {
        "id": 1,
        "username": "nukman",
        "created_at": "2026-05-24T18:00:00.000Z"
      },
      "created_at": "2026-05-24T18:00:00.000Z"
    }
  }
  ```

---

### WebSocket Connection

* **Connection Namespace / URL**: `ws://localhost:3000` (or the API root port)
* **CORS policy**: Configured to accept any origin (`*`) for quick local environment integrations.
* **On Connection**:
  * Broadcasts the initial Top 10 rankings sorted descending by WPM.
* **Emitted Event**: `leaderboardUpdate`
  * **Payload Structure**:
    ```json
    [
      { "username": "nukman", "wpm": 120 },
      { "username": "alice", "wpm": 115 },
      { "username": "bob", "wpm": 98 }
    ]
    ```

---

## 🧪 Running Tests

```bash
# Run unit tests
npm run test

# Run end-to-end (e2e) integration tests
npm run test:e2e
```
