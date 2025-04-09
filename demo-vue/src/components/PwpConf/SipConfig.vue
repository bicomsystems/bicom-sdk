<template>
  <div>External: {{ sipConfig.external }}</div>
  <Divider />
  <div>Server: {{ sipConfig.server }}</div>
  <Divider />
  <div>Tcp Port: {{ sipConfig.tcpPort }}</div>
  <Divider />
  <div>Tls Port: {{ sipConfig.tlsPort }}</div>
  <Divider />
  <div>Udp Port: {{ sipConfig.udpPort }}</div>
  <Divider />
  <div>Srv Domain: {{ sipConfig.srvDomain }}</div>
  <Divider />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useSdkStore } from '../../stores/connection';

const store = useSdkStore();
const sipConfig = computed(() => {
  return store.getSipConfig;
});
</script>
