# E-commerce Product API

A simple backend API for managing products and user authentication, built with **Node.js**, **Express**, and **MongoDB**.

---

## 🔹 Features

- **User Authentication**
  - Register new users
  - Login with JWT token
- **Product Management (CRUD)**
  - Create single or multiple products
  - Read all products or by ID
  - Update products by ID
  - Delete products by ID
- JWT-based route protection for secure endpoints

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB & Mongoose
- JWT for authentication
- Bcrypt.js for password hashing
- Postman for testing API endpoints

---

## ⚡ Project Structure

Ecommers-Basics/
├─ controllers/ # Route handlers (auth & product)
├─ database/ # Database connection (db.js)
├─ models/ # Mongoose schemas (User.js, Product.js)
├─ routes/ # Express routes (auth-routes.js, product-routes.js)
├─ .env # Environment variables (ignored by Git)
├─ .gitignore
├─ package.json
├─ package-lock.json
└─ server.js # Entry point



---

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/soumalyajana/ecommerce-product-api.git


🔗 API Endpoints

| Method | Endpoint                   | Description            |
| ------ | -------------------------- | ---------------------- |
| GET    | `/api/products/get`        | Get all products       |
| GET    | `/api/products/get/:id`    | Get a product by ID    |
| POST   | `/api/products/add`        | Add a new product      |
| PUT    | `/api/products/update/:id` | Update a product by ID |
| DELETE | `/api/products/delete/:id` | Delete a product by ID |
