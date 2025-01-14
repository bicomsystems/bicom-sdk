<template>
  <div>
    <div class="content-wrapper">
      <InputText v-model="number" type="text" placeholder="Enter DTMF" />
      <Button :disabled="!number.length" label="Send" icon="pi pi-phone" @click="sendDTMF" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
const emit = defineEmits(['send-dtmf']);
const number = ref('');

function sendDTMF() {
  emit('send-dtmf', number.value);
  number.value = '';
}
</script>

<style lang="scss" scoped>
div.content-wrapper {
  display: flex;
  gap: 15px;
}
</style>
