<template>
  <div class="input-wrapper">
    <InputText v-model="host" type="text" placeholder="Host"></InputText>
    <InputText v-model="extensionNumber" type="text" placeholder="Extension Number"></InputText>
    <InputText v-model="displayName" type="text" placeholder="Display Name"></InputText>
    <InputText v-model="appName" type="text" placeholder="App Name"></InputText>
    <IconField>
      <InputIcon class="pi hide-input-icon" :class="[secretVisible ? 'pi-eye' : 'pi-eye-slash']" @click="secretVisible = !secretVisible" />
      <InputText v-model="secret" :type="secretVisible ? 'text' : 'password'" placeholder="Secret"></InputText>
    </IconField>
    <div class="actions-wrapper">
      <Button :disabled="!sipConnected" label="Disconnect" icon="pi pi-times" severity="danger" @click="disconnect"></Button>
      <Button :disabled="sipConnected" label="Connect" icon="pi pi-link" @click="connect"></Button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useSipStore } from '../stores/sip';
import { ConnectionState } from 'bicom-sdk';
import { LocalStorageKeys } from '../helpers/LocalStorageKeys';

const store = useSipStore();
const emit = defineEmits(['connect', 'disconnect']);
const sipConnected = computed(() => {
  return store.getConnectionState === ConnectionState.CONNECTED;
});

const host = ref('');
const extensionNumber = ref('');
const displayName = ref('');
const appName = ref('');
const secret = ref('');

const secretVisible = ref(false);

const aggregatedAuthData = computed({
  get() {
    return {
      host: host.value,
      extensionNumber: extensionNumber.value,
      displayName: displayName.value,
      appName: appName.value,
      secret: secret.value,
    };
  },
  set(data) {
    host.value = data.host;
    extensionNumber.value = data.extensionNumber;
    displayName.value = data.displayName;
    appName.value = data.appName;
    secret.value = data.secret;
  },
});

onMounted(() => {
  const storedAuthData = localStorage.getItem(LocalStorageKeys.AUTH);
  if (storedAuthData) {
    aggregatedAuthData.value = JSON.parse(storedAuthData);
  }
});

function connect() {
  emit('connect', aggregatedAuthData.value);

  localStorage.setItem(LocalStorageKeys.AUTH, JSON.stringify(aggregatedAuthData.value));
}

function disconnect() {
  emit('disconnect');
}
</script>
<style lang="scss" scoped>
div.input-wrapper {
  width: 50%;
  display: grid;
  grid-template-columns: auto auto;
  gap: 15px;

  .hide-input-icon {
    cursor: pointer;
  }

  div.actions-wrapper {
    display: flex;
    gap: 20px;
  }
}
</style>
