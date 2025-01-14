<template>
  <div class="content-wrapper">
    <ConnectionManager @connect="connect" @disconnect="disconnect" />
    <Divider />
    <div class="call-wrapper">
      <div>
        <Dialer @call="call" />
      </div>
      <div class="active-calls">
        <ActiveCall @hangup="hangup" @answer="answer" @mute="mute" @unmute="unmute" @hold="hold" @unhold="unhold" @send-dtmf="sendDTMF" />
      </div>
    </div>
  </div>
  <audio ref="audioElement" />
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useSipStore } from '../stores/sip';
import ConnectionManager from './ConnectionManager.vue';
import Dialer from './Dialer.vue';
import ActiveCall from './ActiveCall.vue';
import { useToast } from 'primevue/usetoast';
import { BicomSDK, AlreadyDisconnectedError, NotConnectedError, ConnectionState, StatusEvents, CallManagerEvents } from 'bicom-sdk';

const store = useSipStore();
const toast = useToast();
const sdk = new BicomSDK();

const audioElement = ref<HTMLAudioElement>();

onMounted(() => {
  sdk.emitter.on(StatusEvents.CONNECTION_STATE_CHANGED, (connectionState: ConnectionState) => {
    store.updateConnectionState(connectionState);
    switch (connectionState) {
      case ConnectionState.CONNECTED:
        toast.add({ severity: 'info', summary: 'Info', detail: 'Connection established.', life: 2000 });
        break;
      case ConnectionState.DISCONNECTED:
        toast.add({ severity: 'info', summary: 'Info', detail: 'Connection closed.', life: 2000 });
        break;
    }
  });
  sdk.emitter.on(StatusEvents.CALL_STATE_CHANGED, (eventData) => {
    switch (eventData.event) {
      case CallManagerEvents.ADDED:
        store.addToActiveCalls(eventData.callData);
        break;
      case CallManagerEvents.REMOVED:
        store.removeFromActiveCalls(eventData.id);
        break;
      case CallManagerEvents.SESSION_ESTABLISHED:
        store.updateActiveCall(eventData.callData);
        break;
    }
  });
});

function connect(authData: { host: string; extensionNumber: string; displayName: string; appName: string; secret: string }) {
  sdk.setAuthData(authData.host, authData.extensionNumber, authData.displayName, authData.appName, authData.secret);
  try {
    sdk.connect();
  } catch (err: unknown) {
    if (isNotConnectedError(err)) {
      const error: NotConnectedError = err;
      if (checkIfErrorHasMessage(error)) {
        showErrorToast(error.message);
      }
    }
  }
}

function call(number: string) {
  try {
    sdk.makeCall(number, audioElement.value);
  } catch (err) {
    if (isNotConnectedError(err)) {
      const error: NotConnectedError = err;
      if (checkIfErrorHasMessage(error)) {
        showErrorToast(error.message);
      }
    }
  }
}

function sendDTMF(params: { callId: string; digit: string }) {
  sdk.sendDTMF(params.callId, params.digit);
}

function answer(callId: string) {
  sdk.answerCall(callId, audioElement.value);
}

function mute(callId: string) {
  sdk.muteCall(callId);
}

function unmute(callId: string) {
  sdk.unmuteCall(callId);
}

function hold(callId: string) {
  sdk.holdCall(callId);
}

function unhold(callId: string) {
  sdk.unholdCall(callId);
}

function hangup(callId: string) {
  sdk.hangup(callId);
}

function disconnect() {
  try {
    sdk.disconnect();
  } catch (err) {
    if (isAlreadyDisconnectedError(err)) {
      const error: AlreadyDisconnectedError = err;
      showErrorToast(error.message);
    } else {
      showErrorToast();
    }
  }
}

function showErrorToast(message?: string) {
  toast.add({
    severity: 'error',
    summary: 'Error',
    detail: message || 'Unknown error!',
    life: 2000,
  });
}

function checkIfErrorHasMessage(err: unknown) {
  return err && typeof err === 'object' && 'message' in err && typeof err.message === 'string';
}

function isNotConnectedError(value: unknown): value is NotConnectedError {
  return typeof value === 'object' && value !== null && 'message' in value;
}

function isAlreadyDisconnectedError(value: unknown): value is AlreadyDisconnectedError {
  return typeof value === 'object' && value !== null && 'message' in value;
}
</script>

<style lang="scss" scoped>
div.content-wrapper {
  padding: 4px;
  padding-top: 20px;
  height: 100%;

  div.call-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
    max-width: 100%;

    div.active-calls {
      display: grid;
    }
  }
}
</style>
