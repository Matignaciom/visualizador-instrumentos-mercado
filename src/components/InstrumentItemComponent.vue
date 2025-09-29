<template>
  <div class="instrument-item" @click="selectInstrument">
    <div class="instrument-name">{{ instrument.name }}</div>
    <div class="instrument-price">{{ instrument.lastPrice }}</div>
    <div class="instrument-performance" :class="performanceClass">{{ instrument.performanceRelative }}%</div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useInstrumentStore } from '../stores/instrumentStore';

const props = defineProps({
  instrument: {
    type: Object,
    required: true,
  },
});

const instrumentStore = useInstrumentStore();

const selectInstrument = () => {
  instrumentStore.selectInstrument(props.instrument.codeInstrument);
};

const performanceClass = computed(() => {
  return props.instrument.tend === 'up' ? 'text-success' : 'text-danger';
});
</script>

<style scoped>
.instrument-item {
  display: flex;
  justify-content: space-between;
  padding: 10px;
  cursor: pointer;
  border-bottom: 1px solid #333;
}

.instrument-item:hover {
  background-color: #333;
}

.text-success {
  color: #28a745;
}

.text-danger {
  color: #dc3545;
}


@media (max-width: 768px) {
  .instrument-item {
    padding: 8px;
    flex-wrap: wrap;
  }
  
  .instrument-name {
    flex: 1 0 100%;
    margin-bottom: 5px;
    font-weight: bold;
  }
  
  .instrument-price,
  .instrument-performance {
    flex: 1;
    text-align: center;
  }
}

@media (max-width: 480px) {
  .instrument-item {
    padding: 6px;
  }
  
  .instrument-name {
    font-size: 0.9rem;
  }
  
  .instrument-price,
  .instrument-performance {
    font-size: 0.85rem;
  }
}
</style>
