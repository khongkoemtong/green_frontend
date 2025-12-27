<template>
  <div class="p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
    <!-- Header -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h2 class="text-3xl font-bold text-gray-800">Category Management</h2>
        <p class="text-gray-600 mt-1">Manage categories and their products</p>
      </div>
      <button
        @click="showCategoryModal = true"
        class="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
      >
        <Plus class="w-5 h-5" /> Add Category
      </button>
    </div>

    <!-- Category Modal -->
    <div v-if="showCategoryModal" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div class="bg-white rounded-xl w-96 p-6 shadow-lg relative">
        <h3 class="text-xl font-bold mb-4">Add New Category</h3>
        <form @submit.prevent="submitCategory">
          <div class="mb-4">
            <label class="block text-gray-700 mb-1">Category Name</label>
            <input
              v-model="categoryForm.name"
              type="text"
              class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter category name"
              required
            />
          </div>
          <div class="mb-4">
  <label class="block text-gray-700 mb-1">Category image:</label>
  <input
    @change="handleCategoryImage"
    type="file"
    accept="image/*"
    class="w-full border border-gray-300 rounded px-3 py-2"
    required
  />
</div>
         
          <div class="mb-4">
            <label class="block text-gray-700 mb-1">Description</label>
            <textarea
              v-model="categoryForm.description"
              class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter description"
              rows="3"
            ></textarea>
          </div>
          <div class="flex justify-end gap-3">
            <button type="button" @click="showCategoryModal = false" class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
            <button type="submit" class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">Save</button>
          </div>
        </form>
        <button @click="showCategoryModal = false" class="absolute top-3 right-3 text-gray-500 hover:text-gray-700">✕</button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div class="border border-green-600 rounded-xl p-6 text-green-600 shadow-lg">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-green-600 text-sm font-medium">Total Categories</h3>
            <p class="text-3xl font-bold mt-1">{{ totalCategories }}</p>
          </div>
          <div class="text-green-600 p-3 rounded-lg">
            <FolderOpen class="w-8 h-8 " />
          </div>
        </div>
      </div>

      <div class="border border-green-600 rounded-xl p-6 text-white shadow-lg">
        <div class="flex text-green-600 items-center justify-between">
          <div>
            <h3 class=" text-sm  font-medium">Active Categories</h3>
            <p class="text-3xl font-bold mt-1">{{ activeCategories }}</p>
          </div>
          <div class="bg-white/20 p-3 rounded-lg">
            <CheckCircle class="w-8 h-8" />
          </div>
        </div>
      </div>

      <div class="text-green-600 rounded-xl border border-green-600 p-6  shadow-lg">
        <div class="flex items-center justify-between">
          <div>
            <h3 class=" text-sm font-medium">Inactive Categories</h3>
            <p class="text-3xl font-bold mt-1">{{ inactiveCategories }}</p>
          </div>
          <div class="bg-white/20 p-3 rounded-lg">
            <XCircle class="w-8 h-8" />
          </div>
        </div>
      </div>

      <div class="text-green-600 border border-green-600 rounded-xl p-6 shadow-lg">
        <div class="flex items-center justify-between">
          <div>
            <h3 class=" text-sm font-medium">Total Products</h3>
            <p class="text-3xl font-bold mt-1">{{ totalProducts }}</p>
          </div>
          <div class="bg-white/20 p-3 rounded-lg">
            <Package class="w-8 h-8" />
          </div>
        </div>
      </div>
    </div>

    <div class="flex gap-6">
      <!-- Categories Sidebar -->
      <div class="w-80 flex-shrink-0">
        <div class="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden sticky top-8">
          <div class="bg-gradient-to-r from-green-500 to-green-600 p-4">
            <h3 class="text-lg font-bold text-white">Categories</h3>
          </div>
          <div class="max-h-[calc(100vh-300px)] overflow-y-auto">
            <div
              v-for="category in categories"
              :key="category.id"
              @click="selectCategory(category)"
              class="p-4 border-b border-gray-100 hover:bg-green-50 cursor-pointer transition"
              :class="selectedCategory?.id === category.id ? 'bg-green-50 border-l-4 border-l-green-500' : ''"
            >
              <div class="flex items-center justify-between">
                <div class="flex-1">
                  <h4 class="font-semibold text-gray-800">{{ category.name }}</h4>
                  <p class="text-xs text-gray-500 mt-1">{{ category.description }}</p>
                </div>
                <div class="ml-3 text-right">
                  <span
                    class="inline-block px-2 py-1 rounded-full text-xs font-semibold"
                    :class="category.status === 'Active'
                      ? 'bg-green-100 text-green-600'
                      : 'bg-gray-100 text-gray-600'">
                    {{ category.status }}
                  </span>
                  <p class="text-xs text-gray-500 mt-1 flex items-center justify-end gap-1">
                    <Package class="w-3 h-3" /> {{ category.products?.length || 0 }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Products Display Area -->
      <div class="flex-1">
        <div v-if="selectedCategory" class="bg-white rounded-xl shadow-lg border-2 border-gray-200 overflow-hidden">
          <!-- Category Header -->
          <div class="bg-gradient-to-r from-green-500 to-green-600 p-6 flex items-center justify-between">
            <div>
              <h3 class="text-2xl font-bold text-white">{{ selectedCategory.name }}</h3>
              <p class="text-green-100 text-sm mt-1">{{ selectedCategory.description }}</p>
            </div>
            <div class="flex items-center gap-3">
              <span
                class="px-4 py-2 rounded-full text-sm font-semibold"
                :class="selectedCategory.status === 'Active' ? 'bg-white/20 text-white' : 'bg-black/20 text-white'">
                {{ selectedCategory.status }}
              </span>
              <button @click="editCategory(selectedCategory)" class="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition">
                <Edit2 class="w-5 h-5 text-white" />
              </button>
              <button @click="deleteCategory(selectedCategory.id)" class="p-2 bg-white/20 hover:bg-red-500/80 rounded-lg transition">
                <Trash2 class="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          <!-- Products Grid -->
          <div class="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              v-for="product in selectedCategory.products"
              :key="product.id"
              class="bg-white border-2 border-gray-300 rounded-xl hover:border-green-500 hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div class="relative h-48 overflow-hidden bg-gray-100">
                <img :src="imageUrl(product.image)" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                <div class="absolute top-2 right-2">
                  <button @click="removeProduct(selectedCategory.id, product.id)" class="p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition shadow-lg">
                    <X class="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div class="p-4">
                <h4 class="font-bold text-gray-800 text-lg">{{ product.name }}</h4>
                <p class="text-sm text-gray-600 line-clamp-2 mt-2">{{ product.description }}</p>
                <div class="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                  <span class="text-xl font-bold text-green-600">${{ product.price }}</span>
                  <span class="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    Stock: {{ product.stock }}
                  </span>
                </div>
                <button @click="editProduct(product)" class="w-full mt-4 py-2.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition text-sm font-semibold border-2 border-blue-200 hover:border-blue-300">
                  Edit Product
                </button>
              </div>
            </div>

           <!-- Add Product Card -->
<div @click="openProductModal(selectedCategory)" class="border-2 border-dashed border-gray-400 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all duration-300 flex flex-col items-center justify-center p-8 min-h-[320px] group cursor-pointer">
  <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-green-200 transition">
    <Plus class="w-8 h-8 text-green-600" />
  </div>
  <p class="text-gray-600 font-medium group-hover:text-green-600 transition">Add New Product</p>
</div>

<!-- Product Modal -->
<div v-if="showProductModal" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
  <div class="bg-white rounded-xl w-96 p-6 shadow-lg relative animate-fade-in">
    <h3 class="text-xl font-bold mb-4">Add New Product</h3>
    <form @submit.prevent="addProduct">
      <div class="mb-3">
        <label class="block mb-1">Name</label>
        <input v-model="productForm.name" type="text" class="w-full border rounded px-3 py-2" required />
      </div>
      <div class="mb-3">
        <label class="block mb-1">Description</label>
        <textarea v-model="productForm.description" class="w-full border rounded px-3 py-2" required></textarea>
      </div>
      <div class="mb-3">
        <label class="block mb-1">Price</label>
        <input v-model.number="productForm.price" type="number" class="w-full border rounded px-3 py-2" required />
      </div>
      <div class="mb-3">
        <label class="block mb-1">Stock</label>
        <input v-model.number="productForm.stock" type="number" class="w-full border rounded px-3 py-2" required />
      </div>
      <div class="mb-3">
        <label class="block mb-1">Status</label>
        <select v-model="productForm.status" class="w-full border rounded px-3 py-2" required>
          <option value="in stock">In Stock</option>
          <option value="out of stock">Out of Stock</option>
        </select>
      </div>
      <div class="mb-3">
        <label class="block mb-1">Image</label>
        <input @change="handleProductImage" type="file" class="w-full" accept="image/*" required />
      </div>
      <div class="flex justify-end gap-3">
        <button type="button" @click="showProductModal = false" class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
        <button type="submit" class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">Add Product</button>
      </div>
    </form>
    <button @click="showProductModal = false" class="absolute top-3 right-3 text-gray-500 hover:text-gray-700">✕</button>
  </div>
</div>

          </div>
        </div>

        <div v-else class="bg-white rounded-xl shadow-lg border-2 border-gray-200 p-16 text-center">
          <FolderOpen class="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 class="text-xl font-bold text-gray-800 mb-2">Select a Category</h3>
          <p class="text-gray-600">Choose a category from the list to view and manage its products</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed, onMounted } from 'vue'
import { Plus, FolderOpen, Package, Edit2, Trash2, CheckCircle, XCircle, X } from 'lucide-vue-next'
import axios from 'axios'

// =====================
// STATE
// =====================
const categories = ref([])
const selectedCategory = ref(null)
const loading = ref(false)

// Category Modal
const showCategoryModal = ref(false)
const categoryForm = ref({ 
  name: '', 
  description: '',
  image: null 
})
const categoryImagePreview = ref(null)

// Product Modal
const showProductModal = ref(false)
const productForm = ref({
  name: '',
  description: '',
  price: null,
  stock: null,
  category_id: null,
  status: 'in stock',
  image: null,
})
const productImagePreview = ref(null)

// =====================
// FETCH CATEGORIES
// =====================
const fetchCategories = async () => {
  loading.value = true
  try {
    const res = await axios.get('http://127.0.0.1:8000/api/category/read')
    categories.value = res.data.data || []
    selectedCategory.value = categories.value.length > 0 ? categories.value[0] : null
  } catch (err) {
    console.error('Failed to fetch categories', err)
  } finally {
    loading.value = false
  }
}

onMounted(fetchCategories)

// =====================
// UI LOGIC
// =====================
const selectCategory = category => {
  selectedCategory.value = category
  productForm.value.category_id = category.id
}

// Open Product Modal for the selected category
const openProductModal = category => {
  if (!category) return
  selectedCategory.value = category
  productForm.value = {
    name: '',
    description: '',
    price: null,
    stock: null,
    category_id: category.id,
    status: 'in stock',
    image: null
  }
  productImagePreview.value = null
  showProductModal.value = true
}

// =====================
// COMPUTED STATS
// =====================
const totalCategories = computed(() => categories.value.length)
const activeCategories = computed(() => categories.value.filter(c => c.status === 'Active').length)
const inactiveCategories = computed(() => categories.value.filter(c => c.status === 'Inactive').length)
const totalProducts = computed(() => categories.value.reduce((sum, c) => sum + (c.products?.length || 0), 0))

// =====================
// HELPERS
// =====================
const imageUrl = img => img ? `${img}` : 'https://via.placeholder.com/400x300/e5e7eb/9ca3af?text=Product+Image'

// =====================
// FILE UPLOAD HANDLERS
// =====================
const handleCategoryImage = (e) => {
  const file = e.target.files[0]
  if (file) {
    categoryForm.value.image = file
    
    // Create preview
    const reader = new FileReader()
    reader.onload = (event) => {
      categoryImagePreview.value = event.target.result
    }
    reader.readAsDataURL(file)
  }
}

const handleProductImage = (e) => {
  const file = e.target.files[0]
  if (file) {
    productForm.value.image = file
    
    // Create preview
    const reader = new FileReader()
    reader.onload = (event) => {
      productImagePreview.value = event.target.result
    }
    reader.readAsDataURL(file)
  }
}

// =====================
// CATEGORY ACTIONS
// =====================
const submitCategory = async () => {
  if (!categoryForm.value.name) return alert('Category name is required')

  const formData = new FormData()
  formData.append('name', categoryForm.value.name)
  formData.append('description', categoryForm.value.description)
  if (categoryForm.value.image) {
    formData.append('image', categoryForm.value.image)
  }

  try {
    const res = await axios.post('http://127.0.0.1:8000/api/category/create', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    alert(res.data.message || 'Category added!')
    categoryForm.value = { name: '', description: '', image: null }
    categoryImagePreview.value = null
    showCategoryModal.value = false
    await fetchCategories()
  } catch (err) {
    console.error(err)
    alert(err.response?.data?.message || 'Failed to add category')
  }
}

const editCategory = cat => { console.log('Edit category:', cat) }
const deleteCategory = async id => {
  if (!confirm('Delete this category and all its products?')) return
  try {
    await axios.delete(`http://127.0.0.1:8000/api/category/delete/${id}`)
    await fetchCategories()
  } catch (err) {
    console.error('Delete failed', err)
  }
}

// =====================
// PRODUCT ACTIONS
// =====================
const addProduct = async () => {
  if (!productForm.value.name || !productForm.value.description) {
    return alert('Name and description required')
  }

  const formData = new FormData()
  formData.append('name', productForm.value.name)
  formData.append('description', productForm.value.description)
  formData.append('price', productForm.value.price)
  formData.append('stock', productForm.value.stock)
  formData.append('category_id', productForm.value.category_id)
  formData.append('status', productForm.value.status)

  if (productForm.value.image) {
    formData.append('image', productForm.value.image)
  }

  try {
    await axios.post(
      'http://127.0.0.1:8000/api/product/create',
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )

    // ✅ Reset form but KEEP modal open
    productForm.value = {
      name: '',
      description: '',
      price: null,
      stock: null,
      category_id: selectedCategory.value.id,
      status: 'in stock',
      image: null
    }

    productImagePreview.value = null

    // ✅ Refresh category + products
    await fetchCategories()

  } catch (err) {
    console.error(err)
    alert(err.response?.data?.message || 'Failed to add product')
  }
}


const editProduct = product => { console.log('Edit product:', product) }
const removeProduct = async (categoryId, productId) => {
  if (!confirm('Remove this product?')) return
  try {
    await axios.delete(`http://127.0.0.1:8000/api/product/delete/${productId}`)
    await fetchCategories()
  } catch (err) {
    console.error('Remove product failed', err)
  }
}
</script>