<template>
  <div>
    <Dialog v-model:visible="clearCallHistoryDialogVisible" modal header="Delete call history">
      <div>
        <p>Are you sure you want to delete all entries from call history?</p>
      </div>
      <div class="center-buttons">
        <Button label="Cancel" variant="text" @click="onCancelButtonClicked" />
        <Button label="Delete" severity="danger" variant="text" @click="onDeleteButtonClicked" />
      </div>
    </Dialog>
    <Toolbar class="toolbar-style">
      <template #start>
        <h3 v-if="callHistory?.missedCallsCount > 0">Missed calls: {{ callHistory?.missedCallsCount }}</h3>
      </template>

      <template #end>
        <Button
          class="mr-2 button-margin"
          icon="pi pi-refresh"
          rounded
          aria-label="Refresh"
          severity="primary"
          @click="fetchCallHistory(callHistory?.syncTimestamp || 0, 50)"
        />
        <Button class="mr-2 button-margin" icon="pi pi-check" rounded aria-label="Check" severity="success" @click="markCallHistorySeen" />
        <Button class="mr-2 button-margin" icon="pi pi-trash" rounded aria-label="Delete" severity="danger" @click="onTrashButtonClicked" />
      </template>
    </Toolbar>
    <div v-for="(callItem, index) in callHistory?.calls" :key="index">
      <CallHistoryItemComponent :call-item="callItem" @call="call" />
      <Divider />
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue';
import Toolbar from 'primevue/toolbar';
import { useSdkStore } from '../stores/connection';
import { useToast } from 'primevue';
import { db } from '../helpers/db';
import { CallHistoryItem, CallHistory } from '@bicomsystems/bicom-sdk';
import CallHistoryItemComponent from './CallHistoryItemComponent.vue';

const store = useSdkStore();
const callHistory = computed(() => {
  return store.getCallHistory;
});
const sdk = computed(() => store.getSdkInstance);
const clearCallHistoryDialogVisible = ref(false);
const toast = useToast();

function onTrashButtonClicked() {
  clearCallHistoryDialogVisible.value = true;
}

function fetchCallHistory(lastFetchedTimestamp: number, callHistoryLimit?: number) {
  sdk.value
    .fetchCallHistory(lastFetchedTimestamp, callHistoryLimit)
    .then((callHistory) => {
      db.callHistory.get(0).then((item) => {
        if (item !== undefined && item.chatUserId === sdk.value.profileInfo.chatUserId) {
          const newList: CallHistoryItem[] = [...item.calls, ...callHistory.calls];
          const newCallHistoryItem: CallHistory = {
            id: 0,
            calls: newList,
            lastDeleted: callHistory.lastDeleted,
            missedCallsCount: callHistory.missedCallsCount,
            syncTimestamp: callHistory.syncTimestamp,
            chatUserId: sdk.value.profileInfo.chatUserId,
          };
          store.setCallHistory(newCallHistoryItem);
          db.callHistory.put(newCallHistoryItem);
        } else {
          callHistory.id = 0;
          store.setCallHistory(callHistory);
          db.callHistory.put(callHistory);
        }
      });
      toast.add({ severity: 'success', summary: 'Success', detail: 'Call history successfully fetched.', life: 2000 });
    })
    .catch(() => {
      toast.add({ severity: 'error', summary: 'Error', detail: 'Nothing to fetch!', life: 2000 });
    });
}

function markCallHistorySeen() {
  sdk.value
    .seenCallHistory()
    .then(() => {
      toast.add({ severity: 'success', summary: 'Success', detail: 'Missed calls marked as seen', life: 2000 });
    })
    .catch(() => {
      toast.add({ severity: 'error', summary: 'Error', detail: 'No missed calls to be marked as seen!', life: 2000 });
    });
}

function onCancelButtonClicked() {
  clearCallHistoryDialogVisible.value = false;
}

function onDeleteButtonClicked() {
  sdk.value.clearCallHistory();
  clearCallHistoryDialogVisible.value = false;
}

const emit = defineEmits(['call']);
function call(extensionNumber: string) {
  emit('call', extensionNumber);
}
</script>

<style lang="scss" scoped>
.button-margin {
  margin: 4px;
}

.toolbar-style {
  margin-bottom: 30px;
}

.center-buttons {
  display: flex;
  justify-content: center;
  gap: 10px;
}
</style>
