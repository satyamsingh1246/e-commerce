# 🛍️ E-Commerce Store

A modern and responsive e-commerce frontend built with **React.js** and **Redux**, with **JSON Server** used as a lightweight backend/API.

The project demonstrates practical use of **React components, React Hooks, Redux state management, API integration, product details, and cart functionality**.

## 🚀 Features

* 🏠 Modern Home page
* 🛒 Add products to cart
* 🛍️ Cart management
* 📦 Product listing
* 🔍 Product details page
* 💰 Dynamic product pricing
* ⭐ Product ratings
* 🔢 Quantity selector
* 📱 Responsive UI
* 🎨 Modern UI built with Tailwind CSS
* 🔄 Redux-based state management
* 🌐 JSON Server REST API
* ✨ Animated featured products slider
* 🔗 React Router navigation

## 🛠️ Tech Stack

### Frontend

* React.js
* React Hooks

  * `useState`
  * `useEffect`
* Redux
* React Redux
* React Router DOM
* Tailwind CSS
* JavaScript (ES6+)

### Backend

* JSON Server
* REST API
* `db.json`

## 📁 Project Structure

```text
ecomm-fullstack/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── ProductDetails.jsx
│   │   │   └── Cart.jsx
│   │   │
│   │   ├── store/
│   │   │   ├── actions/
│   │   │   │   └── productActions.js
│   │   │   ├── reducers/
│   │   │   │   └── cartSlice.js
│   │   │   └── store.js
│   │   │
│   │   └── App.jsx
│   │
│   └── package.json
│
└── backend/
    ├── db.json
    └── package.json
```

## 🔄 Application Flow

```text
                 React Frontend
                       │
                       ▼
              React Components
                       │
                       ▼
                Redux Store
                       │
            ┌──────────┴──────────┐
            ▼                     ▼
       Products State         Cart State
            │                     │
            └──────────┬──────────┘
                       ▼
                  JSON Server
                       │
                       ▼
                    db.json
```

## 🧠 Redux Concept

Redux is used to manage application-level state, especially product data and cart-related data.

Instead of passing product information through multiple components using props, the application uses the Redux store as a central state.

### Product Flow

```text
Component
    ↓
dispatch(asyncgetproducts())
    ↓
API Request
    ↓
JSON Server
    ↓
products
    ↓
Redux Store
    ↓
useSelector()
    ↓
UI
```

### Cart Flow

```text
User clicks "Add to Cart"
          ↓
      Cart API
          ↓
   JSON Server /cart
          ↓
       db.json
          ↓
      Cart State
          ↓
      Cart Page
```

## 🪝 React Hooks Used

### `useState`

Used for managing local component state such as:

* Loading state
* Product quantity
* Current slider index
* Add-to-cart loading state

Example:

```js
const [loading, setLoading] = useState(true)
```

### `useEffect`

Used for side effects such as:

* Fetching products
* Fetching cart data
* Running the product slider
* Reacting to route/product ID changes

Example:

```js
useEffect(() => {
  dispatch(asyncgetproducts())
}, [dispatch])
```

## 🌐 Backend API

JSON Server provides REST endpoints for the application.

```text
http://localhost:3000/users
http://localhost:3000/products
http://localhost:3000/cart
```

### Products

```text
GET    /products
GET    /products/:id
POST   /products
PATCH  /products/:id
DELETE  /products/:id
```

### Cart

```text
GET    /cart
POST   /cart
PATCH  /cart/:id
DELETE /cart/:id
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd ecomm-fullstack
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd backend
npm install
```

## ▶️ Running the Project

### Start JSON Server

Inside the `backend` folder:

```bash
npx json-server db.json
```

The API will run on:

```text
http://localhost:3000
```

### Start React Frontend

Inside the `frontend` folder:

```bash
npm run dev
```

The frontend will normally run on:

```text
http://localhost:5173
```

## 🛒 Cart Functionality

The cart supports:

* Adding products
* Increasing product quantity
* Fetching cart items
* Calculating total price
* Displaying product images
* Displaying individual subtotals

When a product is already present in the cart, its quantity is increased instead of creating a duplicate cart item.

## 📄 Pages

### Home

Contains:

* Hero section
* Featured products
* Random products
* Animated product slider
* Quick View
* Add to Cart

### Products

Displays all products with:

* Product image
* Product title
* Category
* Price
* View button
* Add to Cart button

### Product Details

Displays:

* Large product image
* Product title
* Category
* Rating
* Reviews
* Price
* Discount
* Description
* Quantity selector
* Add to Cart
* Continue Shopping

### Cart

Displays:

* Cart products
* Product quantity
* Product price
* Subtotal
* Total cart value

## 🎯 Learning Concepts

This project was built to practice and understand:

* React component architecture
* React Hooks
* `useState`
* `useEffect`
* Redux state management
* Redux actions and reducers
* `useDispatch`
* `useSelector`
* REST API integration
* CRUD operations
* JSON Server
* React Router
* Dynamic routes
* Component-based UI development
* Asynchronous JavaScript
* Responsive design

## 🔮 Future Improvements

* User authentication
* Search functionality
* Product filtering
* Category filtering
* Wishlist
* Checkout page
* Payment integration
* Order history
* Backend with Node.js and Express
* Database integration
* Persistent authentication

## 👨‍💻 Author

**Satyam Singh**

Built as a full-stack e-commerce practice project to understand **React, Redux, API integration, and frontend state management**.
