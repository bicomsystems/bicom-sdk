<template>
  <div class="container" v-on:click="showExtensionInfoDialog">
    <UserAvatar :avatar="userWithPresence.user.avatar" :presenceStatusIcon="userWithPresence.presence?.statusIcon" />
    <div>
      <div>{{ userWithPresence.user.name }}</div>
      <div>{{ userWithPresence.user.extension }}</div>
    </div>
  </div>
  <Dialog v-model:visible="extensionInfoDialogVisible" modal header="User">
    <div class="extension-info-container">
      <UserAvatar
        :avatar="userWithPresence.user.avatar"
        :presenceStatusIcon="userWithPresence.presence?.statusIcon"
        class="extension-info-avatar"
      />
      <div>
        <h3>User info</h3>
        <div>Name: {{ userWithPresence.user.name }}</div>
        <div>Email: {{ userWithPresence.user.email }}</div>
        <div>User: {{ userWithPresence.user.extension }}</div>
        <div>Dnd: {{ userWithPresence.user.dnd }}</div>
        <div>User id: {{ userWithPresence.user.userId }}</div>
        <div>Location: {{ userWithPresence.user.location }}</div>
        <div>Departments: {{ JSON.stringify(userWithPresence.user.departments) }}</div>
        <div>Mobile phones: {{ JSON.stringify(userWithPresence.user.mobilePhones) }}</div>
        <div>Protocol: {{ userWithPresence.user.protocol }}</div>
        <div>Title: {{ userWithPresence.user.title }}</div>
        <div>Video supported: {{ userWithPresence.user.videoSupported }}</div>
        <div>Voicemail enabled: {{ userWithPresence.user.voicemailEnabled }}</div>
        <div>Description: {{ userWithPresence.user.description }}</div>
        <div>Sms did: {{ userWithPresence.user.smsDid }}</div>
        <div>Suspend: {{ userWithPresence.user.suspend }}</div>
      </div>
      <div v-if="userWithPresence.presence">
        <h3>Presence info</h3>
        <div>Status code: {{ userWithPresence.presence.statusCode }}</div>
        <div>Status message: {{ userWithPresence.presence.statusMessage }}</div>
        <div>Status icon: {{ userWithPresence.presence.statusIcon }}</div>
        <div>Online status: {{ JSON.stringify(userWithPresence.presence.onlineStatus) }}</div>
        <div>Desktop status: {{ JSON.stringify(userWithPresence.presence.desktopStatus) }}</div>
        <div>Mobile status: {{ JSON.stringify(userWithPresence.presence.mobileStatus) }}</div>
        <div>Web status: {{ JSON.stringify(userWithPresence.presence.webStatus) }}</div>
      </div>
      <Button label="Call monitor" @click="callMonitor" v-if="store.getSdkInstance.isServiceEnabled(EnhancedService.CALL_MONITOR)" />
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import { EnhancedService, UserWithPresence } from '@bicomsystems/bicom-sdk';
import UserAvatar from './UserAvatar.vue';
import { ref } from 'vue';
import { useSdkStore } from '../../stores/connection';

const store = useSdkStore();
const props = defineProps<{
  userWithPresence: UserWithPresence;
}>();
const emit = defineEmits(['callMonitor']);

const extensionInfoDialogVisible = ref(false);
const showExtensionInfoDialog = () => {
  extensionInfoDialogVisible.value = true;
};

function callMonitor() {
  const callMonitorPrefixNumber = store.getSdkInstance.getCallMonitoringPrefixNumber();
  emit('callMonitor', '*' + callMonitorPrefixNumber + props.userWithPresence.user.extension);
  extensionInfoDialogVisible.value = false;
}
</script>
<style lang="css">
.container {
  display: flex;
  flex-direction: row;
  gap: 15px;
}
.extension-info-container {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.extension-info-avatar {
  width: 50px;
  margin-top: 5px;
}
</style>
