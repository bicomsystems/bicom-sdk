<template>
  <div>
    <Button label="Create" icon="pi pi-plus" @click="visible = true"></Button>
    <Dialog v-model:visible="visible" modal header="New Instant Conference">
      <div id="content-wrapper">
        <div class="selected-extensions">
          <div
            v-for="(number, index) in extensionsToBeCalled"
            :key="index"
            class="number"
            @mouseenter="numberHovered = true"
            @mouseleave="numberHovered = false"
            @click="removeExtension(number)"
          >
            <Chip :label="number" removable />
          </div>
        </div>
        <div id="input">
          <div class="add-extensions">
            <InputText v-model="extension" class="input-box" autocomplete="off" placeholder="Extension" @keydown="validateInput" />
            <Button icon="pi pi-plus" @click="addExtension"></Button>
          </div>
          <InputText v-model="fromNumber" class="input-box" autocomplete="off" placeholder="From Number" @keydown="validateInput" />
        </div>
        <div id="actions">
          <Button :disabled="!extensionsToBeCalled.length" type="button" label="Call" @click="call"></Button>
        </div>
      </div>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Dialog, InputText, Chip } from 'primevue';

const emit = defineEmits(['conference-call']);

const visible = ref(false);
const extension = ref('');
const fromNumber = ref('');
const extensionsToBeCalled = ref<string[]>([]);
const numberHovered = ref(false);

function addExtension() {
  const alreadyAdded = extensionsToBeCalled.value.includes(extension.value);
  if (!extension.value || alreadyAdded) {
    return;
  }
  extensionsToBeCalled.value.push(extension.value);
  extension.value = '';
}

function removeExtension(number: string) {
  const index = extensionsToBeCalled.value.findIndex((ext) => ext === number);
  if (index === -1) {
    return;
  }

  extensionsToBeCalled.value.splice(index, 1);
}

function validateInput(event: KeyboardEvent) {
  if (event.key === 'Enter') {
    addExtension();
    event.preventDefault();
  }
  if (event.key.length === 1 && isNaN(Number(event.key))) {
    event.preventDefault();
  }
}

function call() {
  emit('conference-call', { extensions: extensionsToBeCalled.value, fromNumber: fromNumber.value });
  visible.value = false;
  extension.value = '';
  extensionsToBeCalled.value = [];
}
</script>

<style scoped lang="scss">
#content-wrapper {
  width: 300px;
  height: 250px;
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

  div.selected-extensions {
    display: flex;
    align-items: flex-start;
    margin: auto;
    gap: 10px;
    width: 300px;
    overflow: auto;
    height: 50px;
  }
}
#input {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;

  div.add-extensions {
    display: flex;
    gap: 10px;
    justify-content: space-between;

    .input-box {
      width: 100%;
    }
  }
}
#actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 30px;
}
</style>
