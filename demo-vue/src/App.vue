<template>
  <div id="app">
    <AppHeader />
    <div class="content">
      <SdkConnector />
    </div>
    <Toast position="bottom-right" />
  </div>
</template>

<script setup lang="ts">
import AppHeader from './components/AppHeader.vue';
import SdkConnector from './components/SdkConnector.vue';
import Toast from 'primevue/toast';
</script>

<style scoped>
#app {
  height: 100vh;
  font-family:
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    Oxygen,
    Ubuntu,
    Cantarell,
    'Open Sans',
    'Helvetica Neue',
    sans-serif;
}

.content {
  height: calc(100% - 70px);
}
</style>
