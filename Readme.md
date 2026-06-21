# Real-Time Chat Application - Backend

Backend service for a real-time chat application built with Node.js, Express.js, MySQL, Prisma ORM, JWT Authentication, and Socket.IO.

## Features

* User Registration & Login
* JWT-Based Authentication
* Protected API Routes
* User Search
* One-to-One Messaging
* Real-Time Message Delivery with Socket.IO
* MySQL Database Integration using Prisma ORM

## Tech Stack

* Node.js
* Express.js
* MySQL
* Prisma ORM
* JWT
* Socket.IO

## Installation

```bash
git clone <repository-url>
cd chat-app-backend
npm install
```

## Environment Variables

Create a `.env` file in the project root.

```env
DATABASE_URL="your_database_url"
JWT_SECRET="your_secret_key"
PORT=5000
```

## Run Locally

```bash
npm run dev
```

Server will start on:

```txt
http://localhost:5000
```

## API Endpoints

### Authentication

* POST `/api/auth/register`
* POST `/api/auth/login`
* GET `/api/me`

### Users

* GET `/api/users`

### Messages

* POST `/api/messages`
* GET `/api/messages/:userId`

## Project Structure

```txt
src
├── controllers
├── middleware
├── prisma
├── routes
├── server.js
└── utils
```

## Future Enhancements

* Online/Offline Status
* Typing Indicators
