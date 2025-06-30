<template>
  <div id="app">
    <AppHeader />
    <div class="content">
      <router-view></router-view>
    </div>
    <Toast position="bottom-right" />
  </div>
</template>

<script setup lang="ts">
import {
  AsyncRequestState,
  AsyncRequestEvent,
  Call,
  Conference,
  MobilePhone,
  ParkedCall,
  SdkDataUpdatedEvents,
  Voicemail,
  SipConnectionState,
  PwpConnectionState,
  SdkConnectionsEvents,
  PwpServiceConnectionState,
  SipServiceConnectionState,
  PwpConfigItem,
  ParkingLot,
  SipConfig,
  AdditionalOptions,
  UserWithPresence,
  User,
  ProfileInfo,
  AvailablePresenceStatus,
  BlockCallerId,
  CallHistoryItem,
  CallHistory,
  Dashboard,
  SmsSession,
  SmsMessage,
  SmsSessionInfo,
} from '@bicomsystems/bicom-sdk';
import { computed, onMounted, onBeforeUnmount } from 'vue';
import AppHeader from './components/AppHeader.vue';
import Toast from 'primevue/toast';
import { useToast } from 'primevue';
import { router } from './router';
import { useSdkStore } from './stores/connection';
import { db } from './helpers/db';
import { LocalStorageKeys } from './helpers/LocalStorageKeys';

const store = useSdkStore();
const toast = useToast();

const sdk = computed(() => {
  return store.getSdkInstance;
});
let currentMissedCallsCount: number | undefined = undefined;

onMounted(() => {
  sdk.value.emitter.on(SdkDataUpdatedEvents.VOICEMAIL_LIST_UPDATED, handleNewVoicemails);
  sdk.value.emitter.on(SdkDataUpdatedEvents.CALL_LIST_UPDATED, handleCallListUpdated);
  sdk.value.emitter.on(SdkConnectionsEvents.SIP_SERVICE_CONNECTION_STATE_CHANGED, handleSipConnectionStateChanged);
  sdk.value.emitter.on(SdkConnectionsEvents.PWP_SERVICE_CONNECTION_STATE_CHANGED, handlePwpConnectionStateChanged);
  sdk.value.emitter.on(SdkDataUpdatedEvents.CONFERENCES_LIST_UPDATED, handleConfListUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.PARKED_CALLS_LIST_UPDATED, handleParkedCallsUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.MOBILE_PHONES_LIST_UPDATED, handleMobilePhonesUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.ASYNC_REQUESTS_EVENT, handleAsyncRequestEvent);
  sdk.value.emitter.on(SdkDataUpdatedEvents.PARKING_LOTS_UPDATED, handleParkingLotsUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.SIP_CONFIG_UPDATED, handleSipConfigUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.ADDITIONAL_OPTIONS_UPDATED, handleAdditionalOptionsUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.GLOCOM_SIP_PROXY_UPDATED, handleGlocomSipProxyUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.CONFIG_ITEMS_UPDATED, handleConfigItemsUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.DEPARTMENTS_UPDATED, handleDepartmentsUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.USERS_UPDATED, handleUsersUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.USERS_WITH_PRESENCE_UPDATED, handleUsersWithPresenceUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.ARCHIVED_USERS_UPDATED, handleArchivedUsersUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.AVAILABLE_PRESENCE_STATUSES_UPDATED, handleCustomStatusesUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.PROFILE_INFO_UPDATED, handleProfileInfoUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.BLOCK_CALLER_ID_UPDATED, handleBlockCallerIdUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.CALL_HISTORY_NEW_ITEM, handleCallHistoryNewItem);
  sdk.value.emitter.on(SdkDataUpdatedEvents.CALL_HISTORY_MISSED_CALLS_COUNT, handleCallHistoryMissedCallsCount);
  sdk.value.emitter.on(SdkDataUpdatedEvents.CALL_HISTORY_CLEARED, handleCallHistoryCleared);
  sdk.value.emitter.on(SdkDataUpdatedEvents.DASHBOARD_UPDATED, handleDashboardUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.SMS_SESSIONS_UPDATED, handleSmsSessionsUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.SMS_SESSIONS_DELETED, handleSmsSessionsDeleted);
  sdk.value.emitter.on(SdkDataUpdatedEvents.SMS_MESSAGES_UPDATED, handleSmsMessagesUpdated);
  sdk.value.emitter.on(SdkDataUpdatedEvents.SMS_MESSAGES_DELETED, handleSmsMessagesDeleted);
});

onBeforeUnmount(() => {
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.VOICEMAIL_LIST_UPDATED, handleNewVoicemails);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.CALL_LIST_UPDATED, handleCallListUpdated);
  sdk.value.emitter.removeListener(SdkConnectionsEvents.SIP_SERVICE_CONNECTION_STATE_CHANGED, handleSipConnectionStateChanged);
  sdk.value.emitter.removeListener(SdkConnectionsEvents.PWP_SERVICE_CONNECTION_STATE_CHANGED, handlePwpConnectionStateChanged);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.CONFERENCES_LIST_UPDATED, handleConfListUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.PARKED_CALLS_LIST_UPDATED, handleParkedCallsUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.MOBILE_PHONES_LIST_UPDATED, handleMobilePhonesUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.ASYNC_REQUESTS_EVENT, handleAsyncRequestEvent);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.PARKING_LOTS_UPDATED, handleParkingLotsUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.SIP_CONFIG_UPDATED, handleSipConfigUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.ADDITIONAL_OPTIONS_UPDATED, handleAdditionalOptionsUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.GLOCOM_SIP_PROXY_UPDATED, handleGlocomSipProxyUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.CONFIG_ITEMS_UPDATED, handleConfigItemsUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.DEPARTMENTS_UPDATED, handleDepartmentsUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.USERS_UPDATED, handleUsersUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.USERS_WITH_PRESENCE_UPDATED, handleUsersWithPresenceUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.ARCHIVED_USERS_UPDATED, handleArchivedUsersUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.AVAILABLE_PRESENCE_STATUSES_UPDATED, handleCustomStatusesUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.PROFILE_INFO_UPDATED, handleProfileInfoUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.BLOCK_CALLER_ID_UPDATED, handleBlockCallerIdUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.CALL_HISTORY_NEW_ITEM, handleCallHistoryNewItem);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.CALL_HISTORY_MISSED_CALLS_COUNT, handleCallHistoryMissedCallsCount);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.CALL_HISTORY_CLEARED, handleCallHistoryCleared);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.DASHBOARD_UPDATED, handleDashboardUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.SMS_SESSIONS_UPDATED, handleSmsSessionsUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.SMS_SESSIONS_DELETED, handleSmsSessionsDeleted);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.SMS_MESSAGES_UPDATED, handleSmsMessagesUpdated);
  sdk.value.emitter.removeListener(SdkDataUpdatedEvents.SMS_MESSAGES_DELETED, handleSmsMessagesDeleted);
});

function handleNewVoicemails(voicemails: Voicemail[]) {
  store.setVoicemails(voicemails);
}

function handleCallListUpdated(calls: Call[]) {
  store.updateActiveCallsList(calls);
}

function handleSipConnectionStateChanged(connectionState: SipServiceConnectionState) {
  store.updateSipConnectionState(connectionState);
  switch (connectionState.state) {
    case SipConnectionState.DISCONNECTED: {
      let detail = 'SIP not connected';
      if (connectionState.message) {
        detail = detail + ':' + connectionState.message;
      }
      toast.add({ severity: 'warn', summary: 'Warning', detail: detail, life: 2000 });
      break;
    }
    case SipConnectionState.CONNECTING:
      toast.add({ severity: 'info', summary: 'Info', detail: 'Connecting SIP', life: 2000 });
      break;
    case SipConnectionState.CONNECTED:
      toast.add({ severity: 'info', summary: 'Info', detail: 'SIP Connected', life: 2000 });
      break;
  }
}

function handlePwpConnectionStateChanged(connectionState: PwpServiceConnectionState) {
  store.updatePwpConnectionState(connectionState);
  switch (connectionState.state) {
    case PwpConnectionState.DISCONNECTED: {
      let detail = 'Disconnected';
      if (connectionState.errorCode) {
        detail = detail + ' with error code ' + connectionState.errorCode;
      }
      if (connectionState.message) {
        detail = detail + ' message ' + connectionState.message;
      }
      toast.add({ severity: 'warn', summary: 'Warning', detail: detail, life: 2000 });
      break;
    }
    case PwpConnectionState.CONNECTING:
      toast.add({ severity: 'info', summary: 'Info', detail: 'Connecting', life: 2000 });
      break;

    case PwpConnectionState.CONNECTED:
      storeEnhancedServices();
      router.push({ name: 'Home' });
      toast.add({ severity: 'info', summary: 'Info', detail: 'Connected', life: 2000 });

      initializeCallHistory();
      initializeSms();
      break;
  }
}

function initializeCallHistory() {
  db.callHistory.get(0).then((item) => {
    if (item !== undefined && item.chatUserId === sdk.value.profileInfo.chatUserId) {
      sdk.value.fetchCallHistory(item.syncTimestamp).then((callHistory: CallHistory) => {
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
      });
    } else {
      sdk.value.fetchCallHistory(0).then((result) => {
        const callHistory = result as CallHistory;
        callHistory.id = 0;
        store.setCallHistory(callHistory);
        db.callHistory.put(callHistory);
      });
    }
  });
}

async function initializeSms() {
  const storedSmsSessions = await db.smsSessions.toArray();
  const storedMessages = await db.smsMessages.toArray();
  const syncTimestapString = localStorage.getItem(LocalStorageKeys.SMS_SYNC_TIMESTAP);
  const syncTimestamp = syncTimestapString ? Number(syncTimestapString) : 0;
  try {
    const newSyncTimestamp = await sdk.value.initializeSms(storedSmsSessions, storedMessages, syncTimestamp);
    localStorage.setItem(LocalStorageKeys.SMS_SYNC_TIMESTAP, newSyncTimestamp.toString());
  } catch (err) {
    toast.add({ severity: 'error', summary: 'Error', detail: err.message ? err.message : 'Initialize sms failed', life: 2000 });
  }
}

function storeEnhancedServices() {
  if (!sdk.value) {
    return;
  }
  const enhancedServices = sdk.value.getEnabledServices();
  store.setEnhancedServices(enhancedServices);
}

function handleConfListUpdated(confs: Conference[]) {
  store.setConferences(confs);
}

function handleParkedCallsUpdated(parkedCalls: ParkedCall[]) {
  store.setParkedCalls(parkedCalls);
}

function handleMobilePhonesUpdated(mobilePhones: MobilePhone[]) {
  store.setMobilePhones(mobilePhones);
}

function handleAsyncRequestEvent(asyncRequestEvent: AsyncRequestEvent) {
  if (asyncRequestEvent.actionName === 'CallbackAction' && asyncRequestEvent.state === AsyncRequestState.FAILED) {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Callback failed ' + asyncRequestEvent.stateText, life: 2000 });
  }
}

function handleConfigItemsUpdated(configItems: PwpConfigItem[]) {
  store.setConfigItems(configItems);
}

function handleParkingLotsUpdated(parkingLots: ParkingLot[]) {
  store.setParkingLots(parkingLots);
}

function handleSipConfigUpdated(sipConfig: SipConfig) {
  store.setSipConfig(sipConfig);
}

function handleAdditionalOptionsUpdated(options: AdditionalOptions) {
  store.setAdditionalOptions(options);
}

function handleGlocomSipProxyUpdated(sipProxy: string) {
  store.setGlocomSipProxy(sipProxy);
}

function handleDepartmentsUpdated(departments: string[]) {
  store.setDepartments(departments);
}

function handleUsersUpdated(users: User[]) {
  store.setUsers(users);
}

function handleUsersWithPresenceUpdated(usersWithPresence: UserWithPresence[]) {
  store.setUsersWithPresence(usersWithPresence);
}

function handleArchivedUsersUpdated(archivedUsers: User[]) {
  store.setArchivedUsers(archivedUsers);
}

function handleCustomStatusesUpdated(availablePresenceStatuses: AvailablePresenceStatus[]) {
  store.setAvailablePresenceStatuses(availablePresenceStatuses);
}

function handleProfileInfoUpdated(profileInfo: ProfileInfo) {
  store.setProfileInfo(profileInfo);
}

function handleBlockCallerIdUpdated(blockCallerId: BlockCallerId) {
  store.setBlockCallerId(blockCallerId);
}

function handleDashboardUpdated(dashboard: Dashboard) {
  store.setDashboard(dashboard);
}

function handleCallHistoryCleared(timestamp: number) {
  db.callHistory.get(0).then((item) => {
    if (item !== undefined) {
      const clearedCallHistory: CallHistory = {
        id: 0,
        calls: [],
        lastDeleted: timestamp,
        missedCallsCount: 0,
        syncTimestamp: timestamp,
        chatUserId: sdk.value.profileInfo.extension,
      };
      store.setCallHistory(clearedCallHistory);
      db.callHistory.put(clearedCallHistory);
    }
  });
}

function handleCallHistoryMissedCallsCount(count: number) {
  currentMissedCallsCount = count;
  db.callHistory.get(0).then((item) => {
    if (item !== undefined) {
      const missedCallsCountCallHistory: CallHistory = {
        id: 0,
        calls: item.calls,
        lastDeleted: item.lastDeleted,
        missedCallsCount: count,
        syncTimestamp: item.syncTimestamp,
        chatUserId: sdk.value.profileInfo.extension,
      };

      store.setCallHistory(missedCallsCountCallHistory);
      db.callHistory.put(missedCallsCountCallHistory);
    }
  });
}

function handleCallHistoryNewItem(callHistoryItem: CallHistoryItem) {
  db.callHistory.get(0).then((item) => {
    if (item !== undefined) {
      const updatedCalls: CallHistoryItem[] = [callHistoryItem, ...item.calls];

      let missedCallsCount = currentMissedCallsCount;
      if (missedCallsCount === undefined) {
        missedCallsCount = item.missedCallsCount;
      }

      const callHistoryWithNewItem: CallHistory = {
        id: 0,
        calls: updatedCalls,
        lastDeleted: item.lastDeleted,
        missedCallsCount: missedCallsCount,
        syncTimestamp: callHistoryItem.timestamp,
        chatUserId: sdk.value.profileInfo.extension,
      };

      store.setCallHistory(callHistoryWithNewItem);
      db.callHistory.put(callHistoryWithNewItem);
    }
  });
}

function handleSmsSessionsUpdated(smsSessions: SmsSession[]) {
  store.setSmsSessions(smsSessions);
  smsSessions.forEach((smsSession) => {
    db.smsSessions.put(smsSession.info, smsSession.info.sessionId);
  });
}

function handleSmsSessionsDeleted(sessionIds: string[]) {
  db.smsSessions.bulkDelete(sessionIds);
}

function handleSmsMessagesUpdated(messages: SmsMessage[]) {
  messages.forEach((message) => {
    db.smsMessages.put(message, [message.messageUid, message.sessionId]);
  });
}

function handleSmsMessagesDeleted(sessionId: string, messageIds: string[]) {
  const deleteKeys = messageIds.map((messageId) => {
    return [messageId, sessionId];
  });
  db.smsMessages.bulkDelete(deleteKeys);
}
</script>

<style>
#app {
  height: 100vh;
  font-family:
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    Oxygen,
    Ubuntu,
    Cantarell,
    'Open Sans',
    'Helvetica Neue',
    sans-serif;
}

.content {
  height: calc(100% - 70px);
}
</style>
