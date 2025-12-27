<template>
  <div
    class="w-screen h-screen bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center overflow-hidden"
  >
    <div
      class="w-full h-full max-h-screen bg-white shadow-2xl grid grid-cols-1 md:grid-cols-2 overflow-hidden"
    >
      <!-- LEFT PANEL -->
      <div
        class="hidden md:flex flex-col justify-between bg-gradient-to-br from-green-900 via-green-600 to-emerald-900 p-12 text-white"
      >
        <img src="/logo.png" class="w-24 scale-200" />

        <div>
          <h1 class="text-5xl font-bold leading-tight mb-6">
            Welcome<br />Back!
          </h1>
          <p class="text-white/80 text-lg max-w-sm">
            Login to continue managing your system with confidence and clarity.
          </p>
        </div>

        <p class="text-white/50 text-sm">© 2025 Your Company</p>
      </div>

      <!-- RIGHT FORM -->
      <div
        class="p-10 md:p-14 flex flex-col justify-center w-full h-full overflow-y-auto"
      >
        <img src="/logo.png" class="w-16 mb-6 md:hidden mx-auto" />

        <h2 class="text-3xl font-bold text-green-700 mb-2">Login</h2>
        <p class="text-gray-500 mb-8">Please enter your email and password</p>

        <form class="space-y-5" @submit.prevent="login">
          <input
            v-model="email"
            type="email"
            placeholder="Email address"
            required
            class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
          />

          <input
            v-model="password"
            type="password"
            placeholder="Password"
            required
            class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
          />

          <p v-if="errorMessage" class="text-red-500 text-sm">
            {{ errorMessage }}
          </p>

          <button
            :disabled="loading"
            class="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white py-3 rounded-xl font-semibold transition duration-200 shadow-md"
          >
            {{ loading ? "Logging in..." : "Login" }}
          </button>

          <p class="text-center text-gray-500 text-sm mt-4">
            Don’t have an account?
            <RouterLink
              to="/register"
              class="text-green-600 font-semibold hover:underline"
            >
              Register
            </RouterLink>
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";

const router = useRouter();

const email = ref("");
const password = ref("");
const loading = ref(false);
const errorMessage = ref("");
const login = async () => {
  loading.value = true;
  errorMessage.value = "";

  try {
    const response = await axios.post("http://127.0.0.1:8000/api/login", {
      email: email.value,
      password: password.value,
    });

    // ✅ fix here
    localStorage.setItem("userId", response.data.data.id);

    // ✅ reload so navbar updates
    window.location.href = "/";
  } catch (err) {
    if (err.response?.data?.message) {
      errorMessage.value = err.response.data.message;
    } else {
      errorMessage.value = "Login មិនជោគជ័យ សូមព្យាយាមម្ដងទៀត";
    }
  } finally {
    loading.value = false;
  }
};

</script>
