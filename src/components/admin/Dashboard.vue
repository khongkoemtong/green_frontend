<template>
  <div class="bg-gray-50">
    <!-- Main Content -->
    <main class="flex-1 overflow-auto">
      <!-- Header -->
      <header class="bg-white border-b border-gray-200 px-8 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
            <p class="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
          </div>
          <div class="flex items-center gap-4">
            <button class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              + New Product
            </button>
          </div>
        </div>
      </header>

      <!-- Dashboard Content -->
      <div class="p-8">
        <!-- Loading State -->
        <div v-if="loading" class="text-center py-8">
          <p class="text-gray-600">Loading...</p>
        </div>

        <!-- Error State -->
        <div v-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {{ error }}
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div
            v-for="(stat, index) in stats"
            :key="index"
            class="bg-white rounded-lg p-6 border border-gray-200"
          >
            <div class="flex items-center justify-between mb-4">
              <div :class="`p-3 rounded-lg ${stat.color}`">
                <component :is="stat.icon" class="w-6 h-6" />
              </div>
              <span
                :class="`flex items-center gap-1 text-sm font-semibold ${stat.positive ? 'text-green-600' : 'text-red-600'}`"
              >
                <component :is="stat.positive ? TrendingUp : TrendingDown" class="w-4 h-4" />
                {{ stat.change }}
              </span>
            </div>
            <h3 class="text-gray-600 text-sm mb-1">{{ stat.title }}</h3>
            <p class="text-2xl font-bold text-gray-800">{{ stat.value }}</p>
          </div>
        </div>

        <!-- Tables Row -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- All Categories -->
          <div class="bg-white rounded-lg border border-gray-200">
            <div class="p-6 border-b border-gray-200">
              <h3 class="text-lg font-bold text-gray-800">All Category</h3>
            </div>
            <div class="p-6 space-y-4">
              <div v-if="mycategory.length === 0" class="text-center text-gray-500 py-4">
                No categories found
              </div>
              <div
                v-for="(category, index) in mycategory"
                :key="index"
                class="flex items-center justify-between pb-4 border-b border-gray-100 last:border-0 last:pb-0"
              >
                <div class="flex-1">
                  <p class="font-semibold text-gray-800">{{ category.name }}</p>
                  <p class="text-sm text-gray-600">ID: {{ category.id }}</p>
                </div>
                <div class="text-right">
                  <FolderTree class="w-5 h-5 text-green-600" />
                </div>
              </div>
            </div>
          </div>

          <!-- All Products -->
          <div class="bg-white rounded-lg border border-gray-200">
            <div class="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 class="text-lg font-bold text-gray-800">All Product</h3>
              <button class="text-green-600 hover:text-green-700 flex items-center gap-1 text-sm font-semibold">
                <Eye class="w-4 h-4" />
                View All
              </button>
            </div>

            <div class="p-6 space-y-4">
              <div v-if="topProducts.length === 0" class="text-center text-gray-500 py-4">
                No products found
              </div>
              <div
                v-for="(product, index) in topProducts"
                :key="index"
                class="flex items-center justify-between pb-4 border-b border-gray-100 last:border-0 last:pb-0"
              >
                <div>
                  <p class="font-semibold text-gray-800">{{ product.name }}</p>
                  <p class="text-xs text-gray-500">ID: {{ product.id }}</p>
                </div>
                <div class="text-right">
                  <span
                    :class="[
                      'text-xs px-2 py-1 rounded-full',
                      product.status === 'Delivered'
                        ? 'bg-green-100 text-green-600'
                        : product.status === 'Shipped'
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-yellow-100 text-yellow-600'
                    ]"
                  >
                    {{ product.status }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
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
import axios from 'axios'

ChartJS.register(Title, Tooltip, Legend, LineElement, BarElement, CategoryScale, LinearScale, PointElement)

const activeMenu = ref('dashboard')
const sidebarOpen = ref(true)

const mycategory = ref([])
const topProducts = ref([])
const loading = ref(true)
const error = ref(null)
async function fetchCategory() {
  try {
    loading.value = true
    error.value = null

    const [categoryResponse, productResponse] = await Promise.all([
      axios.get('http://127.0.0.1:8000/api/category/read'),
      axios.get('http://127.0.0.1:8000/api/product/read')
    ])

    // Categories
    mycategory.value = categoryResponse.data.data

   topProducts.value = productResponse.data.Message.map(pro => ({
  id: pro.id,
  name: pro.name,
  status: pro.status   // use real status from backend
}))

    console.log('Categories:', mycategory.value)
    console.log('Products:', topProducts.value)

  } catch (e) {
    error.value = "មិនអាចទាញទិន្នន័យផលិតផលបាន"
    console.error(e)
  } finally {
    loading.value = false
  }
}


onMounted(() => {
  fetchCategory()
})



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

const stats = [
  { title: 'Total Revenue', value: '$45,231', change: '+12.5%', positive: true, icon: DollarSign, color: 'bg-green-100 text-green-600' },
  { title: 'Total Orders', value: '1,245', change: '+8.2%', positive: true, icon: ShoppingCart, color: 'bg-green-100 text-green-600' },
  { title: 'Total Customers', value: '892', change: '+5.7%', positive: true, icon: Users, color: 'bg-green-100 text-green-600' },
  { title: 'Active Products', value: '458', change: '-2.3%', positive: false, icon: Package, color: 'bg-green-100 text-green-600' },
  { title: 'Total Category', value: '458', change: '-2.3%', positive: false, icon: Package, color: 'bg-green-100 text-green-600' },
]

const orderStatus = [
  { status: 'Pending', count: 45, icon: Clock, color: 'text-yellow-600' },
  { status: 'Shipped', count: 128, icon: Truck, color: 'text-blue-600' },
  { status: 'Delivered', count: 892, icon: CheckCircle, color: 'text-green-600' },
  { status: 'Cancelled', count: 23, icon: AlertCircle, color: 'text-red-600' },
]
</script>