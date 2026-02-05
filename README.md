# Complaint/Issue Tracker API

A REST API built with Node.js and Express.js for managing complaints without using any database (in-memory storage only).

## Project Structure

```
complaint-api/
├── server.js                      # Entry point
├── app.js                         # Express app configuration
├── routes/
│   └── complaint.routes.js        # Route definitions
├── controllers/
│   └── complaint.controller.js    # Business logic
├── middleware/
│   ├── logger.middleware.js       # App-level logging
│   └── auth.middleware.js         # Router-level authentication
└── package.json
```

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

Server will run on `http://localhost:3000`

## API Endpoints

### Public Routes

#### Get All Complaints
```
GET /complaints
```
Returns all complaints in the system.

**Response Example:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "title": "Server down",
      "description": "Main server is not responding",
      "status": "open"
    }
  ]
}
```

#### Create a Complaint
```
POST /complaints
Content-Type: application/json

{
  "title": "Server down",
  "description": "Main server is not responding"
}
```

**Response Example:**
```json
{
  "success": true,
  "message": "Complaint created successfully",
  "data": {
    "id": 1,
    "title": "Server down",
    "description": "Main server is not responding",
    "status": "open"
  }
}
```

### Protected Routes (with Auth Middleware)

#### Resolve a Complaint
```
PUT /complaints/:id/resolve
```

**Response Example:**
```json
{
  "success": true,
  "message": "Complaint resolved successfully",
  "data": {
    "id": 1,
    "title": "Server down",
    "description": "Main server is not responding",
    "status": "resolved"
  }
}
```

#### Delete a Complaint
```
DELETE /complaints/:id
```

**Response Example:**
```json
{
  "success": true,
  "message": "Complaint deleted successfully",
  "data": {
    "id": 1,
    "title": "Server down",
    "description": "Main server is not responding",
    "status": "open"
  }
}
```

## Middleware

### Logger Middleware (App-level)
Logs every HTTP request with method and URL.

**Console Output:**
```
[LOGGER] GET /complaints
[LOGGER] POST /complaints
```

### Auth Middleware (Router-level)
Protects resolve and delete routes. Logs when authentication is checked.

**Console Output:**
```
[AUTH] Auth checked
```

## Testing with cURL

### Create a complaint
```bash
curl -X POST http://localhost:3000/complaints -H "Content-Type: application/json" -d "{\"title\":\"Server down\",\"description\":\"Main server not responding\"}"
```

### Get all complaints
```bash
curl http://localhost:3000/complaints
```

### Resolve a complaint
```bash
curl -X PUT http://localhost:3000/complaints/1/resolve
```

### Delete a complaint
```bash
curl -X DELETE http://localhost:3000/complaints/1
```

## Features

✅ ES Modules (import/export)  
✅ Express Router for clean route management  
✅ Separation of concerns (routes, controllers, middleware)  
✅ In-memory storage (no database)  
✅ App-level and router-level middleware  
✅ Proper error handling  
✅ RESTful API design  

## Assignment Requirements Met

- ✅ No database - using in-memory arrays
- ✅ express.Router() for all routes
- ✅ Business logic in controllers, not routes
- ✅ ES Modules (import/export)
- ✅ Exact folder structure followed
- ✅ Logger middleware (app-level)
- ✅ Auth middleware (router-level) for protected routes
- ✅ Server runs on port 3000
- ✅ Runs with `npm start`
