<template>
  <div class="content-wrapper">
    <ConnectionManager @connect="connect" @disconnect="disconnect" />
    <Divider />
    <div class="call-wrapper">
      <div>
        <Dialer @call="call" />
      </div>
      <div class="active-calls">
        <ActiveCall
          @hangup="hangup"
          @answer="answer"
          @mute="mute"
          @unmute="unmute"
          @hold="hold"
          @unhold="unhold"
          @send-dtmf="sendDTMF"
          @transfer="transferCall"
          @transfer-supervised="transferCallSupervised"
          @transfer-supervised-cancel="transferSupervisedCancel"
          @transfer-supervised-complete="transferSupervisedComplete"
        />
      </div>
    </div>
  </div>
  <audio ref="audioElement" />
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useSipStore } from '../stores/connection';
import ConnectionManager from './ConnectionManager.vue';
import Dialer from './Dialer.vue';
import ActiveCall from './ActiveCall.vue';
import { useToast } from 'primevue/usetoast';
import { BicomSDK, AlreadyDisconnectedError, NotConnectedError, ConnectionState, StatusEvents, Call } from 'bicom-sdk';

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
      case ConnectionState.AUTHORIZING_PW_PROXY_FAILED:
        toast.add({ severity: 'error', summary: 'Error', detail: 'Authorization failed.', life: 2000 });
        break;
      case ConnectionState.SIP_DISCONNECTED:
        toast.add({ severity: 'warn', summary: 'Warning', detail: 'SIP not connected.', life: 2000 });
        break;
      case ConnectionState.DISCONNECTED:
        toast.add({ severity: 'info', summary: 'Info', detail: 'Connection closed.', life: 2000 });
        break;
    }
  });
  sdk.emitter.on(StatusEvents.CALL_LIST_UPDATED, (calls: Call[]) => {
    store.updateActiveCallsList(calls);
  });
});

function connect(authData: { host: string; email: string; password: string }) {
  try {
    sdk.connect(authData.email, authData.password, authData.host);
  } catch (err: unknown) {
    if (checkIsValidError(err)) {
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
    if (checkIsValidError(err)) {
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

function transferCall(transferData: { id: string; number: string }) {
  sdk.transferCall(transferData.id, transferData.number);
}

function transferCallSupervised(transferData: { id: string; number: string }) {
  sdk.transferCallSupervised(transferData.id, transferData.number);
}

function transferSupervisedCancel(callId: string) {
  sdk.cancelSupervisedTransfer(callId);
}

function transferSupervisedComplete(callId: string) {
  sdk.completeSupervisedTransfer(callId);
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
    if (checkIsValidError(err)) {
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

function checkIsValidError(value: unknown): value is NotConnectedError | AlreadyDisconnectedError {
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
