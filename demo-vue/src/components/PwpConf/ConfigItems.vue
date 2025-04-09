<template>
  <div v-for="(configItem, index) in configItems" :key="index">
    <div>{{ configItem.name }}: {{ configItem.value }}</div>
    <Divider />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useSdkStore } from '../../stores/connection';

const store = useSdkStore();
const configItems = computed(() => {
  return store.getConfigItems;
});
</script>
