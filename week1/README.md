# TaskFlow API – Week 1

## Overview

Week 1 focuses on establishing the foundation of the TaskFlow API project using Node.js and understanding the fundamentals of HTTP communication.

## Objectives

- Initialize a Node.js project using ES Modules.
- Understand how HTTP servers handle requests and responses.
- Build a basic HTTP server using Node.js's built-in `http` module.
- Implement basic API endpoints.
- Understand HTTP status codes and JSON responses.
- Practice making HTTP requests to a public API.
- Test API endpoints using Postman.

## Implemented Features

### 1. HTTP Server
Created a raw Node.js HTTP server running on port 3000.

### 2. API Endpoints

| Method | Endpoint | Status |
|---|---|---|
| GET | `/` | 200 OK |
| GET | `/health` | 200 OK |
| GET | `/students` | 404 Not Found |

### 3. API Testing
Tested the endpoints using Postman and saved screenshots in the `screenshots` directory.

### 4. Network Investigation
Documented HTTP, HTTPS, localhost, ports, JSON, requests, responses, and HTTP status codes.

### 5. Public API Practice
Created a JavaScript script that fetches todo data from JSONPlaceholder.

## Technologies Used

- Node.js
- JavaScript ES Modules
- Git and GitHub
- Postman
- JSONPlaceholder API

## Running the Project

From the project root:

```bash
npm install
npm run dev
```

The server runs at:

`http://localhost:3000`

## Week 1 Outcome

Established a working Node.js HTTP server, tested its endpoints, practiced consuming an external API, and documented fundamental networking concepts.