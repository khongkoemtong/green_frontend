<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Main Container -->
    <div class="flex">
      <!-- Sidebar -->
      <div class="w-72 bg-white p-4 shadow-sm">
        <div
          v-for="(category, index) in categories"
          :key="index"
          class="flex items-center justify-between py-3 px-3 hover:bg-gray-50 cursor-pointer rounded-lg mb-1"
        >
          <div class="flex items-center gap-3">
            <component :is="category.icon" class="w-5 h-5 text-gray-700" />
            <span class="text-gray-800 font-medium">{{ category.name }}</span>
          </div>
          <ChevronRight class="w-5 h-5 text-gray-400" />
        </div>
      </div>

      <!-- Main Content -->
      <div class="flex-1 p-6">
        <!-- Top Section with Cards -->
        <div class="grid grid-cols-3 gap-4 mb-6">
          <!-- Browsing History -->
          <div class="bg-white h-90 rounded-lg mt-20 shadow-sm p-4"
            >
            <h3 class="font-semibold text-lg mb-3">cagegory</h3>
            <div class="relative h-[90%] overflow-hidden rounded-lg">
              <div
                class="transition-transform duration-500 flex"
                :style="{ transform: `translateX(-${browsingIndex * 100}%)` }"
              >
                <div
                
                  class="min-w-full"
                  v-for="(item, index) in browsingHistory"
                  :key="index"
                >
                  <img
                    :src="item.image"
                    alt="Product"
                    class="w-full h-full object-top"
                  />
                  <div
                    class="absolute bottom-2 left-2 bg-white px-2 py-1 rounded"
                  >
                    
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Women's Sleepwear -->
          <div class="grid grid-cols-1 gap-4">
            <!-- Women's Sleepwear Carousel -->
            <div class="bg-white rounded-lg shadow-sm p-4">
              <h3 class="font-semibold text-lg mb-3">Keep looking for</h3>
              <p class="text-sm text-gray-600 mb-3">Women's Sleepwear</p>
              <div class="overflow-hidden relative">
                <div
                  class="flex transition-transform duration-500"
                  :style="{ transform: `translateX(-${sleepwearIndex * 50}%)` }"
                >
                  <div
                    v-for="(item, index) in womenSleepwear"
                    :key="index"
                    class="min-w-1/2 p-1"
                  >
                    <img
                      :src="item.image"
                      alt="Product"
                      class="w-full h-30 object-cover rounded"
                    />
                    <div class="bg-white px-1 text-xs rounded mt-1 text-center">
                      KHR {{ item.price }}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- LCL Express Carousel -->
            <div class="bg-white rounded-lg shadow-sm p-4">
              <h3 class="font-semibold text-lg mb-3">Keep looking for</h3>
              <p class="text-sm text-gray-600 mb-3">LCL+Express</p>
              <div class="overflow-hidden relative">
                <div
                  class="flex transition-transform duration-500"
                  :style="{ transform: `translateX(-${lclIndex * 50}%)` }"
                >
                  <div
                    v-for="(item, index) in lclExpress"
                    :key="index"
                    class="min-w-1/2 p-1"
                  >
                    <img
                      :src="item.image"
                      alt="Product"
                      class="w-full h-24 object-cover rounded"
                    />
                    <div class="bg-white px-1 text-xs rounded mt-1 text-center">
                      KHR {{ item.price }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Carousel -->
         <div class="bg-gradient-to-br from-purple-200 to-purple-400 rounded-lg shadow-sm p-6 relative overflow-hidden">
  <div class="relative z-10">
    <h3 class="text-2xl font-bold text-purple-900 mb-4">
      {{ carouselItems[activeCarousel].text }}
    </h3>
    
    <!-- Main Image Full Width -->
    <img
      :src="carouselItems[activeCarousel].mainImage"
      alt="Product"
      class="w-full h-64 md:h-80 object-cover rounded-lg mb-4"
    />

    <!-- Sub Images -->
    <div class="flex gap-2">
      <img
        v-for="(img, index) in carouselItems[activeCarousel].subImages"
        :key="index"
        :src="img"
        alt="Item"
        class="w-1/2 h-32 object-cover rounded-lg"
      />
    </div>

    <button
      class="bg-purple-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-purple-700 mt-4"
    >
      View more
    </button>

    <!-- Indicators -->
    <div class="flex gap-2 mt-4 justify-center">
      <div
        v-for="(item, i) in carouselItems.length"
        :key="i"
        :class="['w-2 h-2 rounded-full', i === activeCarousel ? 'bg-purple-900' : 'bg-purple-300']"
      />
    </div>
  </div>
</div>


        </div>

        <!-- Savings Booster Section -->
        <div class="bg-gradient-to-r from-pink-100 to-pink-50 rounded-lg p-8">
          <div class="mb-6">
            <span
              class="bg-pink-200 text-pink-800 px-3 py-1 rounded text-sm font-semibold"
            >
              Savings Booster
            </span>
            <h2 class="text-4xl font-bold mt-4">First order,</h2>
            <h2 class="text-4xl font-bold">
              <span class="text-red-500">FREE</span> shipping
            </h2>
            <button
              class="bg-red-500 text-white px-6 py-3 rounded-full font-semibold mt-4 hover:bg-red-600"
            >
              Explore now
            </button>
          </div>

          <div class="grid grid-cols-6 gap-4">
            <div
              v-for="(product, index) in savingsProducts"
              :key="index"
              class="bg-white rounded-lg overflow-hidden shadow-sm"
            >
              <img
                :src="product.image"
                alt="Product"
                class="w-full h-40 object-cover"
              />
              <div class="p-3">
                <p class="font-semibold text-sm">KHR {{ product.price }}</p>
                <p class="text-xs text-gray-600">MOQ: {{ product.moq }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import {
  ChevronRight,
  Star,
  Shirt,
  Headphones,
  Dumbbell,
  Sparkles,
  Watch,
} from "lucide-vue-next";

const activeCarousel = ref(0);

const categories = [
  { icon: Star, name: "Categories for you" },
  { icon: Shirt, name: "Apparel & Accessories" },
  { icon: Headphones, name: "Consumer Electronics" },
  { icon: Dumbbell, name: "Sports & Entertainment" },
  { icon: Sparkles, name: "Beauty" },
  { icon: Watch, name: "Jewelry, Eyewear & Watches" },
];



onMounted(() => {
  // Auto-slide Women's Sleepwear
  sleepwearInterval = setInterval(() => {
    sleepwearIndex.value++;
    if (sleepwearIndex.value > womenSleepwear.length - 2)
      sleepwearIndex.value = 0;
  }, 2000);

  // Auto-slide LCL Express
  lclInterval = setInterval(() => {
    lclIndex.value++;
    if (lclIndex.value > lclExpress.length - 2) lclIndex.value = 0;
  }, 2500);
});

onUnmounted(() => {
  clearInterval(sleepwearInterval);
  clearInterval(lclInterval);
});
import { onMounted, onUnmounted } from "vue";
import axios from "axios";

const womenSleepwear = [
  {
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400",
    price: "42,476.42",
  },
  {
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400",
    price: "4,367.86",
  },
  {
    image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400",
    price: "6,331.24",
  },
  {
    image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=400",
    price: "24,015.32",
  },
];

const lclExpress = [
  {
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400",
    price: "2,004.51",
  },
  {
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400",
    price: "3,962.18",
  },
];


// Slide indexes
const sleepwearIndex = ref(0);
const lclIndex = ref(0);

let sleepwearInterval, lclInterval;

onMounted(() => {
  // Auto-slide Women's Sleepwear
  sleepwearInterval = setInterval(() => {
    sleepwearIndex.value++;
    if (sleepwearIndex.value > womenSleepwear.length - 2)
      sleepwearIndex.value = 0;
  }, 2000);

  // Auto-slide LCL Express
  lclInterval = setInterval(() => {
    lclIndex.value++;
    if (lclIndex.value > lclExpress.length - 2) lclIndex.value = 0;
  }, 2500);
});

onUnmounted(() => {
  clearInterval(sleepwearInterval);
  clearInterval(lclInterval);
});

const savingsProducts = [
  {
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
    price: "38,789.79",
    moq: "2",
  },
  {
    image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=400",
    price: "19,595.26",
    moq: "1",
  },
  {
    image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=400",
    price: "12,742.93",
    moq: "2",
  },
  {
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400",
    price: "42,476.42",
    moq: "2",
  },
  {
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400",
    price: "4,367.86",
    moq: "2",
  },
  {
    image: "https://images.unsplash.com/photo-1583003806039-458f0803915f?w=400",
    price: "15,628.12",
    moq: "2",
  },
];

const browsingIndex = ref(0);
let browsingInterval;

onMounted(() => {
  browsingInterval = setInterval(() => {
    browsingIndex.value++;
    if (browsingIndex.value >= browsingHistory.length) browsingIndex.value = 0;
  }, 2500);
});

onUnmounted(() => {
  clearInterval(browsingInterval);
});

const carouselItems = [
  {
    text: "Dispatch in 5 days",
    mainImage: "https://images.unsplash.com/photo-1596704017254-9b121068ec31?w=200",
    subImages: [
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=200"
    ]
  },
  {
    text: "Fast Shipping",
    mainImage: "https://images.unsplash.com/photo-1596704017254-9b121068ec31?w=200",
    subImages: [
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=200"
    ]
  },
  {
    text: "New Arrivals",
    mainImage: "https://images.unsplash.com/photo-1596704017254-9b121068ec31?w=200",
    subImages: [
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=200"
    ]
  }
]


let intervalId

onMounted(() => {
  intervalId = setInterval(() => {
    activeCarousel.value++
    if (activeCarousel.value >= carouselItems.length) activeCarousel.value = 0
  }, 3000) // auto-slide every 3s
})

onUnmounted(() => {
  clearInterval(intervalId)
})

//  fetch api in this block
const browsingHistory = ref([]) 
 
const CategoryFetch = async()=>{
  const res = await axios.get('http://127.0.0.1:8000/api/category/read')
  browsingHistory.value= res.data.data
  console.log(browsingHistory.value)
  browsingHistory.value = res.data.data.map(item => ({
  ...item,
  image: `http://127.0.0.1:8000/storage/${item.image}`
}));
  
}



CategoryFetch()
</script>
