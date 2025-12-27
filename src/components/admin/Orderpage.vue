<template>
  <div class="p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
    <!-- Header -->
    <div class="mb-8">
      <h2 class="text-3xl font-bold text-gray-800">Order Management</h2>
      <p class="text-gray-600 mt-1">Track and manage all customer orders</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div class="bg-white rounded-xl p-6 shadow-lg border-2 border-green-500">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-green-600 text-sm font-medium">Total Orders</h3>
            <p class="text-3xl font-bold text-gray-800 mt-1">{{ totalOrders }}</p>
          </div>
          <div class="bg-blue-100 p-3 rounded-lg">
            <ShoppingCart class="w-8 h-8 text-green-600" />
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-6 shadow-lg border-2 border-green-500">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-green-600 text-sm font-medium">Pending</h3>
            <p class="text-3xl font-bold text-gray-800 mt-1">{{ pendingOrders }}</p>
          </div>
          <div class="bg-yellow-100 p-3 rounded-lg">
            <Clock class="w-8 h-8 text-green-600" />
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-6 shadow-lg border-2 border-green-500">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-green-600 text-sm font-medium">Completed</h3>
            <p class="text-3xl font-bold text-gray-800 mt-1">{{ completedOrders }}</p>
          </div>
          <div class="bg-green-100 p-3 rounded-lg">
            <CheckCircle class="w-8 h-8 text-green-600" />
          </div>
        </div>
      </div>



      <div class="bg-gradient-to-br from-green-500  rounded-xl p-6 shadow-lg text-black">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-green-100 text-sm font-medium">Total Revenue</h3>
            <p class="text-3xl font-bold mt-1">${{ totalRevenue.toFixed(2) }}</p>
          </div>
          <div class="bg-white/80 p-3 rounded-lg">
            <DollarSign class="w-8 h-8" />
          </div>
        </div>
      </div>
    </div>

    <div class="flex gap-6">
      <!-- Orders List -->
      <div class="flex-1">
        <div class="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          <!-- Filters -->
          <div class=" border border-green-500  p-6">
            <div class="flex flex-col md:flex-row gap-4">
              <div class="flex-1  relative">
                <Search class="absolute  left-3 top-1/2 transform -translate-y-1/2 w-5 h-5  text-green-400" />
                <input
                  type="text"
                  placeholder="Search by order ID, customer name or email..."
                  v-model="searchTerm"
                  class="w-full pl-10 pr-4 py-3 border border-green-500 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div class="relative">
                <Filter class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  v-model="statusFilter"
                  class="pl-10 pr-8 py-3 border border-green-500 rounded-lg   outline outline-green-500 focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white appearance-none cursor-pointer"
                >
                  <option>All</option>
                  <option>pending</option>
                  <option>processing</option>
                  <option>completed</option>
                  <option>cancelled</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Orders Table -->
          <div class="overflow-x-auto border border-green-500">
            <table class="w-full">
              <thead class="bg-gray-50 border-b-2  border-green-500">
                <tr>
                  <th class="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Order ID</th>
                  <th class="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Customer</th>
                  <th class="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                  <th class="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Total</th>
                  <th class="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                  <th class="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr 
                  v-for="order in filteredOrders" 
                  :key="order.id"
                  class="hover:bg-gray-50 transition cursor-pointer"
                  @click="viewOrderDetails(order.id)"
                >
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="text-sm font-semibold text-gray-900">#{{ order.id }}</span>
                  </td>
                  <td class="px-6 py-4">
                    <div>
                      <div class="text-sm font-medium text-gray-900">{{ order.customer_name }}</div>
                      <div class="text-xs text-gray-500">{{ order.customer_email }}</div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar class="w-4 h-4" />
                      {{ new Date(order.created_at).toLocaleDateString() }}
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="text-sm font-bold text-green-600">${{ order.total_amount.toFixed(2) }}</span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span :class="`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`">
                      {{ order.status }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center gap-2">
                      <button
                        @click.stop="viewOrderDetails(order.id)"
                        class="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition"
                      >
                        <Eye class="w-4 h-4" />
                      </button>
                      <button
                        @click.stop="deleteOrder(order.id)"
                        class="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
                      >
                        <Trash2 class="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>

            <div v-if="filteredOrders.length === 0" class="text-center py-12">
              <ShoppingCart class="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p class="text-gray-600">No orders found</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Details Sidebar -->
      <div v-if="selectedOrder" class="w-96 flex-shrink-0">
        <div class="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden sticky top-8">
          <div class="bg-gradient-to-r from-green-500 to-green-600 p-6 text-white">
            <h3 class="text-xl font-bold">Order Details</h3>
            <p class="text-green-100 text-sm mt-1">Order #{{ selectedOrder.id }}</p>
          </div>

          <div class="p-6 space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto">
            <!-- Customer Info -->
            <div>
              <h4 class="text-sm font-semibold text-gray-600 uppercase mb-3">Customer Information</h4>
              <div class="space-y-2">
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600">Name:</span>
                  <span class="text-sm font-semibold text-gray-900">{{ selectedOrder.customer_name }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600">Email:</span>
                  <span class="text-sm font-semibold text-gray-900">{{ selectedOrder.customer_email }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600">Phone:</span>
                  <span class="text-sm font-semibold text-gray-900">{{ selectedOrder.customer_phone }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600">Address:</span>
                  <span class="text-sm font-semibold text-gray-900 text-right">{{ selectedOrder.customer_address }}</span>
                </div>
              </div>
            </div>

            <!-- Order Information -->
            <div class="border-t border-gray-200 pt-6">
              <h4 class="text-sm font-semibold text-gray-600 uppercase mb-3">Order Information</h4>
              <div class="space-y-2">
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600">Date:</span>
                  <span class="text-sm font-semibold text-gray-900">{{ new Date(selectedOrder.created_at).toLocaleString() }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600">Status:</span>
                  <span :class="`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(selectedOrder.status)}`">{{ selectedOrder.status }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600">Payment Method:</span>
                  <span class="text-sm font-semibold text-gray-900">{{ selectedOrder.payment_method || 'N/A' }}</span>
                </div>
              </div>
            </div>

            <!-- Total Amount -->
            <div class="border-t-2 border-gray-300 pt-6">
              <div class="flex items-center justify-between">
                <span class="text-lg font-bold text-gray-800">Total Amount:</span>
                <span class="text-2xl font-bold text-green-600">${{ selectedOrder.total_amount.toFixed(2) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { ShoppingCart, Package, Clock, CheckCircle, XCircle, Eye, Trash2, DollarSign, Calendar, Search, Filter } from 'lucide-vue-next';

// Reactive variables
const orders = ref([]);
const selectedOrder = ref(null);
const loading = ref(false);
const searchTerm = ref('');
const statusFilter = ref('All');

// Fetch orders from API
const fetchOrders = async () => {
  loading.value = true;
  try {
    const res = await fetch('http://127.0.0.1:8000/api/order/read');
    const data = await res.json();

    // Map customer info and total_amount
    orders.value = data.map(order => ({
      ...order,
      customer_name: `${order.customer.FirstName} ${order.customer.LastName}`,
      customer_email: order.customer.Email,
      customer_phone: order.customer.Phone || 'N/A',
      customer_address: order.customer.Address || 'N/A',
      total_amount: parseFloat(order.total_price)
    }));
  } catch (error) {
    console.error('Failed to fetch orders', error);
  } finally {
    loading.value = false;
  }
};

// View order details
const viewOrderDetails = async (orderId) => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/order/show/${orderId}`);
    const data = await res.json();

    selectedOrder.value = {
      ...data,
      customer_name: `${data.customer.FirstName} ${data.customer.LastName}`,
      customer_email: data.customer.Email,
      customer_phone: data.customer.Phone || 'N/A',
      customer_address: data.customer.Address || 'N/A',
      total_amount: parseFloat(data.total_price)
    };
  } catch (error) {
    console.error('Failed to fetch order details', error);
  }
};

// Delete order
const deleteOrder = async (orderId) => {
  if (!confirm('Are you sure you want to delete this order?')) return;
  try {
    await fetch(`http://127.0.0.1:8000/api/order/delete/${orderId}`, { method: 'DELETE' });
    fetchOrders();
    if (selectedOrder.value?.id === orderId) selectedOrder.value = null;
  } catch (error) {
    console.error('Failed to delete order', error);
  }
};

// Computed properties
const filteredOrders = computed(() => {
  return orders.value.filter(order => {
    const matchesSearch =
      order.customer_name.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      order.customer_email.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      String(order.id).includes(searchTerm.value);

    const matchesStatus =
      statusFilter.value === 'All' || order.status === statusFilter.value;

    return matchesSearch && matchesStatus;
  });
});

const totalOrders = computed(() => orders.value.length);
const pendingOrders = computed(() => orders.value.filter(o => o.status === 'pending').length);
const completedOrders = computed(() => orders.value.filter(o => o.status === 'completed').length);
const cancelledOrders = computed(() => orders.value.filter(o => o.status === 'cancelled').length);
const totalRevenue = computed(() => orders.value.reduce((sum, o) => sum + (o.total_amount || 0), 0));

// Status color helper
const getStatusColor = (status) => {
  switch (status) {
    case 'pending':
      return 'border-yellow-400 text-yellow-600';
    case 'processing':
      return 'border-blue-400 text-blue-600';
    case 'completed':
      return 'border-green-400 text-green-600';
    case 'cancelled':
      return 'border-red-400 text-red-600';
    default:
      return 'border-gray-300 text-gray-600';
  }
};

onMounted(() => {
  fetchOrders();
});
</script>
