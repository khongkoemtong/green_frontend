<template>
  <div class=" bg-gradient-to-br from-green-100 to-green-200
              flex items-center justify-center ">

    <!-- CARD -->
    <div
      class="w-full  bg-white  shadow-2xl
             grid grid-cols-1 md:grid-cols-2 overflow-hidden"
    >

      <!-- LEFT PANEL -->
      <div
        class="hidden md:flex flex-col justify-center items-start
              bg-gradient-to-br from-green-900 via-green-600 to-emerald-900
               p-12 text-white"
      >
        <img src="/logo.png" class="w-20 mb-20 scale-300" />

        <h1 class="text-5xl font-bold leading-tight mb-5">
          Join with <br /> us!
        </h1>

        <p class="text-white/80 text-lg max-w-sm">
          Create your account and start your journey with us today.
        </p>
      </div>

      <!-- RIGHT FORM -->
      <div class="p-10 md:p-12 h-[100vh] overflow-y-auto">

        <h2 class="text-3xl font-bold text-green-700 mb-2">
          Create Account
        </h2>

        <p class="text-gray-500 mb-8">
          Please fill in all required information
        </p>

        <form class="space-y-5" @submit.prevent="register">

          <!-- NAME -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input v-model="firstName" type="text" placeholder="First Name"  class="w-full px-4 py-3 rounded-xl border border-gray-300
         focus:outline-none focus:ring-2 focus:ring-green-500
         focus:border-green-500 transition" />
            <input v-model="lastName" type="text" placeholder="Last Name"  class="w-full px-4 py-3 rounded-xl border border-gray-300
         focus:outline-none focus:ring-2 focus:ring-green-500
         focus:border-green-500 transition" />
          </div>

          <!-- GENDER -->
          <select v-model="gender"  class="w-full px-4 py-3 rounded-xl border border-gray-300
         focus:outline-none focus:ring-2 focus:ring-green-500
         focus:border-green-500 transition">
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>

          <!-- EMAIL -->
          <input
            v-model="email"
            type="email"
            placeholder="Email Address"
            class="w-full px-4 py-3 rounded-xl border border-gray-300
         focus:outline-none focus:ring-2 focus:ring-green-500
         focus:border-green-500 transition"
          />

          <!-- PASSWORD -->
         <div class="relative">
  <input
    :type="showPassword ? 'text' : 'password'"
    v-model="password"
    placeholder="Password"
    class="w-full px-4 py-3 rounded-xl border border-gray-300
           focus:outline-none focus:ring-2 focus:ring-green-500
           focus:border-green-500 transition"
  />
  <span 
    @click="showPassword = !showPassword" 
    class="absolute right-3 top-3 cursor-pointer text-gray-500"
  >
    {{ showPassword ? 'Hide' : 'Show' }}
  </span>
</div>

<!-- CONFIRM PASSWORD -->
<div class="relative">
  <input
    :type="showConfirmPassword ? 'text' : 'password'"
    v-model="confirmPassword"
    placeholder="Confirm Password"
    class="w-full px-4 py-3 rounded-xl border border-gray-300
           focus:outline-none focus:ring-2 focus:ring-green-500
           focus:border-green-500 transition"
  />
  <span 
    @click="showConfirmPassword = !showConfirmPassword" 
    class="absolute right-3 top-3 cursor-pointer text-gray-500"
  >
    {{ showConfirmPassword ? 'Hide' : 'Show' }}
  </span>
</div>

          <!-- IMAGE -->
          

          <!-- BUTTON -->
          <button
            class="w-full bg-green-600 hover:bg-green-700
                   text-white py-3 rounded-xl font-semibold
                   transition duration-200 shadow-md"
          >
            Register
          </button>

          <!-- LOGIN -->
          <p class="text-center text-gray-500 text-sm mt-4">
            Already have an account?
            <RouterLink
              to="/login"
              class="text-green-600 font-semibold hover:underline"
            >
              Login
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
import { Router } from "lucide-vue-next";
import { useRouter } from "vue-router";

const firstName = ref("");
const lastName = ref("");
const gender = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");


const showPassword = ref(false);
const showConfirmPassword = ref(false);

const router = useRouter()
const register = async () => {
  if (password.value !== confirmPassword.value) {
    alert("Passwords do not match");
    return;
  }
  

  const formData = new FormData();
  formData.append("FirstName", firstName.value);
  formData.append("LastName", lastName.value);
  formData.append("Gender", gender.value);
  formData.append("Email", email.value);
  formData.append("Password", password.value);


  try {
    await axios.post("http://127.0.0.1:8000/api/create", formData);
    alert("Register successful" );
    router.push('/')
  } catch (err) {
   alert("Register failed: " + (err.response?.data?.message || err.message));
  }
};
</script>


