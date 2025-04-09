<template>
  <div v-if="props.conferences === null || !props.conferences.length">No active conferences</div>
  <div
    v-for="conference in props.conferences"
    v-else
    :key="conference.uid"
    class="content-wrapper"
    :class="{ hover: hovered }"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
    @click="$emit('call', conference.number)"
  >
    <div class="details">
      <div>{{ conference.name }} - {{ conference.number }}</div>
      <i class="pi pi-phone"></i>
    </div>
    <Divider />
  </div>
</template>
<script setup lang="ts">
import { Conference } from '@bicomsystems/bicom-sdk';
import { Divider } from 'primevue';
import { ref } from 'vue';

const props = defineProps<{
  conferences: Conference[] | null;
}>();

const hovered = ref(false);

defineEmits(['call']);
</script>

<style lang="scss" scoped>
div.content-wrapper {
  width: 40%;
  &:hover {
    cursor: pointer;
    opacity: 0.8;
    color: #55b685;
  }
  div.details {
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    font-size: 1.1em;
  }
}
</style>
