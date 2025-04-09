<template>
  <div class="content-wrapper">
    <div v-for="parkedCall in parkedCalls" :key="parkedCall.uid">
      <ParkedCall :parkedCall="parkedCall" @take-call="takeCall"></ParkedCall>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useSdkStore } from '../stores/connection';
import ParkedCall from './ParkedCall.vue';

const store = useSdkStore();
const parkedCalls = computed(() => {
  return store.getParkedCalls;
});
const emit = defineEmits(['take-call']);

function takeCall(takeCallData: { slot: string }) {
  emit('take-call', takeCallData);
}
</script>

<style lang="scss" scoped>
div.content-wrapper {
  display: flex;
  gap: 15px;
  flex-direction: column;
}
</style>
