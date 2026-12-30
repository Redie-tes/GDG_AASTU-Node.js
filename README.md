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
## Week 02 – TaskFlow CLI Task Manager

### Overview

The TaskFlow CLI is a command-line task management tool built using Node.js. It allows users to create, view, complete, and delete tasks. Tasks are stored locally in a JSON file.

### Requirements

- Node.js
- npm

### Running the CLI

Use the following commands from the project root directory.

**Add a task**
```bash
npm run cli -- add "Write report"
```

**List all tasks**
```bash
npm run cli -- list
```

**Filter tasks by status**
```bash
npm run cli -- list todo
npm run cli -- list in-progress
npm run cli -- list done
```

**Mark a task as completed**

```bash
npm run cli -- done "TASK_ID"
```

**Delete a task**

```bash
npm run cli -- delete "TASK_ID"
```

### Task Structure

Each task contains:

- `id`: Unique identifier.
- `title`: Task description.
- `status`: `todo`, `in-progress`, or `done`.
- `priority`: `low`, `medium`, or `high`.
- `createdAt`: Task creation timestamp.

### Data Storage

Tasks are stored in `data/tasks.json`. The file is generated locally and excluded from Git using `.gitignore`.

### Error Handling

The CLI validates task titles and task IDs. Invalid input produces a human-readable error message and exits with status code 1.

### Asynchronous File Operations

The project uses Node.js `fs/promises` to read and write task data asynchronously. This prevents file operations from blocking the main event loop. Data is written to a temporary file before being renamed to the target file to reduce the risk of partially written JSON files.