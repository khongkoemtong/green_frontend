<script setup>
import Home from "./components/Home.vue";
import Login from "./components/Login.vue";
import Navbar from "./components/Navbar.vue";
</script>

<template>
  <Navbar v-if="!$route.meta.hideNavbar" />
  <RouterView />
</template>

<style scoped>
</style>