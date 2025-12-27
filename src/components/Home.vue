<template>
  <div class="min-h-screen bg-white">
    <!-- Navbar -->

    <!-- Hero Slider -->
    <section class="relative h-96 md:h-[500px] mt-[30px] overflow-hidden">
      <div
        v-for="(slide, index) in heroSlides"
        :key="index"
        class="absolute inset-0 transition-opacity duration-500"
        :class="index === currentSlide ? 'opacity-100' : 'opacity-0'"
      >
        <img
          :src="imageUrl(slide.image)"
          :alt="slide.text"
          class="w-full h-full object-cover"
        />

        <div
          class="absolute inset-0 bg-gradient-to-b from-green-900/60 to-green-700/40 backdrop-blur-[2px] flex items-center justify-center"
        >
          <div
            class="text-center text-white backdrop-blur-sm bg-white/10 p-12 rounded-3xl border border-white/20"
          >
            <h2 class="text-5xl md:text-7xl font-bold mb-4 drop-shadow-lg">
              {{ slide.title }}
            </h2>
            <p class="text-xl md:text-2xl mb-8 drop-shadow-md">
              {{ slide.discription }}
            </p>

            <button
              class="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition shadow-lg hover:shadow-xl"
            >
              Shop Now
            </button>
          </div>
        </div>
      </div>

      <button
        @click="prevSlide"
        class="absolute left-4 top-1/2 -translate-y-1/2 bg-white/70 backdrop-blur-md hover:bg-white/90 p-2 rounded-full border border-green-200"
      >
        <ChevronLeft class="w-6 h-6 text-green-700" />
      </button>

      <button
        @click="nextSlide"
        class="absolute right-4 top-1/2 -translate-y-1/2 bg-white/70 backdrop-blur-md hover:bg-white/90 p-2 rounded-full border border-green-200"
      >
        <ChevronRight class="w-6 h-6 text-green-700" />
      </button>
    </section>

    <!-- Categories -->
    <section class="max-w-7xl mx-auto px-4 py-16">
      <h2 class="text-3xl font-bold text-center mb-12 text-green-800">
        Shop by Category
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div
          v-for="(cat, index) in categories"
          :key="index"
          class="group cursor-pointer"
        >
          <div
            class="relative h-48 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition"
          >
            <img
              :src="imageUrl(cat.image)"
              class="w-full h-full object-cover group-hover:-scale-[1000px] transition duration-300"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-green-900/70 to-transparent group-hover:from-green-800/80 transition backdrop-blur-[1px]"
            ></div>
            <h3
              class="absolute bottom-4 left-4 text-white text-xl font-bold drop-shadow-lg"
            >
              {{ cat.name }}
            </h3>
          </div>
        </div>
      </div>
    </section>

    <!-- Products -->
    <section
      class="max-w-7xl mx-auto px-4 py-16 bg-gradient-to-b from-green-50/30 to-white"
    >
      <h2 class="text-3xl font-bold text-center mb-12 text-green-800">
        Best Sellers
      </h2>

      <div
        class="flex gap-6 overflow-x-auto  myscroll  "
      >
        <div
          v-for="product in products"
          :key="product.id"
          class="flex-none  w-64 bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden hover:shadow-xl transition border border-green-100"
        >
         <div class="relative w-full h-48 overflow-hidden">
  <img
    :src="product.image"
    :alt="product.name"
    class="w-full h-full object-cover"
  />

  <!-- Green overlay -->
  <div class="absolute inset-0 bg-amber-950/20"></div>
</div>

          <div class="p-4">
            <h3 class="font-semibold text-lg mb-2 text-green-900">
              {{ product.name }}
            </h3>

            <div class="flex items-center mb-2">
              <Star class="w-4 h-4 fill-green-500 text-green-500" />
              <span class="ml-1 text-sm text-green-700">{{
                product.rating
              }}</span>
            </div>

            <div class="flex items-center justify-between">
              <span class="text-2xl font-bold text-green-600"
                >${{ product.price }}</span
              >
              <button
                class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition shadow-md hover:shadow-lg"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Deals -->
    <section class="max-w-7xl mx-auto px-4 py-16">
      <h2 class="text-3xl font-bold text-center mb-12 text-green-800">
        Special Deals
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="(deal, index) in deals"
          :key="index"
          class="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-8 text-white text-center hover:scale-105 transition cursor-pointer shadow-lg hover:shadow-2xl backdrop-blur-sm border border-green-400/30"
        >
          <h3 class="text-3xl font-bold mb-2 drop-shadow-md">
            {{ deal.title }}
          </h3>
          <p class="text-xl mb-4 drop-shadow-sm">{{ deal.subtitle }}</p>

          <button
            class="bg-white text-green-700 px-6 py-2 rounded-lg font-semibold hover:bg-green-50 transition shadow-md"
          >
            Shop Now
          </button>
        </div>
      </div>
    </section>

    <!-- Trust Section -->
    <section class="bg-gradient-to-b from-white to-green-50/40 py-16">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-12 text-green-800">
          Why Choose Us
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div
            v-for="(feature, index) in features"
            :key="index"
            class="text-center bg-white/60 backdrop-blur-md p-6 rounded-xl border border-green-100 hover:shadow-lg transition"
          >
            <div
              class="inline-block p-4 bg-green-100/70 backdrop-blur-sm rounded-full mb-4 border border-green-200"
            >
              <component :is="feature.icon" class="w-8 h-8 text-green-600" />
            </div>

            <h3 class="font-semibold text-lg mb-2 text-green-800">
              {{ feature.title }}
            </h3>
            <p class="text-green-700">{{ feature.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="relative py-16 overflow-hidden">
      <div
        class="absolute inset-0 bg-gradient-to-r from-green-600 to-green-500"
      ></div>
      <div class="absolute inset-0 backdrop-blur-3xl opacity-30"></div>

      <div class="relative max-w-3xl mx-auto px-4 text-center">
        <h2 class="text-3xl font-bold text-white mb-4 drop-shadow-lg">
          Get Updates & Discounts
        </h2>
        <p class="text-green-50 mb-8 drop-shadow-md">
          Subscribe to our newsletter
        </p>

        <div class="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            v-model="email"
            placeholder="Enter your email"
            class="flex-1 px-6 py-3 rounded-lg outline-none bg-white/90 backdrop-blur-sm border border-green-300 focus:border-green-500"
          />

          <button
            class="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition shadow-lg"
          >
            Subscribe
          </button>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer
      class="bg-gradient-to-b from-green-900 to-green-950 text-green-100 py-12"
    >
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 class="text-white text-xl font-bold mb-4">ShopHub</h3>
            <p class="text-sm">Your trusted online shopping destination.</p>
          </div>

          <div>
            <h4 class="text-white font-semibold mb-4">About Us</h4>
            <ul class="space-y-2 text-sm">
              <li><a href="#">Our Story</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-white font-semibold mb-4">Contact</h4>
            <ul class="space-y-2 text-sm">
              <li>Email: support@shophub.com</li>
              <li>Phone: +1 234 567 890</li>
              <li>Address: 123 Shop Street</li>
            </ul>
          </div>

          <div>
            <h4 class="text-white font-semibold mb-4">Policies</h4>
            <ul class="space-y-2 text-sm">
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Return Policy</a></li>
            </ul>
          </div>
        </div>

        <div
          class="border-t bg-gradient-to-b from-green-900/60 to-green-700/40 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p class="text-sm">© 2024 ShopHub. All rights reserved.</p>

          <div class="flex space-x-6 mt-4 md:mt-0">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import axios from "axios";
import { ChevronLeft, ChevronRight, Star, Truck, Shield, Award, Headphones } from "lucide-vue-next";

const email = ref("");
const currentSlide = ref(0);

const heroSlides = ref([]);
const categories = ref([]);
const products = ref([]);
const deals = ref([])

// const deals = [
//   { title: "Flash Sale", subtitle: "Up to 70% off" },
//   { title: "Buy 1 Get 1", subtitle: "Selected items" },
//   { title: "Limited Time", subtitle: "Extra 20% off" },
// ];

const features = [
  { icon: Truck, title: "Fast Delivery", text: "Free shipping on orders over $50" },
  { icon: Shield, title: "Secure Checkout", text: "100% secure payment" },
  { icon: Award, title: "Quality Guarantee", text: "Premium quality products" },
  { icon: Headphones, title: "24/7 Support", text: "Always here to help" },
];

let slideInterval;

// Fetch hero slides
const fetchSpacial = async () => {
  try {
    const res = await axios.get("http://127.0.0.1:8000/api/spacial");
    heroSlides.value = res.data; // your API returns array directly
    deals.value = res.data

    if (heroSlides.value.length > 0) {
      slideInterval = setInterval(nextSlide, 3000);
    }
  } catch (err) {
    console.error("Failed to fetch hero slides:", err);
  }
};

// Fetch categories
const fetchCategories = async () => {
  try {
    const res = await axios.get("http://127.0.0.1:8000/api/category/read");
    categories.value = res.data.data;
  } catch (err) {
    console.error("Failed to fetch categories:", err);
  }
};

// Fetch products
const fetchProducts = async () => {
  try {
    const res = await axios.get("http://127.0.0.1:8000/api/product/read");
    products.value = res.data.Message || [];
  } catch (err) {
    console.error("Failed to fetch products:", err);
  }
};

const imageUrl = (img) => {
  if (!img) {
    return "https://via.placeholder.com/400x300/22c55e/ffffff?text=No+Image";
  }
  return `http://127.0.0.1:8000/storage/${img}`;
};

// Slide functions
function nextSlide() {
  if (heroSlides.value.length === 0) return;
  currentSlide.value = (currentSlide.value + 1) % heroSlides.value.length;
}
function prevSlide() {
  if (heroSlides.value.length === 0) return;
  currentSlide.value = (currentSlide.value - 1 + heroSlides.value.length) % heroSlides.value.length;
}

// Lifecycle hooks
onMounted(() => {
  fetchSpacial();
  fetchCategories();
  fetchProducts();
});

onBeforeUnmount(() => {
  clearInterval(slideInterval);
});
</script>

<style>
  .myscroll::-webkit-scrollbar{
    display: none;
  }
</style>

