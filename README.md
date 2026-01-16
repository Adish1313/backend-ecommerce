# E-Commerce Application - Backend Service

A basic Flipkart-like e-commerce application built with NestJS, MySQL, and TypeScript.

## Features

### Authentication & Authorization

- ✅ JWT-based authentication
- ✅ Role-based access control (ADMIN, USER)
- ✅ User registration and login
- ✅ Password change functionality
- ✅ Secure password hashing with bcrypt

### Product Management (Admin Only)

- ✅ Create, read, update, delete products
- ✅ Product images management
- ✅ Product filtering and search
- ✅ Pagination support

### Inventory Management (Admin Only)

- ✅ View all inventory
- ✅ Update stock quantities
- ✅ Low stock threshold tracking
- ✅ Stock validation before orders

### Shopping Cart (User Only)

- ✅ Add items to cart
- ✅ Update cart item quantities
- ✅ Remove items from cart
- ✅ Clear cart
- ✅ Stock availability validation
- ✅ Duplicate item handling

### Order Management

- ✅ Place orders from cart
- ✅ View order history (User)
- ✅ View all orders (Admin)
- ✅ Update order status (Admin)
- ✅ Cancel orders with inventory restoration
- ✅ Transaction-based order processing
- ✅ Price snapshots at time of order

## Tech Stack

- **Framework**: NestJS
- **Database**: MySQL with Sequelize ORM
- **Authentication**: JWT (Passport)
- **Validation**: class-validator
- **Language**: TypeScript

## Prerequisites

- Node.js (v16 or higher)
- MySQL (v8 or higher)
- npm or yarn

## Installation

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   The `.env` file is already configured. Update if needed:

   ```env
   # Database
   MYSQL_HOST=localhost
   MYSQL_PORT=3306
   MYSQL_USER=root
   MYSQL_PASSWORD=admin123
   MYSQL_DATABASE=ecommerce_db

   # JWT
   JWT_SECRET=YU3Pw4oQefq3466fe5ab1a5254f
   TOKEN_EXPIRATION=7day

   # Auto-sync database (development only)
   DB_AUTO_SYNC=true
   ```

3. **Create MySQL database**

   ```bash
   mysql -u root -p
   ```

   ```sql
   CREATE DATABASE ecommerce_db;
   exit;
   ```

4. **Run the application**

   ```bash
   npm run start:dev
   ```

   The application will:

   - Connect to MySQL
   - Auto-create all tables (if DB_AUTO_SYNC=true)
   - Start on port 3008

## Database Schema

### Tables Created Automatically

1. **ecommerce_users** - User accounts with roles
2. **products** - Product catalog
3. **product_images** - Product images
4. **inventory** - Stock management
5. **carts** - User shopping carts
6. **cart_items** - Cart line items
7. **orders** - Order records
8. **order_items** - Order line items

## API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint           | Access    | Description       |
| ------ | ------------------ | --------- | ----------------- |
| POST   | `/register`        | Public    | Register new user |
| POST   | `/login`           | Public    | Login user        |
| POST   | `/change-password` | Protected | Change password   |
| POST   | `/logout`          | Protected | Logout            |

### Products (`/api/products`)

| Method | Endpoint           | Access | Description         |
| ------ | ------------------ | ------ | ------------------- |
| POST   | `/`                | Admin  | Create product      |
| GET    | `/`                | Public | List all products   |
| GET    | `/:id`             | Public | Get product details |
| PATCH  | `/:id`             | Admin  | Update product      |
| DELETE | `/:id`             | Admin  | Delete product      |
| POST   | `/:id/images`      | Admin  | Add product image   |
| DELETE | `/images/:imageId` | Admin  | Remove image        |

### Inventory (`/api/inventory`)

| Method | Endpoint      | Access | Description           |
| ------ | ------------- | ------ | --------------------- |
| GET    | `/`           | Admin  | List all inventory    |
| GET    | `/:productId` | Admin  | Get product inventory |
| PATCH  | `/:productId` | Admin  | Update stock          |

### Cart (`/api/cart`)

| Method | Endpoint     | Access | Description      |
| ------ | ------------ | ------ | ---------------- |
| GET    | `/`          | User   | Get cart         |
| POST   | `/items`     | User   | Add item to cart |
| PATCH  | `/items/:id` | User   | Update cart item |
| DELETE | `/items/:id` | User   | Remove cart item |
| DELETE | `/`          | User   | Clear cart       |

### Orders (`/api/orders`)

| Method | Endpoint      | Access     | Description         |
| ------ | ------------- | ---------- | ------------------- |
| POST   | `/`           | User       | Place order         |
| GET    | `/`           | User/Admin | Get orders          |
| GET    | `/:id`        | User/Admin | Get order details   |
| PATCH  | `/:id/status` | Admin      | Update order status |
| POST   | `/:id/cancel` | User/Admin | Cancel order        |

## Creating Admin User

After the application starts, create an admin user:

### Option 1: Using API

```bash
curl -X POST http://localhost:3008/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@ecommerce.com",
    "password": "admin123456",
    "phone": "1234567890",
    "address": "Admin Address"
  }'
```

Then manually update the role in database:

```sql
UPDATE ecommerce_users SET role = 'ADMIN' WHERE email = 'admin@ecommerce.com';
```

### Option 2: Direct SQL Insert

```sql
INSERT INTO ecommerce_users (id, name, email, password, role, phone, is_active, created_at, updated_at)
VALUES (
  UUID(),
  'Admin User',
  'admin@ecommerce.com',
  '$2b$10$K7L1OJ45/4Y2nIvhRVpCe.FSmhDlwpeG9.bnWY6H/LqxZBcQisZe.',  -- password: admin123456
  'ADMIN',
  '1234567890',
  1,
  NOW(),
  NOW()
);
```

## Testing the Application

### 1. Register a User

```bash
curl -X POST http://localhost:3008/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "9876543210"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:3008/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

Save the returned `token` for subsequent requests.

### 3. Create Product (Admin)

```bash
curl -X POST http://localhost:3008/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "name": "iPhone 15 Pro",
    "description": "Latest iPhone model",
    "price": 999.99,
    "category": "Electronics",
    "brand": "Apple",
    "initialStock": 50
  }'
```

### 4. Browse Products

```bash
curl http://localhost:3008/api/products
```

### 5. Add to Cart (User)

```bash
curl -X POST http://localhost:3008/api/cart/items \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_USER_TOKEN" \
  -d '{
    "productId": "PRODUCT_UUID",
    "quantity": 2
  }'
```

### 6. Place Order (User)

```bash
curl -X POST http://localhost:3008/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_USER_TOKEN" \
  -d '{
    "shippingAddress": "123 Main St, City, Country",
    "phone": "9876543210"
  }'
```

## Project Structure

```
src/
├── api/
│   ├── ecommerce-auth/      # Authentication module
│   ├── products/            # Product management
│   ├── inventory/           # Inventory management
│   ├── cart/                # Shopping cart
│   └── orders/              # Order processing
├── common/
│   ├── entities/            # Database entities
│   ├── database/            # Database configuration
│   ├── jwt/                 # JWT guards & decorators
│   └── util/                # Utility functions
├── constants/               # Constants & enums
└── app.module.ts           # Main application module
```

## Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT token-based authentication
- ✅ Role-based authorization
- ✅ Input validation on all endpoints
- ✅ SQL injection prevention (Sequelize ORM)
- ✅ Rate limiting (10 requests per second)

## Error Handling

All errors return consistent JSON responses:

```json
{
  "statusCode": 400,
  "message": "Error message here",
  "error": "Bad Request"
}
```

## Development

```bash
# Development mode with hot reload
npm run start:dev

# Production build
npm run build

# Production mode
npm run start:prod

# Run tests
npm run test
```

## Important Notes

1. **DB_AUTO_SYNC**: Set to `true` only in development. In production, use migrations.
2. **JWT_SECRET**: Change this to a strong secret in production.
3. **Stock Management**: All order operations use database transactions to ensure data consistency.
4. **Price Snapshots**: Product prices are captured at the time of adding to cart and placing orders.

## Troubleshooting

### Database Connection Issues

- Ensure MySQL is running
- Verify database credentials in `.env`
- Check if database `ecommerce_db` exists

### Port Already in Use

- Change `PORT` in `.env` file
- Or kill the process using port 3008

### Module Not Found Errors

- Run `npm install` to ensure all dependencies are installed
- Delete `node_modules` and `package-lock.json`, then run `npm install` again

## License

This project is for educational purposes.
