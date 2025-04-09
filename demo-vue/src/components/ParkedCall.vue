<template>
  <div class="parked-call-content">
    <div>{{ parkedCall.parkeeName }}</div>
    <div>{{ parkedCall.parkeeNumber }}</div>
    <Button label="Take call" @click="takeCall" />
  </div>
</template>

<script setup lang="ts">
import { ParkedCall } from '@bicomsystems/bicom-sdk';

const emit = defineEmits(['take-call']);
const props = defineProps<{
  parkedCall: ParkedCall;
}>();

function takeCall() {
  emit('take-call', {
    slot: props.parkedCall.slot,
  });
}
</script>

<style lang="scss" scoped>
div.parked-call-content {
  display: flex;
  gap: 15px;
  flex-direction: row;
  align-items: center;
}
</style>
