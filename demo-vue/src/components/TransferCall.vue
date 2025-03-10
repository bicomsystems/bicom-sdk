<template>
  <div>
    <div class="content-wrapper">
      <InputText v-model="number" class="number-input" type="text" placeholder="Transfer to number" />
      <Button :disabled="!number.length" label="Transfer" icon="pi pi-phone" @click="transfer" />
      <div class="supervised-checkbox">
        <Checkbox v-model="supervised" binary></Checkbox>
        <label for="supervised-transfer">Supervised</label>
      </div>
      <div v-if="call.supervisedTransferInProgress" class="supervised-actions">
        <Button label="Cancel" @click="cancelSupervisedTransfer" />
        <Button label="Complete" @click="completeSupervisedTransfer" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits(['transfer', 'transfer-supervised', 'transfer-supervised-cancel', 'transfer-supervised-complete']);
const number = ref('');
const supervised = ref(false);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = defineProps(['call']);

function transfer() {
  if (supervised.value) {
    emit('transfer-supervised', {
      id: props.call.id,
      number: number.value,
    });
  } else {
    emit('transfer', {
      id: props.call.id,
      number: number.value,
    });
  }
  number.value = '';
}

function cancelSupervisedTransfer() {
  emit('transfer-supervised-cancel', props.call.id);
}

function completeSupervisedTransfer() {
  emit('transfer-supervised-complete', props.call.id);
}
</script>

<style lang="scss" scoped>
div.content-wrapper {
  display: flex;
  gap: 15px;

  .number-input {
    width: 170px;
  }

  .supervised-checkbox {
    margin: auto;
    display: flex;
    gap: 10px;
  }

  .supervised-actions {
    display: flex;
    gap: 10px;
  }
}
</style>
