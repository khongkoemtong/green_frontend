<template>
  <div class="min-h-screen bg-gradient-to-b from-green-50 to-white">
    <!-- Header -->
    <div class="bg-gradient-to-r from-green-600 to-green-500 text-white py-8">
      <div class="max-w-7xl mx-auto px-4">
        <h1 class="text-3xl font-bold drop-shadow-lg">My Profile</h1>
        <p class="text-green-50 mt-2">Manage your account and preferences</p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">

        <!-- Sidebar -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-xl border border-green-100 shadow-md sticky top-8">
            <div class="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white text-center">
              <div class="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
                <img
                  v-if="userProfile.image"
                  :src="`http://127.0.0.1:8000/storage/${userProfile.image}`"
                  class="w-24 h-24 rounded-full object-cover"
                />
                <User v-else class="w-12 h-12 text-green-600" />
              </div>
              <h3 class="font-bold text-lg">
                {{ userProfile.FirstName }} {{ userProfile.LastName }}
              </h3>
              <p class="text-green-50 text-sm">{{ userProfile.Email }}</p>
            </div>

            <nav class="p-4">
              <button
                v-for="item in menuItems"
                :key="item.id"
                @click="handleMenuClick(item)"  
                class="w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 text-left transition"
                :class="activeSection === item.id
                  ? 'bg-green-100 text-green-700 font-semibold'
                  : 'text-gray-700 hover:bg-green-50'"
              >
                <component :is="item.icon" class="w-5 h-5" />
                <span>{{ item.label }}</span>
              </button>
            </nav>
          </div>
        </div>

        <!-- Main Content -->
        <div class="lg:col-span-3">

          <!-- PERSONAL INFO -->
          <div
            v-if="activeSection === 'personal'"
            class="bg-white rounded-xl border border-green-100 p-6 shadow-md"
          >
            <div class="flex justify-between mb-6">
              <h2 class="text-2xl font-bold text-green-800">
                Personal Information
              </h2>

              <button
                v-if="!editMode"
                @click="startEdit"
                class="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                <Edit class="w-4 h-4" />
                Edit
              </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="First Name" v-model="formProfile.FirstName" :disabled="!editMode" />
              <Input label="Last Name" v-model="formProfile.LastName" :disabled="!editMode" />
              <Input label="Email" type="email" v-model="formProfile.Email" :disabled="!editMode" />
              <Input label="Gender" v-model="formProfile.Gender" :disabled="!editMode" />
            </div>

            <div v-if="editMode" class="flex gap-4 mt-6">
              <button
                @click="saveProfile"
                class="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-semibold"
              >
                Save Changes
              </button>

              <button
                @click="cancelEdit"
                class="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>

          <!-- ORDERS -->
          <div
            v-if="activeSection === 'orders'"
            class="bg-white rounded-xl border border-green-100 p-6 shadow-md"
          >
            <h2 class="text-2xl font-bold text-green-800 mb-6">My Orders</h2>

            <div
              v-for="order in orders"
              :key="order.id"
              class="border border-green-100 rounded-lg p-4 mb-4"
            >
              <div class="flex justify-between mb-2">
                <div>
                  <h3 class="font-semibold">Order #{{ order.id }}</h3>
                  <p class="text-sm text-gray-500">{{ order.date }}</p>
                </div>
                <span class="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                  {{ order.status }}
                </span>
              </div>

              <p>{{ order.items }} items</p>
              <p class="font-bold text-green-600">${{ order.total }}</p>
            </div>
          </div>

          <!-- SETTINGS -->
          <div
            v-if="activeSection === 'settings'"
            class="bg-white rounded-xl border border-green-100 p-6 shadow-md"
          >
            <h2 class="text-2xl font-bold text-green-800 mb-6">Settings</h2>

            <button class="flex items-center text-green-600 hover:text-green-700">
              <Lock class="w-4 h-4 mr-2" />
              Change Password
            </button>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive, defineComponent, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { User, Package, Settings, Edit, Lock, LogOut } from 'lucide-vue-next'

const router = useRouter()

/* ---------------- STATE ---------------- */
const activeSection = ref('personal')
const editMode = ref(false)

const userId = ref(localStorage.getItem('userId'))

if (!userId.value) {
  router.push('/')
}

/* ---------------- DATA ---------------- */
const userProfile = reactive({
  FirstName: '',
  LastName: '',
  Gender: '',
  Email: '',
  image: ''
})

const formProfile = reactive({
  FirstName: '',
  LastName: '',
  Gender: '',
  Email: '',
  image: ''
})

/* ---------------- MENU ---------------- */
const menuItems = [
  { id: 'personal', label: 'Personal Info', icon: User },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'logout', label: 'Logout', icon: LogOut, event: logout }
]

function handleMenuClick(item) {
  activeSection.value = item.id
  if (item.event) item.event()
}

/* ---------------- MOCK ORDERS ---------------- */
const orders = [
  { id: '1024', date: 'Dec 15, 2024', items: 3, total: 249.97, status: 'Delivered' },
  { id: '1023', date: 'Dec 10, 2024', items: 2, total: 179.98, status: 'Shipped' }
]

/* ---------------- API ---------------- */
async function fetchUser(id) {
  try {
    const res = await axios.get(`http://127.0.0.1:8000/api/readone/${id}`)
    Object.assign(userProfile, res.data.data)
    Object.assign(formProfile, res.data.data)
  } catch (err) {
    console.error('Fetch user failed', err)
  }
}

/* ---------------- EDIT ---------------- */
function startEdit() {
  Object.assign(formProfile, userProfile)
  editMode.value = true
}

async function saveProfile() {
  try {
    const res = await axios.post(
      `http://127.0.0.1:8000/api/update/${userId.value}`,
      formProfile
    )
    Object.assign(userProfile, res.data.data)
    editMode.value = false
    alert('Profile updated successfully')
  } catch (err) {
    console.error('Update failed', err)
  }
}

function cancelEdit() {
  editMode.value = false
}

/* ---------------- LOGOUT ---------------- */
function logout() {
  localStorage.removeItem('userId')
  router.push('/')
}

/* ---------------- INPUT COMPONENT ---------------- */
const Input = defineComponent({
  props: {
    label: String,
    modelValue: String,
    type: { type: String, default: 'text' },
    disabled: Boolean
  },
  emits: ['update:modelValue'],
  template: `
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">
        {{ label }}
      </label>
      <input
        :type="type"
        :value="modelValue"
        :disabled="disabled"
        @input="$emit('update:modelValue', $event.target.value)"
        class="w-full border border-gray-300 rounded-lg px-3 py-2
               focus:outline-none focus:ring-2 focus:ring-green-500
               disabled:bg-gray-100"
      />
    </div>
  `
})

onMounted(() => {
  fetchUser(userId.value)
})
</script>
