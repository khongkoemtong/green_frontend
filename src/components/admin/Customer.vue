<template>
  <div class="p-8 bg-gray-50 min-h-screen">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Customer Dashboard</h2>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div class="bg-white rounded-lg p-6 border text-center">
        <h3 class="text-gray-600 text-sm">Total Customers</h3>
        <p class="text-2xl font-bold">{{ customers.length }}</p>
      </div>
      <div class="bg-white rounded-lg p-6 border text-center">
        <h3 class="text-gray-600 text-sm">Male Customers</h3>
        <p class="text-2xl font-bold">{{ maleCount }}</p>
      </div>
      <div class="bg-white rounded-lg p-6 border text-center">
        <h3 class="text-gray-600 text-sm">Female Customers</h3>
        <p class="text-2xl font-bold">{{ femaleCount }}</p>
      </div>
      <div class="bg-white rounded-lg p-6 border text-center">
        <h3 class="text-gray-600 text-sm">Admins</h3>
        <p class="text-2xl font-bold">{{ adminCount }}</p>
      </div>
    </div>

    <!-- Table -->
    <div
      class="bg-white rounded-lg shadow overflow-x-auto border border-green-500"
    >
      <div class="bg-white rounded-lg shadow overflow-x-auto">
        <table class="min-w-full">
          <thead class="bg-green-100">
            <tr>
              <th class="px-6 py-3 text-left text-xs">ID</th>
              <th class="px-6 py-3 text-left text-xs">Name</th>
              <th class="px-6 py-3 text-left text-xs">Gender</th>
              <th class="px-6 py-3 text-left text-xs">Email</th>
              <th class="px-6 py-3 text-left text-xs">Role</th>
              <th class="px-6 py-3 text-left text-xs">Created</th>
              <th class="px-6 py-3 text-left text-xs">Updated</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="customer in customers"
              :key="customer.id"
              class="cursor-pointer hover:bg-green-50"
              @click="openCanvas(customer)"
            >
              <td class="px-6 py-4">{{ customer.id }}</td>
              <td class="px-6 py-4">
                {{ customer.FirstName }} {{ customer.LastName }}
              </td>
              <td class="px-6 py-4">{{ customer.Gender }}</td>
              <td class="px-6 py-4">{{ customer.Email }}</td>
              <td class="px-6 py-4">{{ customer.role }}</td>
              <td class="px-6 py-4">{{ customer.created_at }}</td>
              <td class="px-6 py-4">{{ customer.updated_at }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Overlay -->
    <div
      v-if="showCanvas"
      class="fixed inset-0 bg-black/40 z-40"
      @click="closeCanvas"
    ></div>

    <!-- Offcanvas -->

    <div
      class="fixed top-0 right-0 h-full w-[420px] bg-white z-50 shadow-2xl transition-transform duration-300"
      :class="showCanvas ? 'translate-x-0' : 'translate-x-full'"
    >
      <!-- Header -->
      <div class="px-6 py-4 border-b flex items-center justify-between">
        <h3 class="text-lg font-semibold text-gray-800">Customer Details</h3>
        <button
          @click="closeCanvas"
          class="text-gray-500 hover:text-red-500 text-xl"
        >
          ✕
        </button>
      </div>

      <!-- Content -->
      <template v-if="selectedCustomer">
        <div class="p-6 overflow-auto h-[calc(100%-64px)]">
          <!-- Image -->
          <div class="flex flex-col items-center mb-6">
            <img
              :src="imageUrl(selectedCustomer.image)"
              alt="Customer Image"
              class="w-32 h-32 object-cover mb-3 border border-green-600"
            />
            <div class="flex space-x-3">
              <button
                @click="updateCustomer(selectedCustomer)"
                class="px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
              >
                Update
              </button>
              <button
                @click="deleteCustomer(selectedCustomer.id)"
                class="px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>

          <!-- Form -->
          <div class="space-y-4">
            <!-- ID -->
            <div>
              <label class="block text-sm text-gray-500 mb-1"
                >Customer ID</label
              >
              <input
                type="text"
                class="w-full px-3 py-2 border rounded bg-gray-100"
                :value="selectedCustomer.id"
                disabled
              />
            </div>

            <!-- First Name -->
            <div>
              <label class="block text-sm text-gray-500 mb-1">First Name</label>
              <input
                type="text"
                class="w-full px-3 py-2 border rounded"
                v-model="selectedCustomer.FirstName"
              />
            </div>

            <!-- Last Name -->
            <div>
              <label class="block text-sm text-gray-500 mb-1">Last Name</label>
              <input
                type="text"
                class="w-full px-3 py-2 border rounded"
                v-model="selectedCustomer.LastName"
              />
            </div>

            <!-- Gender -->
            <div>
              <label class="block text-sm text-gray-500 mb-1">Gender</label>
              <select
                class="w-full px-3 py-2 border rounded"
                v-model="selectedCustomer.Gender"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <!-- Email -->
            <div>
              <label class="block text-sm text-gray-500 mb-1">Email</label>
              <input
                type="email"
                class="w-full px-3 py-2 border rounded"
                v-model="selectedCustomer.Email"
              />
            </div>

            <!-- Role -->
            <div>
              <label class="block text-sm text-gray-500 mb-1">Role</label>
              <select
                class="w-full px-3 py-2 border rounded"
                v-model="selectedCustomer.role"
              >
                <option value="admin" >admin</option>
                <option value="customer" >customer</option>
                <option value="user"  >user</option>
              </select>
            </div>
          </div>
        </div>
      </template>

      <div v-else class="p-6 text-center text-gray-400">
        No customer selected
      </div>
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
      <div class="bg-white p-6 border border-green-500">
        <LineChart
          :chart-data="newCustomersData"
          :chart-options="lineOptions"
        />
      </div>
      <div class="bg-white p-6 border border-green-500">
        <DoughnutChart
          :chart-data="roleData"
          :chart-options="doughnutOptions"
        />
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed, onMounted } from "vue";
import axios from "axios";
import LineChart from "./LineChart.vue";
import DoughnutChart from "./DoughnutChart.vue";

/* STATES */
const customers = ref([]);
const showCanvas = ref(false);
const selectedCustomer = ref(null);

/* FETCH DATA */
const fetchApi = async () => {
  try {
    const res = await axios.get("http://127.0.0.1:8000/api/read");
    customers.value = res.data.data || []; // FIXED: fill customers, not selectedCustomer
  } catch (err) {
    console.error("Cannot fetch customer data", err);
  }
};

onMounted(fetchApi);

/* COMPUTED COUNTS */
const maleCount = computed(
  () => customers.value.filter((c) => c.Gender === "Male").length
);
const femaleCount = computed(
  () => customers.value.filter((c) => c.Gender === "Female").length
);
const adminCount = computed(
  () => customers.value.filter((c) => c.role === "admin").length
);

const imageUrl = (img) => {
  return img
    ? `http://127.0.0.1:8000/uploads/${img}`
    : "https://via.placeholder.com/150";
};

/* CANVAS FUNCTIONS */
function openCanvas(customer) {
  selectedCustomer.value = customer;
  showCanvas.value = true;
}

function closeCanvas() {
  showCanvas.value = false;
  selectedCustomer.value = null;
}

/* CRUD ACTIONS */
async function updateCustomer(customer) {
  try {
    await axios.put(`http://127.0.0.1:8000/api/update/${customer.id}`, customer);
    alert("Customer updated!");
    fetchApi(); // refresh table
  } catch (err) {
    console.error("Update failed", err);
  }
}

async function deleteCustomer(id) {
  if (!confirm("Are you sure to delete this customer?")) return;
  try {
    await axios.delete(`http://127.0.0.1:8000/api/delete/${id}`);
    closeCanvas();
    fetchApi();
  } catch (err) {
    console.error("Delete failed", err);
  }
}

/* CHART DATA */
const newCustomersData = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  datasets: [
    {
      label: "New Customers",
      data: [1, 2, 1, 3, 2, 1, 0],
      borderColor: "green",
      fill: false,
    },
  ],
};

const roleData = computed(() => ({
  labels: ["Admin", "Customer","User"],
  datasets: [
    {
      data: [adminCount.value, customers.value.length - adminCount.value],
      backgroundColor: ["#16a34a", "#86efac"],
    },
  ],
}));

const lineOptions = { responsive: true };
const doughnutOptions = { responsive: true };
</script>
