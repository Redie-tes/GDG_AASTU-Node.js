## HTTP Request and Response Investigation

### Request structure

An HTTP request contains:
- **Method:** Specifies the requested action, such as GET or POST.
- **URL:** Identifies the resource being requested.
- **Headers:** Provide additional information about the request.
- **Body:** Contains data sent to the server, when applicable.

### Response structure

An HTTP response contains:
- **Status code:** Indicates the result of the request.
- **Headers:** Provide information about the response.
- **Body:** Contains the returned data.

### TaskFlow API observations

During testing with Postman:

1. A GET request to `/` returned HTTP 200.
2. A GET request to `/health` returned HTTP 200.
3. A GET request to `/students` returned HTTP 404.
4. The server returned JSON responses using Node.js's built-in HTTP module.

### Conclusion

This investigation helped me understand how HTTP requests and responses work, how routes are handled by a Node.js server, and how status codes communicate the result of a request.