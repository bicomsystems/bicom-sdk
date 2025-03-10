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
import { Call, Conference, ConnectionState, StatusEvents, Voicemail } from 'bicom-sdk';
import { computed, onMounted, onBeforeUnmount } from 'vue';
import AppHeader from './components/AppHeader.vue';
import Toast from 'primevue/toast';
import { useSipStore } from './stores/connection';
import { useToast } from 'primevue';
import { router } from './router';

const store = useSipStore();
const toast = useToast();

const sdk = computed(() => {
  return store.getSdkInstance;
});

onMounted(() => {
  sdk.value.emitter.on(StatusEvents.VOICEMAIL_LIST_UPDATED, handleNewVoicemails);
  sdk.value.emitter.on(StatusEvents.CALL_LIST_UPDATED, handleCallListUpdated);
  sdk.value.emitter.on(StatusEvents.CONNECTION_STATE_CHANGED, handleConnectionStateChanged);
  sdk.value.emitter.on(StatusEvents.CONFERENCES_LIST_UPDATED, handleConfListUpdated);
});

onBeforeUnmount(() => {
  sdk.value.emitter.removeListener(StatusEvents.VOICEMAIL_LIST_UPDATED, handleNewVoicemails);
  sdk.value.emitter.removeListener(StatusEvents.CALL_LIST_UPDATED, handleCallListUpdated);
  sdk.value.emitter.removeListener(StatusEvents.CONNECTION_STATE_CHANGED, handleConnectionStateChanged);
  sdk.value.emitter.removeListener(StatusEvents.CONFERENCES_LIST_UPDATED, handleConfListUpdated);
});

function handleNewVoicemails(voicemails: Voicemail[]) {
  store.setVoicemails(voicemails);
}

function handleCallListUpdated(calls: Call[]) {
  store.updateActiveCallsList(calls);
}

function handleConnectionStateChanged(connectionState: ConnectionState) {
  store.updateConnectionState(connectionState);
  switch (connectionState) {
    case ConnectionState.CONNECTED: {
      storeEnhancedServices();
      toast.add({ severity: 'info', summary: 'Info', detail: 'Connection established.', life: 2000 });
      router.push({ name: 'Home' });
      break;
    }
    case ConnectionState.AUTHORIZING_PW_PROXY_FAILED:
      toast.add({ severity: 'error', summary: 'Error', detail: 'Authorization failed.', life: 2000 });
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
