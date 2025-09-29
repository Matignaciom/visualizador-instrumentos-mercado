<template>
  <header class="header card">
    <div v-if="selectedInstrument">
      <h1>{{ selectedInstrument.name }}</h1>
      <div class="instrument-details" v-if="instrumentSummary">
        <span>{{ instrumentSummary.price.lastPrice }}</span>
        <span :class="performanceClass">{{ instrumentSummary.price.performanceRelative }}%</span>
      </div>
    </div>
    <div v-else>
      <h1>{{ currentIndexName }} - No hay datos disponibles</h1>
      <p>Seleccione otro índice o instrumento</p>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useInstrumentStore } from '../stores/instrumentStore';

const instrumentStore = useInstrumentStore();
const selectedInstrument = computed(() => instrumentStore.selectedInstrument);
const instrumentSummary = computed(() => instrumentStore.instrumentSummary);
const currentIndex = computed(() => instrumentStore.currentIndex);

const currentIndexName = computed(() => {
  const index = instrumentStore.availableIndexes.find(idx => idx.id === currentIndex.value);
  return index ? index.name : 'Índice';
});

const performanceClass = computed(() => {
  if (instrumentSummary.value?.price) {
    return instrumentSummary.value.price.tend === 'up' ? 'text-success' : 'text-danger';
  }
  return '';
});
</script>

<style scoped>
.header {
  border-bottom: 1px solid #333;
}

.instrument-details span {
  margin-right: 10px;
}

.text-success {
  color: #28a745;
}

.text-danger {
  color: #dc3545;
}


@media (max-width: 768px) {
  .header h1 {
    font-size: 1.2rem;
    margin-bottom: 8px;
  }
  
  .instrument-details {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  
  .instrument-details span {
    margin-right: 0;
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .header h1 {
    font-size: 1.1rem;
  }
  
  .instrument-details span {
    font-size: 0.85rem;
  }
}
</style>
