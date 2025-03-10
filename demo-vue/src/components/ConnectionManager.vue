<template>
  <div v-if="!sipConnected" class="input-wrapper" @keyup.enter="connect">
    <InputText v-model="host" class="text-input" type="text" placeholder="Host"></InputText>
    <InputText v-model="email" class="text-input" type="text" placeholder="Email"></InputText>
    <IconField>
      <InputIcon
        class="pi hide-input-icon"
        :class="[passwordVisible ? 'pi-eye' : 'pi-eye-slash']"
        @click="passwordVisible = !passwordVisible"
      />
      <InputText v-model="password" class="text-input" :type="passwordVisible ? 'text' : 'password'" placeholder="Password"></InputText>
    </IconField>
    <div class="actions-wrapper">
      <Button :disabled="sipConnected" label="Connect" icon="pi pi-link" @click="connect"></Button>
    </div>
  </div>
  <div v-else class="input-wrapper">
    <div v class="actions-wrapper">
      <Button :disabled="!sipConnected" label="Disconnect" icon="pi pi-times" severity="danger" @click="disconnect"></Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useSipStore } from '../stores/connection';
import { ConnectionState } from 'bicom-sdk';
import { LocalStorageKeys } from '../helpers/LocalStorageKeys';

const store = useSipStore();
const emit = defineEmits(['connect', 'disconnect']);
const sipConnected = computed(() => {
  return store.getConnectionState === ConnectionState.CONNECTED;
});

const host = ref('');
const email = ref('');
const password = ref('');

const passwordVisible = ref(false);

const aggregatedAuthData = computed({
  get() {
    return {
      host: host.value,
      email: email.value,
      password: password.value,
    };
  },
  set(data) {
    host.value = data.host;
    email.value = data.email;
    password.value = data.password;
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
  display: grid;
  grid-template-columns: auto;
  gap: 15px;

  .text-input {
    width: 350px;
  }

  .hide-input-icon {
    cursor: pointer;
  }

  div.actions-wrapper {
    display: flex;
    gap: 20px;
    justify-content: flex-end;
  }
}
</style>
