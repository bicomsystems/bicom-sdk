<template>
  <div>IPV6: {{ additionalOptions.ipv6 }}</div>
  <Divider />
  <div>EnableFailover: {{ additionalOptions.enableFailover }}</div>
  <Divider />
  <div>DisableCallback: {{ additionalOptions.disableCallback }}</div>
  <Divider />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useSdkStore } from '../../stores/connection';

const store = useSdkStore();
const additionalOptions = computed(() => {
  return store.getAdditionalOptions;
});
</script>
