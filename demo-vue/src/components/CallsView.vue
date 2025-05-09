<template>
  <CallTabs
    @call="call"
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
    @park-call="parkCall"
    @start-recording="startRecording"
    @pause-recording="pauseRecording"
    @stop-recording="stopRecording"
    @conference-call="createConferenceCall"
    @take-call="takeCall"
    @call-monitor="callMonitor"
  />
  <audio ref="audioElement" />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSdkStore } from '../stores/connection';
import { NotConnectedError, Device } from '@bicomsystems/bicom-sdk';
import { checkIfErrorHasMessage, checkIsValidError } from '../helpers/ErrorMessageHelpers';
import { showErrorToast } from '../helpers/ErrorMessageHelpers';
import CallTabs from './CallTabs.vue';
import { useToast } from 'primevue';

const store = useSdkStore();
const sdk = computed(() => store.getSdkInstance);
const toast = useToast();
const audioElement = ref<HTMLAudioElement>();

function call(number: string) {
  try {
    if (!sdk.value) {
      return;
    }
    sdk.value.makeCall(number, audioElement.value);
  } catch (err) {
    if (checkIsValidError(err)) {
      const error: NotConnectedError = err;
      if (checkIfErrorHasMessage(error)) {
        showErrorToast(toast, error.message);
      }
    }
  }
}

function sendDTMF(params: { callId: string; digit: string }) {
  if (!sdk.value) {
    return;
  }
  sdk.value.sendDTMF(params.callId, params.digit);
}

function parkCall(parkCallData: { id: string; slot?: string }) {
  if (!sdk.value) {
    return;
  }
  sdk.value.parkCall(parkCallData.id, parkCallData.slot, sdk.value.profileInfo.tenantCode);
}

function takeCall(takeCallData: { slot: string }) {
  if (!sdk.value) {
    return;
  }
  call(takeCallData.slot);
}

function transferCall(transferData: { id: string; number: string }) {
  if (!sdk.value) {
    return;
  }
  sdk.value.transferCall(transferData.id, transferData.number);
}

function transferCallSupervised(transferData: { id: string; number: string }) {
  if (!sdk.value) {
    return;
  }
  sdk.value.transferCallSupervised(transferData.id, transferData.number);
}

function transferSupervisedCancel(callId: string) {
  if (!sdk.value) {
    return;
  }
  sdk.value.cancelSupervisedTransfer(callId);
}

function transferSupervisedComplete(callId: string) {
  if (!sdk.value) {
    return;
  }
  sdk.value.completeSupervisedTransfer(callId);
}

function startRecording(callId: string) {
  if (!sdk.value) {
    return;
  }
  sdk.value.startCallRecording(callId);
}

function pauseRecording(callId: string) {
  if (!sdk.value) {
    return;
  }
  sdk.value.pauseCallRecording(callId);
}

function stopRecording(callId: string) {
  if (!sdk.value) {
    return;
  }
  sdk.value.stopCallRecording(callId);
}

function answer(callId: string) {
  if (!sdk.value) {
    return;
  }
  sdk.value.answerCall(callId, audioElement.value);
}

function mute(callId: string) {
  if (!sdk.value) {
    return;
  }
  sdk.value.muteCall(callId);
}

function unmute(callId: string) {
  if (!sdk.value) {
    return;
  }
  sdk.value.unmuteCall(callId);
}

function hold(callId: string) {
  if (!sdk.value) {
    return;
  }
  sdk.value.holdCall(callId);
}

function unhold(callId: string) {
  if (!sdk.value) {
    return;
  }
  sdk.value.unholdCall(callId);
}

function hangup(callId: string) {
  if (!sdk.value) {
    return;
  }
  sdk.value.hangup(callId);
}

function createConferenceCall(data: { extensions: string[]; fromNumber: string }) {
  if (!sdk.value) {
    return;
  }

  sdk.value.startDynamicConference('', data.fromNumber, Device.SOFTPHONE, data.extensions).catch((err) => {
    showErrorToast(toast, err.message);
  });
}

function callMonitor(callMonitorNumber: string) {
  call(callMonitorNumber);
}
</script>

<style lang="scss" scoped></style>
