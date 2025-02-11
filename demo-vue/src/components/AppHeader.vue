<template>
  <Toolbar class="header">
    <template #start>
      <p class="header-title">Bicom SDK</p>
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
    </template>
  </Toolbar>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useSipStore } from '../stores/connection';
import { ConnectionState } from 'bicom-sdk';

const store = useSipStore();

const connectionState = computed(() => {
  return store.getConnectionState as ConnectionState;
});
</script>

<style lang="scss" scoped>
.header {
  height: 70px;
  .header-title {
    margin: 0;
    font-weight: 500;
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
</style>
