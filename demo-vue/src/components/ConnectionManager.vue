<template>
  <div v-if="!pwpConnected" class="input-wrapper" @keyup.enter="connect">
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
      <Button :disabled="pwpConnected" label="Connect" icon="pi pi-link" @click="connect"></Button>
      <Button :disabled="pwpConnected" label="Connect without SIP" icon="pi pi-link" severity="warn" @click="connectSkipSIP"></Button>
    </div>
  </div>
  <div v-else class="input-wrapper">
    <div v class="actions-wrapper">
      <Button :disabled="!pwpConnected" label="Disconnect" icon="pi pi-times" severity="danger" @click="disconnect"></Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { LocalStorageKeys } from '../helpers/LocalStorageKeys';
import { useSdkStore } from '../stores/connection';
import { PwpConnectionState } from '@bicomsystems/bicom-sdk';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../helpers/db';

const store = useSdkStore();
const emit = defineEmits(['connect', 'disconnect', 'connectSkipSIP']);
const pwpConnected = computed(() => {
  return store.getPwpConnectionState.state === PwpConnectionState.CONNECTED;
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
      deviceUid: uuidv4(),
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

function userChanged() {
  const storedAuthData = localStorage.getItem(LocalStorageKeys.AUTH);
  if (storedAuthData) {
    const authData = JSON.parse(storedAuthData);
    if (email.value !== authData.email || host.value !== authData.host) {
      return true;
    }
  }
  return false;
}

function clearStoredData() {
  localStorage.clear();
  return db.delete({ disableAutoOpen: false });
}

function connect() {
  if (userChanged()) {
    clearStoredData().then(() => {
      executeConnect();
    });
  } else {
    executeConnect();
  }
}

function executeConnect() {
  const authData = aggregatedAuthData.value;
  emit('connect', authData);

  localStorage.setItem(LocalStorageKeys.AUTH, JSON.stringify(authData));
}

function connectSkipSIP() {
  if (userChanged()) {
    clearStoredData().then(() => {
      executeConnectSkipSIP();
    });
  } else {
    executeConnectSkipSIP();
  }
}

function executeConnectSkipSIP() {
  const authData = aggregatedAuthData.value;
  emit('connectSkipSIP', authData);

  localStorage.setItem(LocalStorageKeys.AUTH, JSON.stringify(authData));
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
    justify-content: center;
  }
}
</style>
