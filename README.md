Create ShopSphere/README.md:
:::writing{variant="document" id="63821"}
# ShopSphere — MERN E-Commerce Marketplace

ShopSphere is a full-stack e-commerce marketplace built with MongoDB, Express.js, React, and Node.js.

## Features

### Buyer
- Register and login
- Browse products
- Search and filter products
- View product details
- Add products to cart
- Checkout using Cash on Delivery
- View personal orders
- Cancel pending orders

### Seller
- Seller registration
- Admin approval
- Create, update, and delete own products
- View customer orders
- Ship pending orders
- Cancel pending orders

### Admin
- Admin dashboard and statistics
- Approve sellers
- Block and unblock users
- View products
- Hide products
- View orders
- Mark shipped orders as delivered
- Cancel pending orders

## Technology Stack

**Frontend**
- React
- Vite
- Tailwind CSS
- React Router
- Axios
- Context API
- React Hot Toast
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Cookie Parser

**API Testing**
- Bruno

## Installation

### 1. Clone or create the project

```bash
cd ShopSphere
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

Create a `.env` file using `.env.example` and configure MongoDB and JWT secrets.

### 3. Start the backend

```bash
npm run dev
```

Backend:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### 4. Install frontend dependencies

Open another terminal:

```bash
cd ShopSphere/client
npm install
```

Create the frontend `.env` file.

### 5. Start the frontend

```bash
npm run dev
```

Frontend:

`http://localhost:5173`

## Database Setup

1. Create a MongoDB Atlas account.
2. Create a free cluster.
3. Create a database user.
4. Configure network access.
5. Copy your MongoDB connection string.
6. Add it to `server/.env` as `MONGODB_URI`.

## Seed Demo Data

Run:

```bash
cd server
npm run seed
```

Development demo accounts:

| Role | Email | Password |
|---|---|---|
| Admin | admin@shopsphere.com | Admin12345 |
| Seller | seller@shopsphere.com | Seller12345 |
| Buyer | buyer@shopsphere.com | Buyer12345 |
| Pending Seller | pending@shopsphere.com | Seller12345 |

Change demo credentials before production deployment.

## API Testing with Bruno

Open the `bruno` folder as a Bruno collection.

Select the `Local` environment.

Test the health check first, then authentication, products, buyer, seller, and admin requests.

## Important Security Notes

- Passwords are hashed using bcrypt.
- Access and refresh tokens are stored in HTTP-only cookies.
- Refresh tokens are hashed before being saved in MongoDB.
- Admin accounts are created using the seed script.
- Backend middleware checks roles and seller approval.
- The server calculates product prices during checkout.
- Never commit `.env` files.

## Deployment

- MongoDB: MongoDB Atlas
- Backend: Render
- Frontend: Vercel

Configure production environment variables and a Vercel rewrite so `/api` requests reach the backend. Configure cookie and CORS settings for the deployed domains.

## Project Structure

- `client/` — React frontend
- `server/` — Express backend
- `bruno/` — Bruno API testing collection

## License

Educational capstone project.
:::