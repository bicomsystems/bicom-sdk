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
} from '@bicomsystems/bicom-sdk';
import { computed, onMounted, onBeforeUnmount } from 'vue';
import AppHeader from './components/AppHeader.vue';
import Toast from 'primevue/toast';
import { useToast } from 'primevue';
import { router } from './router';
import { useSdkStore } from './stores/connection';

const store = useSdkStore();
const toast = useToast();

const sdk = computed(() => {
  return store.getSdkInstance;
});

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
    case SipConnectionState.DISCONNECTED:
      toast.add({ severity: 'warn', summary: 'Warning', detail: 'SIP not connected.', life: 2000 });
      break;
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
      break;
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
