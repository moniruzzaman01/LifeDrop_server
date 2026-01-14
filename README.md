# 🩸 LifeDrop – Blood Donation Management System (Server)

![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-darkgreen)
![JWT](https://img.shields.io/badge/Auth-JWT-blue)
![Status](https://img.shields.io/badge/API-Secure-success)

Backend API for **LifeDrop – Blood Donation Management System**, built using **Node.js**, **Express**, and **MongoDB**.  
This server handles authentication, authorization, donation requests, users, roles, and funding data.

---

## 🌐 API Base URL

🔗 https://example-backend-url.com

---

## 🎯 Responsibilities

- User authentication & role management
- Donation request CRUD operations
- Donation status updates
- Funding & Stripe payment handling
- Secure APIs with JWT
- Role-based access control

---

## 🔐 Authentication & Authorization

- JWT-based authentication
- Protected routes for:
  - Admin
  - Volunteer
  - Donor
- Middleware-based role validation

---

## 🧑‍🤝‍🧑 Roles

| Role      | Permissions                  |
| --------- | ---------------------------- |
| Donor     | Manage own donation requests |
| Volunteer | Update donation status       |
| Admin     | Full system access           |

---

## 📦 API Features

### 👤 User Management

- Register user (default role: donor)
- Block / unblock users
- Change roles (donor → volunteer → admin)

### 🩸 Donation Requests

- Create donation request
- Update / delete request
- Status update lifecycle
- Filtering & pagination

### 💰 Funding

- Store Stripe payment records
- Fetch funding history
- Calculate total funding

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Stripe
- dotenv
- cors
