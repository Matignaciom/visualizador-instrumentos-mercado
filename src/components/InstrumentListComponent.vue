<template>
  <div class="instrument-list card">
    <InstrumentItemComponent
      v-for="instrument in instruments"
      :key="instrument.codeInstrument"
      :instrument="instrument"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useInstrumentStore } from '../stores/instrumentStore';
import InstrumentItemComponent from './InstrumentItemComponent.vue';

const instrumentStore = useInstrumentStore();
const instruments = computed(() => instrumentStore.filteredInstruments);
</script>

<style scoped>
.instrument-list {
  overflow-y: auto;
  flex: 1;
}


@media (max-width: 768px) {
  .instrument-list {
    max-height: 300px;
  }
}

@media (max-width: 480px) {
  .instrument-list {
    max-height: 250px;
  }
}
</style>