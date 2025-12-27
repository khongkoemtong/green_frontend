<template>
  <div class="p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
    <!-- Header -->
    <div class="mb-8">
      <h2 class="text-3xl font-bold text-gray-800">Product Management</h2>
      <p class="text-gray-600 mt-1">Manage all products in your store</p>
    </div>
    <!-- Button to Open Modal -->
    <div class="mb-6">
      <button
        @click="showModal = true"
        class="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
      >
        Add New Product
      </button>
    </div>

    <!-- Modal -->
    <transition name="fade">
      <div
        v-if="showModal"
        class="fixed inset-0  flex items-center justify-center bg-black/50 bg-opacity-100 z-50 overflow-auto p-4"
      >
        <div
        
          class="bg-white myscroll  rounded-xl w-full max-w-lg max-h-[90vh] overflow-auto p-6 relative shadow-lg"
        >
          <h3 class="text-xl font-bold mb-4">Add New Product</h3>

          <form @submit.prevent="addProduct" class="space-y-4 myform">
            <div>
              <label class="block mb-1 font-semibold">Name</label>
              <input
                v-model="newProduct.name"
                type="text"
                required
                class="w-full px-4 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label class="block mb-1 font-semibold">Description</label>
              <textarea
                v-model="newProduct.description"
                required
                class="w-full px-4 py-2 border rounded-lg"
              ></textarea>
            </div>

            <div>
              <label class="block mb-1 font-semibold">Price</label>
              <input
                v-model.number="newProduct.price"
                type="number"
                step="0.01"
                required
                class="w-full px-4 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label class="block mb-1 font-semibold">Stock</label>
              <input
                v-model.number="newProduct.stock"
                type="number"
                required
                class="w-full px-4 py-2 border rounded-lg"
              />
            </div>

            <div>
              <select
                v-model="selectedCategory"
                class="border p-2 rounded w-full"
              >
                <option
                  v-for="mycategory in category"
                  :key="mycategory.id"
                  :value="mycategory.id"
                >
                  {{ mycategory.name }}
                </option>
              </select>
            </div>

            <div>
              <label class="block mb-1 font-semibold">Image</label>
              <input type="file" @change="handleImage" class="w-full" />
            </div>

            <div>
              <label class="block mb-1 font-semibold">Status</label>
              <select
                v-model="newProduct.status"
                class="w-full px-4 py-2 border rounded-lg"
              >
                <option value="in stock">in stock</option>
                <option value="out of stock">out of stock</option>
              </select>
            </div>

            <div class="flex justify-end gap-2 mt-4">
              <button
                type="button"
                @click="showModal = false"
                class="px-4 py-2 bg-gray-200 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                Add
              </button>
            </div>
          </form>
        </div>
      </div>
    </transition>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div class="bg-white rounded-xl p-6 shadow-lg border-2 border-green-500">
        <h3 class="text-green-600 text-sm">Total Products</h3>
        <p class="text-3xl font-bold">{{ totalProducts }}</p>
      </div>

      <div class="bg-white rounded-xl p-6 shadow-lg border-2 border-green-500">
        <h3 class="text-green-600 text-sm">In Stock</h3>
        <p class="text-3xl font-bold">{{ inStockProducts }}</p>
      </div>

      <div class="bg-white rounded-xl p-6 shadow-lg border-2 border-green-500">
        <h3 class="text-green-600 text-sm">Out of Stock</h3>
        <p class="text-3xl font-bold">{{ outOfStock }}</p>
      </div>

      <div class="bg-green-500 rounded-xl p-6 shadow-lg text-black">
        <h3 class="text-green-100 text-sm">Total Value</h3>
        <p class="text-3xl font-bold">${{ totalValue.toFixed(2) }}</p>
      </div>
    </div>

    <div class="flex gap-6">
      <!-- Product List -->
      <div class="flex-1">
        <div class="bg-white rounded-xl shadow-lg">
          <!-- Filters -->
          <div class="p-6 flex gap-4 border-b">
            <input
              v-model="searchTerm"
              placeholder="Search product..."
              class="flex-1 px-4 py-3 border rounded-lg"
            />

            <select v-model="statusFilter" class="px-4 py-3 border rounded-lg">
              <option>All</option>
              <option>in stock</option>
              <option>out of stock</option>
            </select>
          </div>

          <!-- Table -->
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b">
                <tr>
                  <th class="px-6 py-4 text-left">ID</th>
                  <th class="px-6 py-4 text-left">Product</th>
                  <th class="px-6 py-4 text-left">Price</th>
                  <th class="px-6 py-4 text-left">Stock</th>
                  <th class="px-6 py-4 text-left">Status</th>
                  <th class="px-6 py-4 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                <tr
                  v-for="product in filteredProducts"
                  :key="product.id"
                  class="hover:bg-gray-50 cursor-pointer"
                  @click="viewProduct(product.id)"
                >
                  <td class="px-6 py-4">#{{ product.id }}</td>
                  <td class="px-6 py-4 font-semibold">{{ product.name }}</td>
                  <td class="px-6 py-4 text-green-600 font-bold">
                    ${{ product.price.toFixed(2) }}
                  </td>
                  <td class="px-6 py-4">{{ product.stock }}</td>
                  <td class="px-6 py-4">
                    <span
                      class="px-3 py-1 rounded-full text-xs border"
                      :class="statusColor(product.status)"
                    >
                      {{ product.status }}
                    </span>
                  </td>
                  <td class="px-6 py-4">
                    <button
                      @click.stop="deleteProduct(product.id)"
                      class="px-3 py-2 bg-red-50 text-red-600 rounded-lg"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>

            <div v-if="filteredProducts.length === 0" class="text-center py-10">
              No products found
            </div>
          </div>
        </div>
      </div>

      <!-- Product Detail -->
      <div v-if="selectedProduct" class="w-96">
        <div class="bg-white rounded-xl shadow-lg sticky top-8">
          <div class="bg-green-500 p-6 text-white">
            <h3 class="text-xl font-bold">Product Detail</h3>
          </div>

          <div class="p-6 space-y-3">
            <p><b>Name:</b> {{ selectedProduct.name }}</p>
            <p><b>Price:</b> ${{ selectedProduct.price }}</p>
            <p><b>Stock:</b> {{ selectedProduct.stock }}</p>
            <p><b>Status:</b> {{ selectedProduct.status }}</p>
            <p><b>Description:</b> {{ selectedProduct.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from "axios";
import { ref, computed, onMounted } from "vue";

const products = ref([]);
const selectedProduct = ref(null);
const searchTerm = ref("");
const statusFilter = ref("All");

/* FETCH ALL PRODUCTS */
const fetchProducts = async () => {
  const res = await fetch("http://127.0.0.1:8000/api/product/read");
  const data = await res.json();

  // FIX price string -> number
  products.value = data.Message.map((p) => ({
    ...p,
    price: Number(p.price),
  }));
};
const category = ref([]);
const selectedCategory = ref(0)

const fetchcategory = async () => {
  const res = await axios.get("http://127.0.0.1:8000/api/category/read");
  category.value = res.data.data;
  console.log(category.value);

  if(category.value.length >0){
    selectedCategory.value=category.value[0].id
  }
};
fetchcategory();

/* VIEW PRODUCT DETAIL */
const viewProduct = async (id) => {
  const res = await fetch(`http://127.0.0.1:8000/api/product/show/${id}`);
  const data = await res.json();
  selectedProduct.value = data.Message;
};

/* DELETE PRODUCT */
const deleteProduct = async (id) => {
  if (!confirm("Delete this product?")) return;
  await fetch(`http://127.0.0.1:8000/api/product/delete/${id}`, {
    method: "DELETE",
  });
  fetchProducts();
  if (selectedProduct.value?.id === id) selectedProduct.value = null;
};

/* FILTER */
const filteredProducts = computed(() =>
  products.value.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      String(p.id).includes(searchTerm.value);

    const matchStatus =
      statusFilter.value === "All" || p.status === statusFilter.value;

    return matchSearch && matchStatus;
  })
);

/* STATS */
const totalProducts = computed(() => products.value.length);
const inStockProducts = computed(
  () => products.value.filter((p) => p.status === "in stock").length
);
const outOfStock = computed(
  () =>
    products.value.filter((p) => p.stock === 0 || p.status === "out of stock")
      .length
);
const totalValue = computed(() =>
  products.value.reduce((sum, p) => sum + p.price * p.stock, 0)
);

/* STATUS COLOR */
const statusColor = (status) => {
  if (status === "in stock") return "border-green-400 text-green-600";
  return "border-red-400 text-red-600";
};

onMounted(fetchProducts);

const showModal = ref(false);

// New Product
const newProduct = ref({
  name: "",
  description: "",
  price: 0,
  stock: 0,
  category_id: null,
  image: null, // file object
  status: "in stock",
});

// Handle image file
const handleImage = (e) => {
  newProduct.value.image = e.target.files[0]; // MUST be file
};


// Add Product Function with file upload
const addProduct = async () => {
  try {
    const formData = new FormData();
    formData.append("name", newProduct.value.name);
    formData.append("description", newProduct.value.description);
    formData.append("price", newProduct.value.price);
    formData.append("stock", newProduct.value.stock);
    formData.append("category_id", newProduct.value.category_id);
    formData.append("status", newProduct.value.status);
    if (newProduct.value.image)
      formData.append("image", newProduct.value.image);

    const res = await fetch("http://127.0.0.1:8000/api/product/create", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (data.data) {
      alert("Product added successfully!");
      fetchProducts(); // refresh product list
      showModal.value = false;
      newProduct.value = {
        name: "",
        description: "",
        price: 0,
        stock: 0,
        category_id: null,
        image: null,
        status: "in stock",
      };
    } else {
      alert("Failed to add product");
    }
  } catch (err) {
    console.error(err);
    alert("Error adding product");
  }
};
</script>
<style>
.myscroll::-webkit-scrollbar {
  display: none;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>



