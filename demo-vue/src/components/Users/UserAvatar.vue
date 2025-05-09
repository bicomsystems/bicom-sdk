<template>
  <div>
    <OverlayBadge :severity="badgeSeverity" class="inline-flex">
      <Avatar v-if="avatarUri" :image="avatarUri" class="mr-2" size="large" shape="circle" />
      <Avatar
        v-if="!avatarUri"
        icon="pi pi-user"
        class="mr-2"
        size="large"
        style="background-color: #ece9fc; color: #2a1261"
        shape="circle"
      />
    </OverlayBadge>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useSdkStore } from '../../stores/connection';
import { StatusIcon } from '@bicomsystems/bicom-sdk';

const avatarUri = ref<string>();
const store = useSdkStore();

const props = defineProps<{
  avatar?: string;
  presenceStatusIcon?: StatusIcon;
}>();

const badgeSeverity = ref<'success' | 'info' | 'warning' | 'danger' | 'secondary' | 'contrast' | null | undefined>(undefined);

watch(
  props,
  () => {
    switch (props.presenceStatusIcon) {
      case StatusIcon.AVAILABLE: {
        badgeSeverity.value = 'success';
        break;
      }
      case StatusIcon.BUSY: {
        badgeSeverity.value = 'danger';
        break;
      }
      case StatusIcon.DND: {
        badgeSeverity.value = 'danger';
        break;
      }
      case StatusIcon.AWAY: {
        badgeSeverity.value = 'warning';
        break;
      }
      case StatusIcon.OFFLINE: {
        badgeSeverity.value = undefined;
        break;
      }
      case StatusIcon.ON_CALL: {
        badgeSeverity.value = 'contrast';
        break;
      }
    }

    if (!props.avatar) {
      return;
    }

    store.getSdkInstance.downloadAvatar(props.avatar).then((imageUri) => {
      avatarUri.value = imageUri;
    });
  },
  { immediate: true },
);
</script>
