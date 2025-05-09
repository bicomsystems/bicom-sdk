<template>
  <Toolbar class="header">
    <template #start>
      <p class="header-title">Bicom SDK</p>
      <template v-if="pwpConnectionState.state === PwpConnectionState.CONNECTED">
        <i class="info-icon pi pi-info-circle" @click="infoModalVisible = !infoModalVisible"></i>
        <Dialog v-model:visible="infoModalVisible" header="Profile Info" modal>
          <div id="profile-info">
            <UserAvatar :avatar="profileInfo?.avatar" :presenceStatusIcon="profileInfo?.presence?.statusIcon" class="extension-avatar" />
            <div class="row email">
              <div class="title">Name:</div>
              <div class="value">{{ profileInfo?.name }}</div>
            </div>
            <div class="row extension">
              <div class="title">User Number:</div>
              <div class="value">{{ profileInfo?.extension }}</div>
            </div>
            <div class="row tenant-code">
              <div class="title">Tenant Code:</div>
              <div class="value">{{ profileInfo?.tenantCode }}</div>
            </div>
            <div class="row api-token">
              <div class="title">API Token:</div>
              <div class="value">{{ profileInfo?.apiToken }}</div>
            </div>
            <div class="row device-uid">
              <div class="title">Device Uid:</div>
              <div class="value">{{ profileInfo?.deviceUid }}</div>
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
            <div v-if="pwpConnectionState.state === PwpConnectionState.CONNECTED" class="flex flex-wrap gap-4">
              <div>Block caller id</div>
              <div class="flex items-center gap-2">
                <RadioButton
                  v-model="blockCallerId"
                  inputId="block-caller-id-off"
                  name="off"
                  :value="BlockCallerId.DISABLE"
                  :disabled="!isBlockCallerIdEnabledInEnhancedServices()"
                  @change="setBlockCallerId(BlockCallerId.DISABLE)"
                />
                <label for="block-caller-id-off">Off</label>
              </div>
              <div class="flex items-center gap-2">
                <RadioButton
                  v-model="blockCallerId"
                  inputId="block-caller-id-on"
                  name="on"
                  :value="BlockCallerId.ENABLE"
                  :disabled="!isBlockCallerIdEnabledInEnhancedServices()"
                  @change="setBlockCallerId(BlockCallerId.ENABLE)"
                />
                <label for="block-caller-id-on">On</label>
              </div>
              <div class="flex items-center gap-2">
                <RadioButton
                  v-model="blockCallerId"
                  inputId="block-caller-id-next-call"
                  name="next-call"
                  :value="BlockCallerId.ENABLE_NEXT_CALL_ONLY"
                  :disabled="!isBlockCallerIdEnabledInEnhancedServices()"
                  @change="setBlockCallerId(BlockCallerId.ENABLE_NEXT_CALL_ONLY)"
                />
                <label for="block-caller-id-next-call">Next call</label>
              </div>
            </div>
            <div>Presence expires at: {{ getPresenceExpiryDate(profileInfo ? profileInfo.presenceExpiryTimestamp : 0) }}</div>
            <Button label="Presence" @click="showPresenceDialog" />
          </div>
        </Dialog>
        <Dialog v-model:visible="presenceModalVisible" header="Personal presence status" modal>
          <div class="presence-dialog-container">
            <div>
              <div>Status</div>
              <Select
                v-show="true"
                v-model="selectedPresenceStatus"
                :options="store.getAvailablePresenceStatuses.value"
                optionLabel="statusMessage"
                placeholder="Select status"
                class="callback-number-dropdown"
              />
            </div>
            <div>
              <div>Display status for</div>
              <div class="display-status-container">
                <InputNumber v-model="displayStatusExpiry" suffix=" minutes" :disabled="displayStatusAlwaysCheckBox" :min="1" />
                <div class="display-always">
                  <Checkbox inputId="check-display-status" v-model="displayStatusAlwaysCheckBox" binary />
                  <label for="check-display-status"> Always </label>
                </div>
              </div>
            </div>
            <Button label="Set presence" @click="setPresenceDialog" />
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
  AvailablePresenceStatus,
  BlockCallerId,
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
import UserAvatar from './Users/UserAvatar.vue';

const store = useSdkStore();
const router = useRouter();
const toast = useToast();
const checked = ref(false);

const infoModalVisible = ref(false);
const presenceModalVisible = ref(false);

const selectedPresenceStatus = ref<AvailablePresenceStatus | undefined>(undefined);
const displayStatusExpiry = ref(1);
const displayStatusAlwaysCheckBox = ref(false);
const sdk = computed(() => {
  return store.getSdkInstance;
});

const profileInfo = store.getProfileInfo;

const sipConnectionState = computed(() => {
  return store.getSipConnectionState as SipServiceConnectionState;
});

const pwpConnectionState = computed(() => {
  return store.getPwpConnectionState as PwpServiceConnectionState;
});

const blockCallerId = computed(() => {
  return store.getBlockCallerId;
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

const isBlockCallerIdEnabledInEnhancedServices = (): boolean => {
  return store.getSdkInstance.isServiceEnabled(EnhancedService.CALLER_ID);
};

function showPresenceDialog() {
  presenceModalVisible.value = true;
}

function setPresenceDialog() {
  if (selectedPresenceStatus.value) {
    let statusExpiry = 0;
    if (!displayStatusAlwaysCheckBox.value) {
      statusExpiry = displayStatusExpiry.value ? displayStatusExpiry.value : 0;
    }
    store.getSdkInstance
      .changePresenceStatus(selectedPresenceStatus.value.statusCode, statusExpiry, selectedPresenceStatus.value.statusMessage)
      .catch((err) => {
        showErrorToast(toast, err.message);
      });
  }
  presenceModalVisible.value = false;
}

function getPresenceExpiryDate(expiryTimestamp: number) {
  if (expiryTimestamp === 0) {
    return 'Never';
  }
  const date = new Date(expiryTimestamp * 1000);
  return date.toISOString();
}

function setBlockCallerId(blockCallerId: BlockCallerId) {
  store.getSdkInstance.setBlockCallerId(blockCallerId).catch((err) => {
    showErrorToast(toast, err.message);
  });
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
  gap: 5px;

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

.extension-avatar {
  width: 50px;
  margin-top: 5px;
  margin-bottom: 5px;
}

.presence-dialog-container {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.display-status-container {
  display: flex;
  flex-direction: row;
  gap: 5px;
  align-items: center;
}

.display-always {
  display: flex;
  flex-direction: row;
  gap: 5px;
}
</style>
