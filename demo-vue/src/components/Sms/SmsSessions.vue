<template>
  <div class="sms-sessions-list">
    <Toast position="bottom-right" />
    <Dialog v-model:visible="newSessionNumberDialogVisible" modal header="Enter number">
      <div>
        <InputText v-model="newSessionNumber" class="input-box" autocomplete="off" placeholder="Number" />
        <Button label="Create session" @click="createNewSmsSession" />
      </div>
    </Dialog>
    <Button label="New session" @click="showNewSessionDialog" />
    <VirtualScroller v-if="smsSessions?.length !== 0" :items="smsSessions" :item-size="50" class="sms-list-scroll">
      <template #item="{ item }">
        <div class="sms-session-item">
          <div>{{ item.info.remoteNumber }}</div>
          <div>{{ item.info.unreadCount }}</div>
          <div class="sms-action-buttons">
            <Button label="Show" @click="showSmsSession(item)" />
            <Button label="Delete" severity="danger" @click="deleteSmsSession(item)" />
          </div>
        </div>
      </template>
    </VirtualScroller>
  </div>
</template>

<script setup lang="ts">
import { InputText, useToast } from 'primevue';
import { useSdkStore } from '../../stores/connection';
import { computed, ref } from 'vue';
import { SmsSession } from '@bicomsystems/bicom-sdk';
import Toast from 'primevue/toast';

const store = useSdkStore();
const newSessionNumberDialogVisible = ref(false);
const newSessionNumber = ref('');
const smsSessions = computed(() => {
  return store.getSmsSessions;
});
const emit = defineEmits(['showSmsSession']);
const toast = useToast();

function createNewSmsSession() {
  newSessionNumberDialogVisible.value = false;
  store.getSdkInstance
    .smsSession(newSessionNumber.value)
    .then((smsSession) => {
      showSmsSession(smsSession);
    })
    .catch((err) => {
      const detail = err.message ? err.message : 'Creating sms session failed';
      toast.add({ severity: 'warn', summary: 'Warning', detail: detail, life: 2000 });
    });
}

function showNewSessionDialog() {
  newSessionNumber.value = '';
  newSessionNumberDialogVisible.value = true;
}

function showSmsSession(smsSession: SmsSession) {
  emit('showSmsSession', smsSession);
}

function deleteSmsSession(smsSession: SmsSession) {
  smsSession.deleteSession();
}
</script>

<style lang="css">
.sms-sessions-list {
  display: flex;
  flex-direction: column;
  flex-grow: 0.4;
}

.sms-session-item {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 15px;
  margin: 15px;
  height: 50px;
  align-items: center;
}

.sms-list-scroll {
  width: 100%;
  height: 100vh;
}

.sms-action-buttons {
  display: flex;
  gap: 15px;
  height: 40px;
}
</style>
