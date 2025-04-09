<template>
  <div class="content-wrapper">
    <Select
      v-show="true"
      v-model="selectedNumber"
      :options="parkingLotsWithLabel"
      optionLabel="label"
      placeholder="Select number"
      class="callback-number-dropdown"
    />
    <Button label="Park" @click="parkCall" />
  </div>
</template>

<script setup lang="ts">
import { ParkingLot } from '@bicomsystems/bicom-sdk';
import { computed, ref, watch } from 'vue';
import { useSdkStore } from '../stores/connection';

type ParkingLotWithLabel = {
  number: string;
  label: string;
};

const store = useSdkStore();
const emit = defineEmits(['park-call']);
const props = defineProps(['call']);
const selectedNumber = ref<ParkingLotWithLabel>();
const parkingLots = computed<ParkingLot[]>(() => {
  return store.getParkingLots;
});

const parkingLotsWithLabel = ref<ParkingLotWithLabel[]>();

watch(
  parkingLots,
  (lots) => {
    const lotsWithLabel = lots.map((lot) => {
      return {
        number: lot.ext,
        label: lot.ext + ' ' + lot.name,
      };
    });
    parkingLotsWithLabel.value = lotsWithLabel;
  },
  { immediate: true },
);

function parkCall() {
  emit('park-call', {
    id: props.call.id,
    slot: selectedNumber.value?.number,
  });
}
</script>

<style lang="scss" scoped>
div.content-wrapper {
  display: flex;
  gap: 15px;

  .number-input {
    width: 170px;
  }
}
</style>
