<template>
  <div class="tabs card">
    <div 
      v-for="index in availableIndexes" 
      :key="index.id"
      :class="['tab', { active: currentIndex === index.id }]"
      @click="setCurrentIndex(index.id)"
    >
      {{ index.name }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useInstrumentStore } from '../stores/instrumentStore';

const instrumentStore = useInstrumentStore();

const currentIndex = computed(() => instrumentStore.currentIndex);
const availableIndexes = computed(() => instrumentStore.availableIndexes);

const setCurrentIndex = (indexId: string) => {
  instrumentStore.setCurrentIndex(indexId);
};
</script>

<style scoped>
.tabs {
  display: flex;
  border-bottom: 1px solid #333;
}

.tab {
  padding: 10px 20px;
  cursor: pointer;
  color: #aaa;
}

.tab.active {
  border-bottom: 2px solid #007bff;
  color: #f0f0f0;
  font-weight: bold;
}
</style>
