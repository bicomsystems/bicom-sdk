<template>
  <Toolbar class="header">
    <template #start>
      <p class="header-title">Bicom SDK</p>
      <template v-if="connectionState === ConnectionState.CONNECTED">
        <i class="info-icon pi pi-info-circle" @click="infoModalVisible = !infoModalVisible"></i>
        <Dialog v-model:visible="infoModalVisible" header="Profile Info">
          <div id="profile-info">
            <div class="row email">
              <div class="title">E-mail:</div>
              <div class="value">{{ profileInfo.name }}</div>
            </div>
            <div class="row extension">
              <div class="title">Extension Number:</div>
              <div class="value">{{ profileInfo.extension }}</div>
            </div>
            <div class="row tenant-code">
              <div class="title">Tenant Code:</div>
              <div class="value">{{ profileInfo.tenantCode }}</div>
            </div>
            <div class="row api-token">
              <div class="title">API Token:</div>
              <div class="value">{{ profileInfo.apiToken }}</div>
            </div>
          </div>
        </Dialog>
      </template>
    </template>
    <template #end>
      <Chip class="py-0 pl-0 pr-4">
        <template v-if="connectionState === ConnectionState.CONNECTED">
          <i class="pi pi-circle-fill success" />
          <span>Connected</span>
        </template>
        <template v-else-if="connectionState === ConnectionState.SIP_DISCONNECTED">
          <i class="pi pi-circle-fill warning" />
          <span>SIP not connected</span>
        </template>
        <template v-else-if="connectionState === ConnectionState.AUTHORIZING_PW_PROXY_FAILED">
          <i class="pi pi-circle-fill error" />
          <span>Auth failed</span>
        </template>
        <template v-else-if="connectionState === ConnectionState.CONNECTING">
          <i class="pi pi-circle-fill warning" />
          <span>Connecting</span>
        </template>
        <template v-else-if="connectionState === ConnectionState.DISCONNECTED">
          <i class="pi pi-circle-fill error" />
          <span>Not connected</span>
        </template>
      </Chip>
      <ConnectionManager v-if="connectionState === ConnectionState.CONNECTED" class="connection-manager" @disconnect="disconnect" />
    </template>
  </Toolbar>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue';
import { useSipStore } from '../stores/connection';
import { ConnectionState } from 'bicom-sdk';
import { AlreadyDisconnectedError } from 'bicom-sdk';
import { checkIsValidError } from '../helpers/ErrorMessageHelpers';
import { showErrorToast } from '../helpers/ErrorMessageHelpers';
import ConnectionManager from './ConnectionManager.vue';
import { useRouter } from 'vue-router';
import { StatusEvents } from 'bicom-sdk';
import { useToast } from 'primevue';
import Dialog from 'primevue/dialog';

const store = useSipStore();
const router = useRouter();
const toast = useToast();

const infoModalVisible = ref(false);

const sdk = computed(() => {
  return store.getSdkInstance;
});

const profileInfo = computed(() => {
  return sdk.value.profileInfo;
});

onBeforeUnmount(() => {
  sdk.value.emitter.removeListener(StatusEvents.CONNECTION_STATE_CHANGED, handleConnectionStateChanged);
});

if (sdk.value) {
  sdk.value.emitter.on(StatusEvents.CONNECTION_STATE_CHANGED, handleConnectionStateChanged);
}

const connectionState = computed(() => {
  return store.getConnectionState as ConnectionState;
});

function handleConnectionStateChanged(connectionState: ConnectionState) {
  store.updateConnectionState(connectionState);
  switch (connectionState) {
    case ConnectionState.SIP_DISCONNECTED:
      toast.add({ severity: 'warn', summary: 'Warning', detail: 'SIP not connected.', life: 2000 });
      break;
    case ConnectionState.DISCONNECTED:
      toast.add({ severity: 'info', summary: 'Info', detail: 'Connection closed.', life: 2000 });
      break;
  }
}

function disconnect() {
  try {
    if (!sdk.value) {
      return;
    }
    sdk.value.disconnect();
  } catch (err) {
    if (checkIsValidError(err)) {
      const error: AlreadyDisconnectedError = err;
      showErrorToast(toast, error.message);
    } else {
      showErrorToast(toast);
    }
  }

  router.push({ name: 'Login' });
}
</script>

<style lang="scss" scoped>
.header {
  height: 70px;
  .header-title {
    margin: 0;
    font-weight: 500;
  }

  .info-icon {
    margin-left: 10px;
    cursor: pointer;
  }

  .connection-manager {
    margin-left: 20px;
  }

  .pi-circle-fill {
    &.success {
      color: green;
    }
    &.error {
      color: red;
    }
    &.warning {
      color: orange;
    }
  }
}

#profile-info {
  display: flex;
  flex-direction: column;

  div.row {
    display: flex;
    justify-content: space-between;

    div.title {
      margin-right: 10px;
      font-weight: 100;
    }
  }
}
</style>
