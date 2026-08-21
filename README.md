# 🔗 URL Shortener

A backend URL Shortener built with **Node.js, Express.js, Sequelize, and PostgreSQL**.

This project is part of my backend learning journey, focused on understanding backend architecture, data flow, validation, database interactions, and production-ready concepts through a real project.

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Greycode009/URL-Shortner.git
cd URL-Shortner
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=3000
DATABASE_URL=your_postgresql_connection_string
```

Replace `your_postgresql_connection_string` with your PostgreSQL/Supabase database URL.

### 4. Start the development server

```bash
npm run dev
```

The server should start on:

```text
http://localhost:3000
```

### 5. Test the API

You can use **Postman** to test the available endpoints:

```text
POST /api/shorten
GET  /api/:shortCode
GET  /api/:shortCode/stats
```

---

## 🚀 Features

- Create short URLs
- Generate unique short codes
- Custom short codes
- URL validation
- Short-code collision handling
- Redirect short URLs to original URLs
- Click tracking
- URL statistics
- URL expiration
- Expired URL handling
- Rate limiting
- PostgreSQL database integration
- Sequelize ORM

## 🛠️ Tech Stack

- **Node.js**
- **Express.js**
- **Sequelize**
- **PostgreSQL**
- **Supabase**
- **express-rate-limit**
- **Postman**

## 📁 Project Structure

```text
URL-Shortner/
├── src/
│   ├── config/
│   ├── db/
│   ├── middleware/
│   │   └── rateLimiter.js
│   └── features/
│       └── url/
│           ├── url.controllers.js
│           ├── url.model.js
│           ├── url.routes.js
│           └── url.service.js
├── server.js
├── package.json
└── README.md
```

## 🔄 URL Shortening Flow

```text
Client
  ↓
POST /api/shorten
  ↓
Controller
  ↓
Validation
  ↓
Service
  ↓
Generate / Validate Short Code
  ↓
Sequelize
  ↓
PostgreSQL
  ↓
Short URL Response
```

## 🔀 Redirect Flow

```text
GET /api/:shortCode
        ↓
Find Short URL
        ↓
Check Expiration
        ↓
Increment Click Count
        ↓
Save Changes
        ↓
Redirect to Original URL
```

## 📊 Statistics

Each short URL keeps track of its click count.

```http
GET /api/:shortCode/stats
```

Example response:

```json
{
  "shortCode": "3mr8dZ",
  "clicks": 5
}
```

## ⏳ URL Expiration

URLs can optionally have an expiration date.

```json
{
  "url": "https://google.com",
  "expiresAt": "2026-09-01T00:00:00.000Z"
}
```

Expired URLs return:

```text
410 Gone
```

URLs without an expiration date remain active.

## 🎯 Custom Short Codes

Users can optionally provide their own short code:

```json
{
  "url": "https://google.com",
  "customCode": "google"
}
```

The resulting short URL becomes:

```text
/api/google
```

Custom codes are validated and must be unique.

## 🛡️ Rate Limiting

The URL creation endpoint is protected with rate limiting to prevent excessive requests.

```text
POST /api/shorten
```

Current limit:

```text
10 requests / minute
```

Requests exceeding the limit receive:

```text
429 Too Many Requests
```

## 📌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/shorten` | Create a short URL |
| GET | `/api/:shortCode` | Redirect to original URL |
| GET | `/api/:shortCode/stats` | Get URL statistics |

## 🧪 Testing

The API is tested using **Postman**, including:

- Valid URL creation
- Invalid URLs
- Custom short codes
- Duplicate short codes
- URL expiration
- Expired URLs
- Invalid short codes
- Redirect behavior
- Click tracking
- Statistics
- Rate limiting

## 🧠 What I'm Learning

This project is helping me understand:

- REST API architecture
- Controller → Service separation
- Sequelize ORM
- PostgreSQL
- Database constraints
- Unique identifiers
- Redirect behavior
- Time-based business rules
- Rate limiting
- Analytics
- Backend validation
- Error handling
- Testing and debugging

## 📈 Learning Progress

This project is being built as part of my backend learning journey.

The focus isn't just making the API work — it's understanding **why each feature exists, how the data flows through the system, and how to debug it when something breaks.**

### Current Progress

```text
Design                  ✅
Short URL Creation      ✅
Redirects               ✅
Click Tracking          ✅
Statistics              ✅
Expiration              ✅
Rate Limiting           ✅
Custom Short Codes      ✅
Testing                 ✅
```

## 🔗 GitHub Repository

[View the project on GitHub](https://github.com/Greycode009/URL-Shortner.git)

---

Built while learning backend development 🚀

**Node.js • Express.js • Sequelize • PostgreSQL**
