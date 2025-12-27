<template>
  <div class="min-h-screen bg-gradient-to-b from-white to-green-50/30">
    <!-- Breadcrumb -->
    <div class="bg-white border-b border-green-100">
      <div class="max-w-7xl mx-auto px-4 py-4">
        <div class="flex items-center space-x-2 text-sm text-green-700">
          <a href="/" class="hover:text-green-900">Home</a>
          <span>/</span>
          <a href="/categories" class="hover:text-green-900">Categories</a>
          <span>/</span>
          <span class="text-green-900 font-semibold">{{ categoryName }}</span>
        </div>
      </div>
    </div>

    <!-- Category Header -->
    

    <!-- Filters & Products -->
    <div class="max-w-7xl mx-auto px-4 py-12">
      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Sidebar Filters -->
        <aside class="lg:w-64 flex-shrink-0">
          <div class="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-green-100 sticky top-4">
            <h3 class="text-xl font-bold text-green-900 mb-6">Filters</h3>

            <!-- Price Range -->
            <div class="mb-6">
              <h4 class="font-semibold text-green-800 mb-3">Price Range</h4>
              <div class="space-y-2">
                <label class="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    v-model="priceFilter"
                    value="all"
                    class="mr-2 text-green-600"
                  />
                  <span class="text-green-700">All Prices</span>
                </label>
                <label class="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    v-model="priceFilter"
                    value="0-50"
                    class="mr-2 text-green-600"
                  />
                  <span class="text-green-700">Under $50</span>
                </label>
                <label class="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    v-model="priceFilter"
                    value="50-100"
                    class="mr-2 text-green-600"
                  />
                  <span class="text-green-700">$50 - $100</span>
                </label>
                <label class="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    v-model="priceFilter"
                    value="100-200"
                    class="mr-2 text-green-600"
                  />
                  <span class="text-green-700">$100 - $200</span>
                </label>
                <label class="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    v-model="priceFilter"
                    value="200+"
                    class="mr-2 text-green-600"
                  />
                  <span class="text-green-700">Over $200</span>
                </label>
              </div>
            </div>

            <!-- Sort By -->
            <div class="mb-6">
              <h4 class="font-semibold text-green-800 mb-3">Sort By</h4>
              <select
                v-model="sortBy"
                class="w-full px-4 py-2 rounded-lg border border-green-200 focus:border-green-500 outline-none bg-white"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest First</option>
              </select>
            </div>

            <!-- Rating Filter -->
            <div class="mb-6">
              <h4 class="font-semibold text-green-800 mb-3">Rating</h4>
              <div class="space-y-2">
                <label class="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    v-model="ratingFilter"
                    value="all"
                    class="mr-2 text-green-600"
                  />
                  <span class="text-green-700">All Ratings</span>
                </label>
                <label class="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    v-model="ratingFilter"
                    value="4"
                    class="mr-2 text-green-600"
                  />
                  <span class="text-green-700">4★ & above</span>
                </label>
                <label class="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    v-model="ratingFilter"
                    value="3"
                    class="mr-2 text-green-600"
                  />
                  <span class="text-green-700">3★ & above</span>
                </label>
              </div>
            </div>

            <!-- Clear Filters -->
            <button
              @click="clearFilters"
              class="w-full bg-green-100 hover:bg-green-200 text-green-700 px-4 py-2 rounded-lg font-semibold transition"
            >
              Clear Filters
            </button>
          </div>
        </aside>

        <!-- Products Grid -->
        <div class="flex-1">
          <!-- Search Bar -->
          <div class="mb-6">
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Search products..."
              class="w-full px-6 py-3 rounded-lg border border-green-200 focus:border-green-500 outline-none bg-white"
            />
          </div>

          <!-- Loading State -->
          <div v-if="loading" class="text-center py-12">
            <div class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-green-200 border-t-green-600"></div>
            <p class="text-green-700 mt-4">Loading products...</p>
          </div>

          <!-- No Products -->
          <div
            v-else-if="paginatedProducts.length === 0"
            class="text-center py-12 bg-white/60 backdrop-blur-sm rounded-xl border border-green-100"
          >
            <div class="text-6xl mb-4">📦</div>
            <h3 class="text-2xl font-semibold text-green-800 mb-2">
              No Products Found
            </h3>
            <p class="text-green-600 mb-6">
              Try adjusting your filters or search query
            </p>
            <button
              @click="clearFilters"
              class="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition"
            >
              Clear Filters
            </button>
          </div>

          <!-- Products Grid -->
          <div
            v-else
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <div
              v-for="product in paginatedProducts"
              :key="product.id"
              class="bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden hover:shadow-xl transition border border-green-100 group"
            >
              <div class="relative h-56 overflow-hidden">
                <img
                  :src="product.image"
                  :alt="product.name"
                  class="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div class="absolute inset-0 bg-amber-950/20"></div>
                
                <!-- Quick View Button -->
                <button
                  class="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition hover:bg-white"
                >
                  <svg class="w-5 h-5 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
              </div>

              <div class="p-4">
                <h3 class="font-semibold text-lg mb-2 text-green-900 line-clamp-2">
                  {{ product.name }}
                </h3>

                <div class="flex items-center mb-3">
                  <Star class="w-4 h-4 fill-green-500 text-green-500" />
                  <span class="ml-2 text-sm text-green-700">
                    {{ product.rating }}
                  </span>
                </div>

                <div class="flex items-center justify-between">
                  <span class="text-2xl font-bold text-green-600">
                    ${{ product.price }}
                  </span>
                  <button
                    @click="addToCart(product)"
                    class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition shadow-md hover:shadow-lg flex items-center space-x-2"
                  >
                    <ShoppingCart class="w-4 h-4" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Pagination -->
          <div v-if="totalPages > 1" class="mt-12 flex justify-center">
            <div class="flex items-center space-x-2">
              <button
                @click="currentPage--"
                :disabled="currentPage === 1"
                class="px-4 py-2 rounded-lg bg-white border border-green-200 text-green-700 hover:bg-green-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Previous
              </button>

              <button
                v-for="page in displayPages"
                :key="page"
                @click="currentPage = page"
                class="px-4 py-2 rounded-lg border transition"
                :class="
                  currentPage === page
                    ? 'bg-green-600 text-white border-green-600'
                    : 'bg-white border-green-200 text-green-700 hover:bg-green-50'
                "
              >
                {{ page }}
              </button>

              <button
                @click="currentPage++"
                :disabled="currentPage === totalPages"
                class="px-4 py-2 rounded-lg bg-white border border-green-200 text-green-700 hover:bg-green-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Related Categories -->
    <section class="max-w-7xl mx-auto px-4 py-16">
      <h2 class="text-3xl font-bold text-center mb-12 text-green-800">
        Explore Other Categories
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <a
          v-for="cat in otherCategories"
          :key="cat.id"
          :href="`/category/${cat.id}`"
          class="group cursor-pointer"
        >
          <div
            class="relative h-32 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition"
          >
            <img
              :src="imageUrl(cat.image)"
              class="w-full h-full object-cover group-hover:scale-110 transition duration-300"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-green-900/70 to-transparent group-hover:from-green-800/80 transition"
            ></div>
            <h3
              class="absolute bottom-2 left-2 text-white text-sm font-bold drop-shadow-lg"
            >
              {{ cat.name }}
            </h3>
          </div>
        </a>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import axios from "axios";
import { Star, ShoppingCart } from "lucide-vue-next";

// Props (if using router you can get this from route params)
const props = defineProps({
  categoryId: {
    type: [String, Number],
    default: null
  }
});

// Data
const products = ref([]);
const allProducts = ref([]);
const categories = ref([]);
const loading = ref(true);
const categoryName = ref("All Products");
const categoryImage = ref("https://via.placeholder.com/1200x400/22c55e/ffffff?text=Category");

// Filters
const searchQuery = ref("");
const priceFilter = ref("all");
const ratingFilter = ref("all");
const sortBy = ref("featured");
const currentPage = ref(1);
const itemsPerPage = 12;

// Fetch products by category
const fetchProducts = async () => {
  loading.value = true;
  try {
    const res = await axios.get(`http://127.0.0.1:8000/api/product/read`);
    allProducts.value = res.data.Message || [];
    
    // Filter by category if categoryId exists
    if (props.categoryId) {
      products.value = allProducts.value.filter(p => p.category_id == props.categoryId);
    } else {
      products.value = allProducts.value;
    }
  } catch (err) {
    console.error("Failed to fetch products:", err);
  } finally {
    loading.value = false;
  }
};

// Fetch categories
const fetchCategories = async () => {
  try {
    const res = await axios.get("http://127.0.0.1:8000/api/category/read");
    categories.value = res.data.data || [];
    
    // Find current category details
    if (props.categoryId) {
      const currentCat = categories.value.find(c => c.id == props.categoryId);
      if (currentCat) {
        categoryName.value = currentCat.name;
        categoryImage.value = imageUrl(currentCat.image);
      }
    }
  } catch (err) {
    console.error("Failed to fetch categories:", err);
  }
};

// Image URL helper
const imageUrl = (img) => {
  if (!img) {
    return "https://via.placeholder.com/400x300/22c55e/ffffff?text=No+Image";
  }
  return `http://127.0.0.1:8000/storage/${img}`;
};

// Computed: Filtered products (before pagination)
const filteredProducts = computed(() => {
  let result = [...products.value];

  // Search filter
  if (searchQuery.value) {
    result = result.filter(p =>
      p.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  }

  // Price filter
  if (priceFilter.value !== "all") {
    if (priceFilter.value === "200+") {
      result = result.filter(p => p.price >= 200);
    } else {
      const [min, max] = priceFilter.value.split("-").map(Number);
      result = result.filter(p => p.price >= min && p.price <= max);
    }
  }

  // Rating filter
  if (ratingFilter.value !== "all") {
    const minRating = Number(ratingFilter.value);
    result = result.filter(p => p.rating >= minRating);
  }

  // Sorting
  switch (sortBy.value) {
    case "price-low":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      result.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
      result.sort((a, b) => b.id - a.id);
      break;
  }

  return result;
});

// Computed: Total product count (before pagination)
const totalProductCount = computed(() => filteredProducts.value.length);

// Computed: Paginated products
const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return filteredProducts.value.slice(start, end);
});

// Computed: Total pages
const totalPages = computed(() => {
  return Math.ceil(filteredProducts.value.length / itemsPerPage);
});

// Computed: Display pages for pagination
const displayPages = computed(() => {
  const pages = [];
  const maxVisible = 5;
  let start = Math.max(1, currentPage.value - Math.floor(maxVisible / 2));
  let end = Math.min(totalPages.value, start + maxVisible - 1);
  
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1);
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  return pages;
});

// Computed: Other categories (excluding current)
const otherCategories = computed(() => {
  return categories.value.filter(c => c.id != props.categoryId).slice(0, 6);
});

// Clear filters
const clearFilters = () => {
  searchQuery.value = "";
  priceFilter.value = "all";
  ratingFilter.value = "all";
  sortBy.value = "featured";
  currentPage.value = 1;
};

// Add to cart
const addToCart = (product) => {
  alert(`Added ${product.name} to cart!`);
  // Implement your cart logic here
  // You can emit an event to parent component or use a store (Vuex/Pinia)
};

// Watch for filter changes - reset to page 1
watch([searchQuery, priceFilter, ratingFilter, sortBy], () => {
  currentPage.value = 1;
});

// Watch for category prop changes
watch(() => props.categoryId, () => {
  fetchProducts();
  fetchCategories();
  clearFilters();
});

// Lifecycle
onMounted(() => {
  fetchCategories();
  fetchProducts();
});
</script>

<style scoped>
/* Custom scrollbar for horizontal scroll if needed */
::-webkit-scrollbar {
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #22c55e;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #16a34a;
}

/* Line clamp utility */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>