import { createRouter, createWebHistory } from 'vue-router'

import Login from '../components/Login.vue'
import Home from '../components/Home.vue'

// Admin
import AdminLayout from '../components/admin/AdminLayout.vue'
import Dashboard from '../components/admin/Dashboard.vue'
import Customer from '../components/admin/Customer.vue'
import Product from '../components/admin/Product.vue'
import Category from '../components/admin/Category.vue'
import Orderpage from '../components/admin/OrderPage.vue'
import Register from '../components/Register.vue'
import Profilepage from '../components/Profilepage.vue'
import Dealpage from '../components/admin/Dealpage.vue'
import ProductCategory from '../components/ProductCategory.vue'
import Categoryuser from '../components/Categoryuser.vue'



const routes = [
  { path: '/', component: Home, meta: { hideNavbar: false } },
  { path: '/login', component: Login, meta: { hideNavbar: true } },
  { path: '/register', component: Register, meta: { hideNavbar: true } },
  {path:'/profile',component:Profilepage,meta:{hideNavbar:true}},
  {path:'/productCategory',component:ProductCategory,meta:{hideNavbar:false}},
  {path:'/product',component:ProductCategory,meta:{hideNavbar:true}},
  {path:'/category',component:Categoryuser,meta:{hideNavbar:true}},



  {
    path: '/admin',
    component: AdminLayout,
    meta: { hideNavbar: true },
    children: [
      {path: 'dashboard', component: Dashboard  },
      {path:'customer',component: Customer},
      {path:'product',component:Product},
      {path:'category',component:Category},
      {path:'order',component:Orderpage},
      {path:'deal',component:Dealpage}

    ]

  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
