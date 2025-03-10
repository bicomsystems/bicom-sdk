<template>
  <div>
    <div class="content-wrapper">
      <InputText class="input" v-model="number" type="text" placeholder="Enter DTMF" @keydown="validateInput" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
const emit = defineEmits(['send-dtmf']);
const number = ref('');

function sendDTMF(digit: string) {
  emit('send-dtmf', digit);
  setTimeout(() => {
    number.value = '';
  }, 500);
}

function validateInput(event: KeyboardEvent) {
  if (event.key.length === 1 && isNaN(Number(event.key))) {
    event.preventDefault();
    number.value = '';
    return;
  }
  sendDTMF(event.key);
}
</script>

<style lang="scss" scoped>
div.content-wrapper {
  display: flex;
  gap: 15px;
  width: 120px;

  .input {
    width: 120px;
  }
}
</style>
