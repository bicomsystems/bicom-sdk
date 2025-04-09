<template>
  <div class="mobile-phone-content">
    <div class="mobile-phone-details">
      <div>{{ mobilePhone.name }}</div>
      <div>{{ mobilePhone.number }}</div>
    </div>
    <div class="mobile-phone-buttons">
      <Button icon="pi pi-pencil" severity="secondary" aria-label="Edit" @click="editPhone" />
      <Button icon="pi pi-trash" severity="danger" aria-label="Delete" @click="deletePhone" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { MobilePhone } from '@bicomsystems/bicom-sdk';

const props = defineProps<{
  mobilePhone: MobilePhone;
}>();
const emit = defineEmits(['edit', 'delete']);

function editPhone() {
  emit('edit', props.mobilePhone);
}

function deletePhone() {
  emit('delete', props.mobilePhone);
}
</script>

<style lang="scss" scoped>
div.mobile-phone-content {
  display: flex;
  flex-direction: row;
  gap: 20px;
  align-items: center;
  width: 100%;
  justify-content: space-between;
}

div.mobile-phone-details {
  display: flex;
  flex-direction: row;
  gap: 20px;
  align-items: center;
}

div.mobile-phone-buttons {
  display: flex;
  flex-direction: row;
  gap: 15px;
}
</style>
