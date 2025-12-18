# SAA_hireMe

## Overview

Brief description of what the project does, the problem it solves, and the tech stack used (e.g., MERN stack, Next.js, Stripe).

---

## Setup & Installation

### Prerequisites

* Node.js (v24.12.0)
* npm (v11.6.2)
* MongoDB atlas
* Git

### Clone the Repository

```bash
git clone https://github.com/arickahamed/SAA_hireMe.git
cd your-repo-name
```

### Install Dependencies

```bash
# backend
cd server
npm install


### Environment Variables

Create a `.env` file in the **server** directory:

```env
PORT=8080
```

### Run the Project

```bash
# backend
cd server
npm run dev
---

## User Roles & Permissions

### 1. Admin

* View all users
* Update user roles
* View all applications/orders
* Approve or reject applications/orders
* View payments and revenue statistics

### 2. User

* Register & login
* Place orders / submit applications
* Make payments
* View personal order and payment history

---

## API Endpoints

### Auth Routes

| Method | Endpoint           | Description         |
| ------ | ------------------ | ------------------- |
| POST   | /api/v1/user/register | Register a new user |
| POST   | /api/v1/user/login    | User login          |

### User (Admin Only)

| Method | Endpoint            | Description      |
| ------ | ------------------- | ---------------- |
| GET    | /api/v1/admin/          | Get all users    |
| PATCH  | /api/v1/admin/ | Update user role |
| DELETE | /api/v1/admin/      | Delete a user    |

### Applications / Orders

| Method | Endpoint                     | Description                  |
| ------ | ---------------------------- | ---------------------------- |
| GET    | /api/v1/apply/           | Get all applications (admin) |
| PATCH  | /api/v1/apply/ | Update application status    |

### Payments

| Method | Endpoint              | Description              |
| ------ | --------------------- | ------------------------ |
| GET    | /api/v1/payments         | Get all payments (admin) |
| GET    | /api/v1/payments/revenue | Revenue statistics       |

---

## Payment Flow

1. User places an order or submits an application
2. Backend creates a Stripe Payment Intent
3. Client completes payment using Stripe Checkout
4. Stripe sends webhook confirmation to backend
5. Payment data is stored in the database
6. Order/Application status is updated to **Paid / Approved**
7. Admin can view payments and revenue analytics

---

## Tech Stack

* Frontend: Next.js, React, Tailwind CSS
* Backend: Node.js, Express.js
* Database: MongoDB
* Authentication: JWT
* Payments: Stripe

---

## Folder Structure (Simplified)

```
client/
server/
 ├── users/
     |----user.controller.js
     |----user.route.js
     |----user.model.js
 ├── middleware/
    |---authMiddleware
    |---roleCheckMiddleware
 └── utils/
```

---

## Future Improvements

* Role-based route protection on frontend
* Refund handling
* Email notifications
* Admin dashboard charts


