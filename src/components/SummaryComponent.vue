<template>
  <div class="summary card">
    <div v-if="instrumentSummary">
      <h2>Resumen</h2>
      <ul>
        <li><strong>Apertura:</strong> {{ instrumentSummary.price.openPrice }}</li>
        <li><strong>Cierre:</strong> {{ instrumentSummary.price.closePrice }}</li>
        <li><strong>Máximo del día:</strong> {{ instrumentSummary.price.maxDay }}</li>
        <li><strong>Mínimo del día:</strong> {{ instrumentSummary.price.minDay }}</li>
        <li><strong>Volumen:</strong> {{ instrumentSummary.price.volumeMoney }}</li>
        <li><strong>Máximo 52 semanas:</strong> {{ instrumentSummary.price.max52W }}</li>
        <li><strong>Mínimo 52 semanas:</strong> {{ instrumentSummary.price.min52W }}</li>
      </ul>
    </div>
    <div v-else>
      <p>No hay datos de resumen disponibles.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useInstrumentStore } from '../stores/instrumentStore';

const instrumentStore = useInstrumentStore();
const instrumentSummary = computed(() => instrumentStore.instrumentSummary);
</script>

<style scoped>
.summary {
  border-top: 1px solid #333;
  max-height: none;
  overflow: visible;
}

ul {
  list-style-type: none;
  padding: 0;
  margin: 0;
}

li {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #333;
  line-height: 1.4;
}

li:last-child {
  border-bottom: none;
}

h2 {
  margin: 0 0 15px 0;
  padding-bottom: 10px;
  border-bottom: 2px solid #444;
  font-size: 1.2rem;
}
</style>
