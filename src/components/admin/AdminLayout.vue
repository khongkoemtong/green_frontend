<template>
  <div class="flex h-screen bg-gray-100">


    <sidebar/>


    <main class="flex-1 p-6 overflow-auto">
      <router-view />
    </main>

  </div>
</template>

<script>
import Sidebar from './Sidebar.vue';



export default {
  components: {
    Sidebar
  }
}
</script>
