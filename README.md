# URL Shortener

A backend-focused URL Shortener application built using Node.js, Express.js, MongoDB, Mongoose, and EJS. The application allows users to generate short URLs and redirect visitors to the original destination URLs efficiently.

## Features

* Generate unique short URLs
* Redirect users to original URLs using short links
* Store URL mappings in MongoDB
* Server-Side Rendering using EJS
* MVC (Model-View-Controller) Architecture
* Clean and scalable project structure
* Input validation and error handling

## Tech Stack

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Templating Engine

* EJS

### Utilities

* NanoID

## Project Structure

```text
URLShortner/
│
├── controllers/
│   └── url.js
│
├── models/
│   └── url.js
│
├── routes/
│   └── url.js
│
├── views/
│   └── home.ejs
│
├── connect.js
├── index.js
├── package.json
├── .gitignore
└── README.md
```

## How It Works

1. User submits a long URL.
2. Server generates a unique short ID.
3. URL mapping is stored in MongoDB.
4. A short URL is returned to the user.
5. When the short URL is accessed, the server looks up the original URL and redirects the user.

## Installation

### Clone the Repository

```bash
git clone https://github.com/nithyasreebana/URLShortner.git
cd URLShortner
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=8000
MONGO_URL=your_mongodb_connection_string
```

### Run the Application

```bash
npm start
```

or

```bash
node index.js
```

## API Flow

### Create Short URL

```http
POST /url
```

Request:

```json
{
  "url": "https://example.com"
}
```

Response:

```json
{
  "shortId": "abc123"
}
```

### Redirect

```http
GET /:shortId
```

Redirects the user to the original URL.

## Concepts Demonstrated

* RESTful Routing
* Express Middleware
* MongoDB Integration
* Mongoose Models and Schemas
* MVC Architecture
* Server-Side Rendering (SSR)
* URL Redirection
* Database CRUD Operations
* Backend Project Organization

## Learning Outcomes

Through this project, I gained practical experience with:

* Building backend applications using Express.js
* Designing MongoDB schemas with Mongoose
* Implementing MVC architecture
* Handling HTTP requests and responses
* Managing server-side rendering with EJS
* Creating scalable and maintainable Node.js applications

## Future Improvements

* User Authentication (JWT)
* Click Analytics
* Custom Short URLs
* User Dashboard
* URL Expiration
* QR Code Generation
* Rate Limiting
* Docker Support

## Author

Nithya Sree

GitHub: https://github.com/nithyasreebana
