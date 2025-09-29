<template>
  <div id="app">
    <HeaderComponent />
    <main class="main-container">
      <div class="left-column">
        <TabComponent />
        <ChartComponent />
        <SummaryComponent />
      </div>
      <div class="right-column">
        <SearchBarComponent />
        <InstrumentListComponent />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useInstrumentStore } from './stores/instrumentStore';
import HeaderComponent from './components/HeaderComponent.vue';
import TabComponent from './components/TabComponent.vue';
import ChartComponent from './components/ChartComponent.vue';
import SummaryComponent from './components/SummaryComponent.vue';
import SearchBarComponent from './components/SearchBarComponent.vue';
import InstrumentListComponent from './components/InstrumentListComponent.vue';

const instrumentStore = useInstrumentStore();

onMounted(() => {
  instrumentStore.fetchInstruments();
});
</script>

<style scoped>
</style>