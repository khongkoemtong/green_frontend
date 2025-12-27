<template>
  <div class="p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
    <!-- HEADER -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h2 class="text-3xl font-bold text-gray-800">Deal Management</h2>
        <p class="text-gray-600 mt-1">
          Create deals and select discounted products
        </p>
      </div>

      <button
        @click="showCreateForm = true"
        class="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
      >
        <Plus class="w-5 h-5" /> Add Deal
      </button>
    </div>

    <div class="flex gap-6">
      <!-- DEAL SIDEBAR -->
      <div class="w-80">
        <div class="bg-white rounded-xl shadow border overflow-hidden">
          <div class="bg-green-600 p-4">
            <h3 class="text-white font-bold">Deals</h3>
          </div>

          <div
            v-for="deal in deals"
            :key="deal.id"
            @click="selectDeal(deal)"
            class="p-4 border-b cursor-pointer hover:bg-green-50"
            :class="
              selectedDeal?.id === deal.id
                ? 'bg-green-50 border-l-4 border-green-500'
                : ''
            "
          >
            <h4 class="font-semibold">{{ deal.title }}</h4>
            <p class="text-sm text-gray-500">{{ deal.discount }}% OFF</p>
          </div>
        </div>
      </div>

      <!-- PRODUCTS AREA -->
      <div class="flex-1">
        <!-- SELECTED DEAL -->
        <div
          v-if="selectedDeal"
          class="bg-white rounded-xl shadow border overflow-hidden"
        >
          <div class="bg-green-600 p-6">
            <h3 class="text-white text-2xl font-bold">
              {{ selectedDeal.title }}
            </h3>
            <p class="text-green-100">Discount: {{ selectedDeal.discount }}%</p>
          </div>

          <!-- PRODUCTS GRID -->
          <div class="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              v-for="product in products"
              :key="product.id"
              class="border rounded-xl p-4 relative hover:border-green-500"
            >
              <input
                type="checkbox"
                class="absolute top-3 right-3"
                v-model="selectedProducts"
                :value="product.id"
              />

              <span
                v-if="selectedProducts.includes(product.id)"
                class="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded"
              >
                {{ selectedDeal.discount }}% OFF
              </span>

              <img
                :src="product.image"
                class="h-40 w-full object-cover rounded"
              />

              <h4 class="font-bold mt-3">{{ product.name }}</h4>

              <div class="flex justify-between mt-2">
                <span class="line-through text-gray-400">
                  ${{ product.price }}
                </span>
                <span class="text-green-600 font-bold">
                  ${{ discountedPrice(product.price) }}
                </span>
              </div>
            </div>
          </div>

          <!-- SAVE -->
          <div class="p-6 border-t text-right">
            <button
              @click="saveDealProducts"
              class="px-6 py-3 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Save Deal Products
            </button>
          </div>
        </div>

        <!-- EMPTY -->
        <div v-else class="bg-white rounded-xl shadow p-16 text-center">
          <FolderOpen class="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 class="font-bold text-xl">Select a Deal</h3>
          <p class="text-gray-500">Choose a deal to assign products</p>
        </div>
      </div>
    </div>

    <!-- CREATE DEAL MODAL -->
    <div
      v-if="showCreateForm"
      class="fixed inset-0 bg-black/40 flex items-center justify-center"
    >
      <div class="bg-white p-6 rounded-xl w-96">
        <h3 class="text-lg font-bold mb-4">Create Deal</h3>

        <input
          v-model="dealForm.title"
          placeholder="Title"
          class="border w-full p-2 mb-2"
        />

        <textarea
          v-model="dealForm.discription"
          placeholder="Description"
          class="border w-full p-2 mb-2"
        ></textarea>

        <input
          v-model="dealForm.discount"
          type="number"
          placeholder="Discount %"
          class="border w-full p-2 mb-2"
        />

        <input type="file" @change="handleImage" class="mb-3" />

        <div class="flex justify-end gap-2">
          <button @click="showCreateForm = false">Cancel</button>
          <button
            @click="createDeal"
            class="bg-green-500 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { Plus, FolderOpen } from "lucide-vue-next";

/* STATE */
const deals = ref([]);
const products = ref([]);
const selectedDeal = ref(null);
const selectedProducts = ref([]);

/* CREATE DEAL */
const showCreateForm = ref(false);
const dealForm = ref({
  title: "",
  discription: "",
  discount: "",
  image: null,
});

/* FETCH */
const fetchDeals = async () => {
  const res = await axios.get("http://127.0.0.1:8000/api/spacial");
  deals.value = res.data;
};

const fetchProducts = async () => {
  const res = await axios.get("http://127.0.0.1:8000/api/product/read");
  products.value = res.data.Message;
};

/* ACTIONS */
const selectDeal = (deal) => {
  selectedDeal.value = deal;
  selectedProducts.value = [];
};

const handleImage = (e) => {
  dealForm.value.image = e.target.files[0];
};
const createDeal = async () => {
  try {
    const fd = new FormData();
    fd.append("title", dealForm.value.title);
    fd.append("discription", dealForm.value.discription);
    fd.append("discount", dealForm.value.discount);

    if (dealForm.value.image) {
      fd.append("image", dealForm.value.image);
    }

    const res = await axios.post("http://127.0.0.1:8000/api/spacial", fd);

    // ✅ reset form (IMPORTANT)
    dealForm.value = {
      title: "",
      discription: "",
      discount: "",
      image: null,
    };

    showCreateForm.value = false;

    // ✅ refresh sidebar
    await fetchDeals();

    alert("Deal created successfully");
  } catch (err) {
    console.error(err);
    alert("Create deal failed (check backend validation)");
  }
};

const saveDealProducts = async () => {
  if (!selectedDeal.value) {
    alert("No deal selected");
    return;
  }

  try {
    const res = await axios.put(
      `http://127.0.0.1:8000/api/spacial/${selectedDeal.value.id}`,
      {
        products: selectedProducts.value,
      }
    );

    console.log("SUCCESS:", res.data);
    alert("Products saved to deal successfully");
  } catch (err) {
    console.error("ERROR:", err.response?.data || err);
    alert("Save failed – check console");
  }
};

/* HELPERS */
const imageUrl = (img) =>
  img
    ? `http://127.0.0.1:8000/uploads/${img}`
    : "https://via.placeholder.com/300";

const discountedPrice = (price) =>
  selectedDeal.value
    ? (price - (price * selectedDeal.value.discount) / 100).toFixed(2)
    : price;

onMounted(() => {
  fetchDeals();
  fetchProducts();
});
</script>
