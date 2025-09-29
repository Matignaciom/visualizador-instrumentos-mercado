<template>
  <div class="search-bar card">
    <input type="text" :value="searchTerm" @input="updateSearchTerm" placeholder="Buscar instrumento...">
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useInstrumentStore } from '../stores/instrumentStore';

const instrumentStore = useInstrumentStore();
const searchTerm = computed(() => instrumentStore.searchTerm);

const updateSearchTerm = (event: Event) => {
  const target = event.target as HTMLInputElement;
  instrumentStore.setSearchTerm(target.value);
};
</script>

<style scoped>
.search-bar {
  padding: 10px;
}

input {
  width: 100%;
  padding: 8px;
  background-color: #333;
  color: #f0f0f0;
  border: 1px solid #555;
  border-radius: 4px;
  font-size: 14px;
}

@media (max-width: 768px) {
    .search-bar {
      padding: 8px;
    }
    
    input {
      padding: 10px;
      font-size: 16px;
    }
  }

@media (max-width: 480px) {
  .search-bar {
    padding: 6px;
  }
  
  input {
    padding: 8px;
    font-size: 14px;
  }
  
  input::placeholder {
    font-size: 12px;
  }
}
</style>
