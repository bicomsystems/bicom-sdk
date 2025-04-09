<template>
  <Toolbar class="header">
    <template #start>
      <p class="header-title">Bicom SDK</p>
      <template v-if="pwpConnectionState.state === PwpConnectionState.CONNECTED">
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
            <div class="row device-uid">
              <div class="title">Device Uid:</div>
              <div class="value">{{ profileInfo.deviceUid }}</div>
            </div>
            <div v-if="pwpConnectionState.state === PwpConnectionState.CONNECTED" class="phone-dnd">
              <label for="phoneDnd">Phone DND</label>
              <ToggleSwitch
                v-model="checked"
                inputId="phoneDnd"
                :disabled="!isDndEnabledInEnhancedServices()"
                @change="handleDndStatusChanged"
              />
            </div>
          </div>
        </Dialog>
      </template>
    </template>
    <template #end>
      <div class="connection-info">
        <Chip class="py-0 pl-0 pr-4">
          <template v-if="pwpConnectionState.state === PwpConnectionState.CONNECTED">
            <i class="pi pi-circle-fill success" />
            <span>Connected</span>
          </template>
          <template v-else-if="pwpConnectionState.state === PwpConnectionState.DISCONNECTED">
            <i class="pi pi-circle-fill error" />
            <span>Disconnected</span>
          </template>
        </Chip>
        <template v-if="sipConnectionState.state === SipConnectionState.CONNECTED">
          <Message severity="success">SIP Connected</Message>
        </template>
        <template v-if="sipConnectionState.state === SipConnectionState.DISCONNECTED">
          <Message severity="warn">SIP Disconnected</Message>
        </template>
        <template v-if="sipConnectionState.state === SipConnectionState.CONNECTING">
          <Message severity="warn">SIP Connecting</Message>
        </template>
      </div>
      <ConnectionManager
        v-if="pwpConnectionState.state === PwpConnectionState.CONNECTED"
        class="connection-manager"
        @disconnect="disconnect"
      />
    </template>
  </Toolbar>
</template>

<script setup lang="ts">
import {
  DndState,
  EnhancedService,
  PwpConnectionState,
  PwpServiceConnectionState,
  SipConnectionState,
  SipServiceConnectionState,
} from '@bicomsystems/bicom-sdk';
import { showErrorToast } from '../helpers/ErrorMessageHelpers';
import ConnectionManager from './ConnectionManager.vue';
import { useRouter } from 'vue-router';
import { Message, useToast } from 'primevue';
import Dialog from 'primevue/dialog';
import { useSdkStore } from '../stores/connection';
import ToggleSwitch from 'primevue/toggleswitch';
import { computed, ref } from 'vue';

const store = useSdkStore();
const router = useRouter();
const toast = useToast();
const checked = ref(false);

const infoModalVisible = ref(false);

const sdk = computed(() => {
  return store.getSdkInstance;
});

const profileInfo = computed(() => {
  return sdk.value.profileInfo;
});

const sipConnectionState = computed(() => {
  return store.getSipConnectionState as SipServiceConnectionState;
});

const pwpConnectionState = computed(() => {
  return store.getPwpConnectionState as PwpServiceConnectionState;
});

function disconnect() {
  if (!sdk.value) {
    return;
  }
  sdk.value.disconnect().catch((err) => {
    showErrorToast(toast, err.message);
  });

  router.push({ name: 'Login' });
}

const handleDndStatusChanged = () => {
  if (!sdk.value) {
    return;
  }
  const dndStatus: number = checked.value ? DndState.ON : DndState.OFF;
  sdk.value
    .setPhoneDnd(dndStatus)
    .then(() => {})
    .catch((err) => {
      checked.value = !checked.value;
      showErrorToast(toast, err.message);
    });
};

const isDndEnabledInEnhancedServices = (): boolean => {
  return store.getSdkInstance.isServiceEnabled(EnhancedService.DND);
};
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
    padding-bottom: 4px;

    div.title {
      margin-right: 10px;
      font-weight: 100;
    }
  }
}

.phone-dnd {
  display: flex;
  margin-right: 10px;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.connection-info {
  display: flex;
  flex-direction: row;
  gap: 15px;
}
</style>
