<template>
  <div class="chart-container card">
    <div class="periods">
      <button @click="setPeriod('1M')">1M</button>
      <button @click="setPeriod('3M')">3M</button>
      <button @click="setPeriod('6M')">6M</button>
      <button @click="setPeriod('1A')">1A</button>
    </div>
    <Line v-if="hasChartData" :data="chartData" :options="chartOptions" />
    <div v-else class="no-data">
      <p>No hay datos históricos disponibles.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useInstrumentStore } from '../stores/instrumentStore';
import { Line } from 'vue-chartjs';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const instrumentStore = useInstrumentStore();
const period = ref('1M');

const instrumentHistory = computed(() => instrumentStore.instrumentHistory);

const hasChartData = computed(() => {
  return instrumentHistory.value && instrumentHistory.value.chart && instrumentHistory.value.chart.length > 0;
});

const setPeriod = (p: string) => {
  period.value = p;
};

const filteredHistory = computed(() => {
  if (!instrumentHistory.value || !instrumentHistory.value.chart.length) return [];
  
  const latestTimestamp = Math.max(...instrumentHistory.value.chart
    .filter(item => item.datetimeLastPriceTs)
    .map(item => item.datetimeLastPriceTs!));
  
  let secondsToSubtract = 30 * 24 * 60 * 60;
  switch (period.value) {
    case '3M':
      secondsToSubtract = 3 * 30 * 24 * 60 * 60;
      break;
    case '6M':
      secondsToSubtract = 6 * 30 * 24 * 60 * 60;
      break;
    case '1A':
      secondsToSubtract = 12 * 30 * 24 * 60 * 60;
      break;
  }
  
  const limit = latestTimestamp - secondsToSubtract;
  return instrumentHistory.value.chart.filter(item => 
    item.datetimeLastPriceTs && item.datetimeLastPriceTs >= limit
  );
});

const chartData = computed(() => ({
  labels: filteredHistory.value
    .filter(item => item.datetimeLastPriceTs)
    .map(item => new Date(item.datetimeLastPriceTs! * 1000).toLocaleDateString()),
  datasets: [
    {
      label: 'Precio',
      backgroundColor: '#007bff',
      borderColor: '#007bff',
      data: filteredHistory.value.map(item => item.lastPrice),
    },
  ],
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: {
      ticks: {
        color: '#f0f0f0'
      }
    },
    y: {
      ticks: {
        color: '#f0f0f0'
      }
    }
  },
  plugins: {
    legend: {
      labels: {
        color: '#f0f0f0'
      }
    }
  }
};
</script>

<style scoped>
.chart-container {
  position: relative;
  height: 400px;
}
.periods {
  display: flex;
  justify-content: flex-end;
}
button {
  margin: 5px;
  background-color: #333;
  color: #f0f0f0;
  border: 1px solid #555;
}
</style>
