# Student Club Website Backend

## Features

- User authentication (JWT)
- Club event management
- External News API integration

## Install

npm install  
npm run dev

## API Routes

### Auth

POST /api/auth/register  
POST /api/auth/login

### User

GET /api/users/profile  
PUT /api/users/profile

### Events

POST /api/events  
GET /api/events  
GET /api/events/:id  
PUT /api/events/:id  
DELETE /api/events/:id  
GET /api/events/news/external
