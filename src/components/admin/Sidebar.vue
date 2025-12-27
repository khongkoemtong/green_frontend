<template>
  <aside :class="sidebarOpen ? 'w-64' : 'w-20'" class="bg-white border-r border-gray-200 transition-all duration-300 flex flex-col">
    <!-- Logo / Toggle -->
    <div class="flex items-center justify-between p-4 border-b border-gray-200">
      <h1 v-if="sidebarOpen" class="text-xl font-bold text-green-600">Medusa-Admin</h1>
      <button @click="sidebarOpen = !sidebarOpen" class="p-2 hover:bg-gray-100 rounded-lg">
        <component :is="sidebarOpen ? X : Menu" class="w-6 h-6" />
      </button>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 p-4 space-y-2">
      <router-link
        v-for="item in menuItems"
        :key="item.id"
        :to="item.path || '#'" 
        class="flex items-center w-full px-3 py-2 rounded-lg transition-all"
        :class="activeMenu === item.id ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-gray-100'"
        @click.native="activeMenu = item.id" 
      >
        <component :is="item.icon" class="w-5 h-5" />
        <span v-if="sidebarOpen" class="ml-3 font-medium">{{ item.name }}</span>
      </router-link>
    </nav>

    <!-- Logout -->
    <div class="p-4 border-t border-gray-200">
      <button class="flex items-center w-full px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-all">
        <component :is="Logout" class="w-5 h-5" />
        <span v-if="sidebarOpen" class="ml-3 font-medium">Logout</span>
      </button>
    </div>
  </aside>
</template>


<script setup>
import { ref } from 'vue'
import { 
  LayoutDashboard, Package, FolderTree, ShoppingCart, Users, Tag, MessageSquare, BarChart3, Settings, Menu, X,
  TrendingUp, TrendingDown, AlertCircle, CheckCircle, Clock, Truck, DollarSign, Eye
} from 'lucide-vue-next'

import { Line, Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, LineElement, BarElement, CategoryScale, LinearScale, PointElement)

const activeMenu = ref('dashboard')
const sidebarOpen = ref(true)

const salesData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Sales',
      data: [4200, 3800, 5100, 4600, 6200, 7800, 6500],
      borderColor: '#16a34a',
      backgroundColor: '#16a34a33',
      tension: 0.4
    }
  ]
}

const categoryData = {
  labels: ['Electronics', 'Clothing', 'Home', 'Sports'],
  datasets: [
    {
      label: 'Sales',
      data: [4500, 3200, 2800, 2100],
      backgroundColor: '#16a34a',
      borderRadius: 8
    }
  ]
}

const lineOptions = { responsive: true, maintainAspectRatio: false }
const barOptions = { responsive: true, maintainAspectRatio: false }

const menuItems = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard,path:'dashboard' },
  { id: 'products', name: 'Products', icon: Package,path:'product'},
  { id: 'categories', name: 'Categories', icon: FolderTree,path:'category' },
  { id: 'orders', name: 'Orders', icon: ShoppingCart,path:'order' },
  { id: 'customers', name: 'Customers', icon: Users ,path:'customer'},
  { id: 'deals', name: 'Deals', icon: Tag ,path:'deal'},
  { id: 'reviews', name: 'Reviews', icon: MessageSquare },
  { id: 'analytics', name: 'Analytics', icon: BarChart3 },
  { id: 'settings', name: 'Settings', icon: Settings },
]

const stats = [
  { title: 'Total Revenue', value: '$45,231', change: '+12.5%', positive: true, icon: DollarSign, color: 'bg-green-100 text-green-600' },
  { title: 'Total Orders', value: '1,245', change: '+8.2%', positive: true, icon: ShoppingCart, color: 'bg-green-100 text-green-600' },
  { title: 'Total Customers', value: '892', change: '+5.7%', positive: true, icon: Users, color: 'bg-green-100 text-green-600' },
  { title: 'Active Products', value: '458', change: '-2.3%', positive: false, icon: Package, color: 'bg-green-100 text-green-600' },
]

const orderStatus = [
  { status: 'Pending', count: 45, icon: Clock, color: 'text-yellow-600' },
  { status: 'Shipped', count: 128, icon: Truck, color: 'text-blue-600' },
  { status: 'Delivered', count: 892, icon: CheckCircle, color: 'text-green-600' },
  { status: 'Cancelled', count: 23, icon: AlertCircle, color: 'text-red-600' },
]

const topProducts = [
  { name: 'Wireless Headphones', sales: 245, revenue: '$12,250', stock: 45 },
  { name: 'Smart Watch Pro', sales: 198, revenue: '$39,600', stock: 23 },
  { name: 'Laptop Stand', sales: 176, revenue: '$5,280', stock: 67 },
  { name: 'USB-C Cable', sales: 156, revenue: '$2,340', stock: 124 },
  { name: 'Phone Case', sales: 142, revenue: '$2,840', stock: 89 },
]

const recentOrders = [
  { id: '#ORD-001', customer: 'John Doe', amount: '$234.50', status: 'Delivered', date: '2024-12-10' },
  { id: '#ORD-002', customer: 'Jane Smith', amount: '$567.00', status: 'Shipped', date: '2024-12-10' },
  { id: '#ORD-003', customer: 'Mike Johnson', amount: '$123.75', status: 'Pending', date: '2024-12-11' },
  { id: '#ORD-004', customer: 'Sarah Williams', amount: '$890.25', status: 'Delivered', date: '2024-12-11' },
]
</script>
