import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Cart from '../pages/Cart'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Products from '../pages/Products'
import ProductDetails from '../pages/ProductDetails'
import ProfileUser from '../pages/user/ProfileUser'
import UpdateUser from '../pages/user/UpdateUser'
import CreateUser from '../pages/user/CreateUser'
import CreateProduct from '../pages/admin/CreateProduct'
import UpdateProduct from '../pages/admin/UpdateProduct'

const Mainroutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/products/:id" element={<ProductDetails />} />

      <Route path="/profile" element={<ProfileUser />} />
      <Route path="/user/update" element={<UpdateUser />} />
      <Route path="/user/create" element={<CreateUser />} />

      <Route path="/admin" element={<ProfileUser />} />
      <Route path="/admin/create-product" element={<CreateProduct />} />
      <Route path="/admin/update-product" element={<UpdateProduct />} />
      <Route path="/admin/update-product/:id" element={<UpdateProduct />} />
    </Routes>
  )
}

export default Mainroutes