<template>
  <div v-for="activeCall in store.getActiveCalls" :key="activeCall.id" class="content-wrapper">
    <ActiveCall :active-call="activeCall" v-bind="attrs"></ActiveCall>
  </div>
</template>

<script setup lang="ts">
import { useSdkStore } from '../stores/connection';
import { useAttrs } from 'vue';
import ActiveCall from './ActiveCall.vue';

const store = useSdkStore();
const attrs = useAttrs();
</script>

<script lang="ts">
export default {
  inheritAttrs: false,
};
</script>

<style lang="scss" scoped>
div.content-wrapper {
  display: flex;
  min-width: fit-content;
}
</style>
