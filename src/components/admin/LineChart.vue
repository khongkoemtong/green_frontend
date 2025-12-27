<template>
  <div>
    <canvas ref="canvas"></canvas>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import { Chart, LineElement, PointElement, LinearScale, Title, CategoryScale } from 'chart.js'

// Register Chart.js components
Chart.register(LineElement, PointElement, LinearScale, Title, CategoryScale)

const props = defineProps({
  chartData: { type: Object, required: true },
  chartOptions: { type: Object, default: () => ({}) }
})

const canvas = ref(null)
let chartInstance = null

onMounted(() => {
  if (canvas.value) {
    chartInstance = new Chart(canvas.value.getContext('2d'), {
      type: 'line',
      data: props.chartData,
      options: props.chartOptions
    })
  }
})

// Update chart when data changes
watch(() => props.chartData, (newData) => {
  if (chartInstance) {
    chartInstance.data = newData
    chartInstance.update()
  }
}, { deep: true })
</script>

<style scoped>
canvas {
  width: 100%;
  height: 300px;
}
</style>
