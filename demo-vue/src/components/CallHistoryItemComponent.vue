<template>
  <div class="container">
    <div class="my-class">
      <div>{{ callItem.remoteName }} ({{ callItem.remoteNumber }})</div>
      <div class="call-info">
        <i :class="directionIcon" :style="{ color: iconColor }"></i>
        <span>{{ formattedTime }}</span>
      </div>
    </div>
    <Button icon="pi pi-phone" severity="success" variant="text" rounded aria-label="Search" @click="call" />
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import { Direction } from '@bicomsystems/bicom-sdk';
import { CallHistoryItem } from '@bicomsystems/bicom-sdk';

const props = defineProps<{ callItem: CallHistoryItem }>();

const formattedTime = computed(() => {
  const date = new Date(props.callItem.timestamp * 1000);
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
});

const directionIcon = computed(() => {
  switch (props.callItem.direction) {
    case Direction.INCOMING:
      return 'pi pi-arrow-down-left';
    case Direction.MISSED:
      return 'pi pi-times';
    case Direction.OUTGOING:
      return 'pi pi-arrow-up-right';
    default:
      return '';
  }
});

const iconColor = computed(() => {
  switch (props.callItem.direction) {
    case Direction.INCOMING:
      return 'green';
    case Direction.MISSED:
      return 'red';
    case Direction.OUTGOING:
      return 'orange';
    default:
      return '';
  }
});

const emit = defineEmits(['call']);
function call() {
  emit('call', props.callItem.remoteNumber);
}
</script>
<style lang="scss" scoped>
.container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.my-class {
  flex-grow: 1;
}

.call-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

i {
  font-size: 16px;
}
</style>
