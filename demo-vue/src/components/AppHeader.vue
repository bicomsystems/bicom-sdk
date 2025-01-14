<template>
  <Toolbar class="header">
    <template #start>
      <p class="header-title">Bicom SDK</p>
    </template>
    <template #end>
      <Chip class="py-0 pl-0 pr-4">
        <template v-if="sipConnected">
          <i class="pi pi-circle-fill connected" />
          <span>SIP connected</span>
        </template>
        <template v-else>
          <i class="pi pi-circle-fill not-connected" />
          <span>SIP not connected</span>
        </template>
      </Chip>
    </template>
  </Toolbar>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useSipStore } from '../stores/sip';
import { ConnectionState } from 'bicom-sdk';

const store = useSipStore();

const sipConnected = computed(() => {
  return store.getConnectionState === ConnectionState.CONNECTED;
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
    &.connected {
      color: green;
    }
    &.not-connected {
      color: red;
    }
  }
}
</style>
