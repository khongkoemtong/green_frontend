<template>
  <div>
    <canvas ref="doughnutCanvas"></canvas>
  </div>
</template>

<script>
import { onMounted, ref } from 'vue';
import { Chart, DoughnutController, ArcElement, Tooltip, Legend } from 'chart.js';

// Register Chart.js components
Chart.register(DoughnutController, ArcElement, Tooltip, Legend);

export default {
  name: 'DoughnutChart',
  setup() {
    const doughnutCanvas = ref(null);

    onMounted(() => {
      new Chart(doughnutCanvas.value, {
        type: 'doughnut',
        data: {
          labels: ['Red', 'Blue', 'Yellow', 'Green'],
          datasets: [
            {
              label: 'Sample Data',
              data: [12, 19, 3, 5],
              backgroundColor: [
                'rgba(255, 99, 132, 0.6)',
                'rgba(54, 162, 235, 0.6)',
                'rgba(255, 206, 86, 0.6)',
                'rgba(75, 192, 192, 0.6)'
              ],
              borderColor: [
                'rgba(255, 99, 132, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(75, 192, 192, 1)'
              ],
              borderWidth: 1
            }
          ]
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'top',
            },
            tooltip: {
              enabled: true,
            }
          }
        }
      });
    });

    return {
      doughnutCanvas
    };
  }
};
</script>

<style scoped>
canvas {
  max-width: 400px;
  max-height: 400px;
}
</style>
