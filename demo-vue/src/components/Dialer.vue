<template>
  <div>
    <div class="content-wrapper">
      <InputText v-model="number" type="text" placeholder="Number to dial" @keyup.enter="call" />
      <Button :disabled="!number.length" label="Call" icon="pi pi-phone" @click="call" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits(['call']);
const number = ref('');

function call() {
  emit('call', number.value);
}
</script>

<style lang="scss" scoped>
div.content-wrapper {
  display: flex;
  gap: 15px;
}
</style>
