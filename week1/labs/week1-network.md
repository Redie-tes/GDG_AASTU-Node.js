
# Week 1 - Network Investigation

## 1. What is HTTP?

HTTP stands for Hypertext Transfer Protocol.
It is a communication protocol that allows
clients and servers to exchange information.

## 2. What is localhost?

Localhost refers to the computer currently
being used. It allows applications running
on the same computer to communicate.

## 3. What is a port?

A port is a logical communication endpoint
used to direct network traffic to a specific
application or service.

Our TaskFlow server listens on port 3000.

## 4. What happens when a browser sends a request?

1. The browser sends an HTTP request.
2. Node.js receives the request.
3. The server checks the request method and URL.
4. The server processes the request.
5. The server sends an HTTP response.
6. The browser displays the response.

## 5. HTTP status codes used in TaskFlow

- 200 OK: Request was successful.
- 404 Not Found: Requested route does not exist.

## 6. HTTP vs HTTPS

HTTP transfers data without transport encryption.
HTTPS uses TLS to encrypt communication.

## 7. What is JSON?

JSON stands for JavaScript Object Notation.
It is a lightweight data format used to
exchange structured information between
applications.

## 8. What I learned

I learned how a raw Node.js HTTP server
receives requests, checks routes, and sends
JSON responses using the built-in HTTP module.
