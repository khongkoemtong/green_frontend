<template>
  <nav
    class="bg-white/60 backdrop-blur-md rounded-3xl mx-5 shadow-md sticky top-3 z-50 border border-green-100"
  >
    <div class="max-w-7xl mx-auto px-6 py-6">
      <div class="flex items-center justify-between">

        <!-- LEFT : LOGO -->
        <RouterLink to="/" class="hidden md:flex items-center gap-4">
          <img src="/logo.png" class="scale-200" width="45" alt="logo" />
          <h1 class="text-2xl font-bold text-green-700">Medusa</h1>
        </RouterLink>

        <!-- CENTER : MAIN MENU -->
        <div class="hidden md:flex items-center gap-8">
         <router-link to="/product">
           <button
            class="font-medium text-gray-700 hover:text-green-700 transition"
          >
            Product
          </button>
         </router-link>
          <button
            class="font-medium text-gray-700 hover:text-green-700 transition"
          >
            About us
          </button>
          <button
            class="font-medium text-gray-700 hover:text-green-700 transition"
          >
            Contact us
          </button>
        </div>

        <!-- RIGHT -->
        <div class="flex items-center gap-6">

          <!-- CATEGORIES DROPDOWN -->
          <div class="relative group hidden md:block">
            <button
              class="font-medium text-gray-700 hover:text-green-700 transition"
            >
              Categories
            </button>

            <div
              class="absolute left-0 mt-3 w-48 bg-white rounded-xl shadow-lg
                     opacity-0 invisible translate-y-2
                     group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
                     transition-all duration-200"
            >
              <a
                v-for="mycategory in categories"
                :key="mycategory.id"
                href="#"
                class="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg mx-2 my-1 transition"
              >
                {{ mycategory.name }}
              </a>
            </div>
          </div>

          <!-- AUTH -->
          <template v-if="!isLoggedIn">
            <router-link to="/login">
              <button
                class="flex items-center gap-2 px-4 py-2 rounded-full
                       border border-green-600 text-green-700
                       hover:bg-green-600 hover:text-white transition"
              >
                <User class="w-5 h-5" />
                <span class="hidden md:block font-medium">Login</span>
              </button>
            </router-link>
          </template>

          <template v-else>
            <router-link to="/profile">
              <button
                class="flex items-center gap-2 px-4 py-2 rounded-full
                       bg-green-600 text-white hover:bg-green-700 transition"
              >
                <User class="w-5 h-5" />
                <span class="hidden md:block font-medium">Account</span>
              </button>
            </router-link>
          </template>

        </div>
      </div>
    </div>
  </nav>
</template>


<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { User } from "lucide-vue-next";
import axios from "axios";

const router = useRouter();
const isLoggedIn = ref(false);
const categories = ref([]);

onMounted(() => {
  const userId = localStorage.getItem("userId"); 
  isLoggedIn.value = !!userId;

  fetchCategories();
});



const fetchCategories = async () => {
  try {
    const res = await axios.get("http://127.0.0.1:8000/api/category/read");
    categories.value = res.data.data;
  } catch (err) {
    console.log(err);
  }
};
</script>
