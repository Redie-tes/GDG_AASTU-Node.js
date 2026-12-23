# TaskFlow API

A lightweight REST API foundation built using raw Node.js HTTP module. This project is part of the TaskFlow weekly backend development journey.

## Project Overview

TaskFlow API is a task management backend project. Week 1 focuses on initializing the Node.js environment, understanding HTTP communication, and building a minimal server without using external frameworks.

## Technologies Used

- Node.js
- JavaScript (ES Modules)
- Built-in Node.js HTTP module
- Fetch API
- JSONPlaceholder public API
- Git and GitHub
- Postman

## Requirements

- Node.js 18 or later
- npm
- Git
- Postman (for API testing)

## Project Structure

```text
taskflow-api/
├── src/
│   └── server.js
├── week1/
│   └── labs/
│       ├── fetch-todos.js
│       └── week1-network.md
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation

Clone the repository:

```bash
git https://github.com/Redie-tes/GDG_AASTU-Node.js
```

Navigate into the project:

```bash
cd taskflow-api
```

Install dependencies:

```bash
npm install
```

## Available Scripts

Start the server normally:

```bash
npm start
```

Start the server in development mode with automatic restart:

```bash
npm run dev
```

## Running the Server

Run:

```bash
npm run dev
```

The server listens on port 3000.

Base URL: `http://localhost:3000`

Health URL: `http://localhost:3000/health`

## API Endpoints

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/` | Welcome message | 200 |
| GET | `/health` | Server health check | 200 |
| Any unsupported request | Any other path or method | Route not found | 404 |

### Welcome Response

```json
{
  "message": "Welcome to TaskFlow API!",
  "status": "running"
}
```

### Health Response

```json
{
  "status": "ok"
}
```

### 404 Response

```json
{
  "message": "Route not found"
}
```

## Running the Fetch Lab

The project includes a script that fetches sample todo data from JSONPlaceholder.

Run:

```bash
node week1/labs/fetch-todos.js
```
## Testing

The API endpoints can be tested using Postman or a web browser.

- `GET /` should return 200.
- `GET /health` should return 200.
- An unsupported route should return 404.

## Scope

This is the Week 1 foundation of TaskFlow API. It intentionally uses raw Node.js without Express, MongoDB, authentication, or CRUD functionality.

## Author

TaskFlow API – Week 1 Backend Development Project.

## API Testing with Postman

The TaskFlow API was tested using Postman to verify its HTTP endpoints and responses.

### Test Cases

| Method | Endpoint | Expected Status | Description |
|---|---|---|---|
| GET | `/` | 200 OK | Returns the welcome message |
| GET | `/health` | 200 OK | Checks server health |
| GET | `/students` | 404 Not Found | Tests an unsupported route |

### Running the API

Start the development server:

```bash
npm run dev
```

Open Postman and send GET requests to:

- `http://localhost:3000/`
- `http://localhost:3000/health`
- `http://localhost:3000/students`

The first two requests should return successful JSON responses, while the third should return a JSON 404 response.