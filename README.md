# 🚀 CodeCompiler

A modern online code compiler and execution platform inspired by LeetCode. It allows users to write, submit, and execute code asynchronously using a worker-based architecture.

## ✨ Features

* 💻 Online code editor
* ⚡ Asynchronous code execution
* 🔄 Real-time submission status polling
* 📦 Redis-backed job queue
* 👷 Worker service for code execution
* 🗄️ PostgreSQL database with Prisma ORM
* 🎯 Execution result and error handling
* 🌐 REST API
* ⚛️ React + TypeScript frontend
* 🐳 Docker support (coming soon)
* 🔐 Secure execution environment (planned)
* 🌍 Multi-language support (planned)

---

## 🏗️ Architecture

```text
                +----------------------+
                |      React Frontend  |
                +----------+-----------+
                           |
                           | POST /submission
                           |
                +----------v-----------+
                |   Backend API        |
                |  Node.js + Express   |
                +----------+-----------+
                           |
                  Store Submission
                           |
                    PostgreSQL (Prisma)
                           |
                           |
                  Push Job to Redis Queue
                           |
                +----------v-----------+
                |        Redis         |
                +----------+-----------+
                           |
                    Worker (Consumer)
                           |
                +----------v-----------+
                |   Code Execution     |
                |      (Node.js)       |
                +----------+-----------+
                           |
                 Update Submission
                           |
                    PostgreSQL
                           |
                           |
             Frontend polls for status
```

---

## 🛠️ Tech Stack

### Frontend

* React
* TypeScript
* Axios
* Tailwind CSS
* shadcn/ui

### Backend

* Node.js
* Express.js
* TypeScript

### Database

* PostgreSQL
* Prisma ORM

### Queue

* Redis

### Runtime

* Child Process (`spawn`)

---

## 📁 Project Structure

```
codecompiler/
│
├── backend/
│   ├── src/
│   ├── prisma/
│   └── package.json
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── worker/
│   ├── src/
│   └── package.json
│
└── README.md
```

---

## ⚙️ Getting Started

### Clone Repository

```bash
git clone https://github.com/gana6547/codecompiler.git
cd codecompiler
```

---

### Backend

```bash
cd backend

npm install

npx prisma generate

npx prisma migrate dev

npm run dev
```

---

### Worker

```bash
cd worker

npm install

npm run dev
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

### Start Redis

```bash
docker run --name redis -p 6379:6379 -d redis
```

---

### Start PostgreSQL

```bash
docker run \
--name postgres \
-e POSTGRES_USER=postgres \
-e POSTGRES_PASSWORD=password \
-e POSTGRES_DB=codecompiler \
-p 5432:5432 \
-d postgres
```

---

## 📡 API

### Submit Code

```http
POST /submission
```

Request

```json
{
  "language": "js",
  "code": "console.log('Hello World')"
}
```

Response

```json
{
  "submissionId": "uuid"
}
```

---

### Get Submission Status

```http
GET /submission/:submissionId
```

Response

```json
{
  "status": "Success",
  "output": "Hello World"
}
```

---

## 🚀 Current Workflow

1. User writes code.
2. Frontend sends the submission.
3. Backend stores it in PostgreSQL.
4. Backend pushes the submission ID into Redis.
5. Worker consumes the job.
6. Worker executes the code.
7. Worker updates the database.
8. Frontend polls until execution completes.
9. User receives the output.

---

## 📌 Roadmap

* [x] JavaScript execution
* [x] Submission queue using Redis
* [x] Worker architecture
* [x] Status polling
* [ ] Docker Compose
* [ ] Multi-language execution (C++, Python, Java)
* [ ] Test cases
* [ ] Custom input
* [ ] Authentication
* [ ] User submissions history
* [ ] Execution time & memory usage
* [ ] Secure sandboxing
* [ ] Kubernetes deployment
* [ ] CI/CD pipeline

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.
