# E-Commerce MERN Stack Application

A full-featured e-commerce application built with MongoDB, Express.js, React.js, and Node.js (MERN Stack).

## Features

### User Features

- User registration and authentication with JWT
- Browse products with search and filter functionality
- View detailed product information with images
- Add products to shopping cart
- Manage cart items (update quantity, remove items)
- Checkout process with shipping address
- Order history and order details
- User profile management
- Product reviews and ratings

### Admin Features

- Admin dashboard
- Product management (Create, Read, Update, Delete)
- Order management and status updates
- User management
- Category management

## Tech Stack

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Bcrypt.js** - Password hashing
- **Multer** - File upload handling
- **Cloudinary** - Image storage
- **Nodemailer** - Email service
- **Express Validator** - Input validation

### Frontend

- **React.js** - UI library
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Icons** - Icon library
- **React Toastify** - Notifications

## Project Structure

```
ecommerce-mern/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── cloudinary.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   ├── categoryController.js
│   │   └── reviewController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   ├── Category.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── categoryRoutes.js
│   │   └── reviewRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── adminMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── uploadMiddleware.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   ├── sendEmail.js
│   │   └── validators.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── robots.txt
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── product/
│   │   │   ├── cart/
│   │   │   └── order/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   └── ...
│   │   ├── redux/
│   │   │   ├── slices/
│   │   │   ├── api/
│   │   │   └── store.js
│   │   ├── utils/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.js
│   ├── .env
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the backend directory with the following variables:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_email_password
```

4. Start the backend server:

```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

The backend server will run on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:

```bash
npm start
```

The frontend will run on http://localhost:3000

## API Endpoints

### Authentication

- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user (Protected)

### Users

- GET `/api/users/profile` - Get user profile (Protected)
- PUT `/api/users/profile` - Update user profile (Protected)
- POST `/api/users/address` - Add address (Protected)
- PUT `/api/users/address/:addressId` - Update address (Protected)
- DELETE `/api/users/address/:addressId` - Delete address (Protected)
- GET `/api/users` - Get all users (Admin)
- DELETE `/api/users/:id` - Delete user (Admin)
- PUT `/api/users/:id` - Update user (Admin)

### Products

- GET `/api/products` - Get all products
- GET `/api/products/:id` - Get single product
- GET `/api/products/top` - Get top rated products
- GET `/api/products/featured` - Get featured products
- POST `/api/products` - Create product (Admin)
- PUT `/api/products/:id` - Update product (Admin)
- DELETE `/api/products/:id` - Delete product (Admin)

### Orders

- POST `/api/orders` - Create new order (Protected)
- GET `/api/orders/:id` - Get order by ID (Protected)
- GET `/api/orders/myorders` - Get user orders (Protected)
- GET `/api/orders` - Get all orders (Admin)
- PUT `/api/orders/:id/status` - Update order status (Admin)
- PUT `/api/orders/:id/cancel` - Cancel order (Protected)

### Categories

- GET `/api/categories` - Get all categories
- GET `/api/categories/:id` - Get single category
- POST `/api/categories` - Create category (Admin)
- PUT `/api/categories/:id` - Update category (Admin)
- DELETE `/api/categories/:id` - Delete category (Admin)

### Reviews

- GET `/api/reviews/product/:productId` - Get product reviews
- POST `/api/reviews` - Create review (Protected)
- PUT `/api/reviews/:id` - Update review (Protected)
- DELETE `/api/reviews/:id` - Delete review (Protected)

## Database Schema

### User

- username (String, required, unique)
- email (String, required, unique)
- password (String, required, hashed)
- role (String, enum: ['user', 'admin'])
- phone (String)
- addresses (Array of objects)
- avatar (String)

### Product

- name (String, required)
- description (String, required)
- price (Number, required)
- images (Array of objects with url and public_id)
- category (ObjectId, ref: 'Category')
- stock (Number, required)
- ratings (Number, 0-5)
- numReviews (Number)
- featured (Boolean)

### Order

- user (ObjectId, ref: 'User')
- orderItems (Array of objects)
- shippingAddress (Object)
- totalAmount (Number, required)
- orderStatus (String, enum)
- deliveredAt (Date)

### Category

- name (String, required, unique)
- description (String)
- slug (String, unique)
- image (String)

### Review

- user (ObjectId, ref: 'User')
- product (ObjectId, ref: 'Product')
- rating (Number, 1-5, required)
- comment (String, required)

## Features to Add (Optional)

- [ ] Password reset functionality
- [ ] Email verification
- [ ] Product wishlist
- [ ] Advanced search filters
- [ ] Product variants (size, color)
- [ ] Coupon codes and discounts
- [ ] Order tracking
- [ ] Analytics dashboard
- [ ] Product recommendations
- [ ] Multi-language support

## Deployment

### Backend Deployment (Heroku/Railway/Render)

1. Create account on your preferred platform
2. Create new project
3. Connect GitHub repository
4. Set environment variables
5. Deploy

### Frontend Deployment (Vercel/Netlify)

1. Create account on your preferred platform
2. Connect GitHub repository
3. Set build command: `npm run build`
4. Set environment variables
5. Deploy

### Database (MongoDB Atlas)

1. Create MongoDB Atlas account
2. Create cluster
3. Get connection string
4. Update MONGO_URI in backend .env

## Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

Your Name - your.email@example.com

Project Link: https://github.com/yourusername/ecommerce-mern

## Acknowledgments

- [React Documentation](https://reactjs.org/)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [Mongoose Documentation](https://mongoosejs.com/)
