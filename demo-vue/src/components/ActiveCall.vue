<template>
  <div v-for="activeCall in store.getActiveCalls" :key="activeCall.id" class="content-wrapper">
    <span class="remote-number">{{ activeCall.connectedNumber }}</span>
    <template v-if="activeCall.outgoing || checkIsCallEstablished(activeCall)">
      <Button label="Hangup" severity="danger" @click="hangup(activeCall.id)"></Button>
    </template>
    <template v-if="!activeCall?.outgoing">
      <Button v-if="!checkIsCallEstablished(activeCall)" label="Reject" severity="danger" @click="hangup(activeCall.id)"></Button>
      <Button label="Answer" severity="success" @click="answer(activeCall.id)"></Button>
    </template>
    <template v-if="checkIsCallEstablished(activeCall)">
      <Button label="Mute" severity="info" @click="mute(activeCall.id)"></Button>
      <Button label="Unmute" severity="secondary" @click="unmute(activeCall.id)"></Button>
      <Button label="Hold" severity="info" @click="hold(activeCall.id)"></Button>
      <Button label="Unhold" severity="secondary" @click="unhold(activeCall.id)"></Button>
    </template>
    <DTMFhandler
      class="dtmf-input"
      @send-dtmf="
        (digit) => {
          sendDTMF(activeCall.id, digit);
        }
      "
    />
  </div>
</template>

<script setup lang="ts">
import { SIPSessionState, Call } from 'bicom-sdk';
import { useSipStore } from '../stores/sip';
import DTMFhandler from './DTMFhandler.vue';

const store = useSipStore();
const emit = defineEmits(['hangup', 'mute', 'unmute', 'hold', 'unhold', 'answer', 'reject', 'send-dtmf']);

function checkIsCallEstablished(call: Call) {
  return call.state === SIPSessionState.Established;
}

function sendDTMF(callId: string, digit: string) {
  emit('send-dtmf', {
    callId: callId,
    digit: digit,
  });
}

function hangup(callId: string) {
  emit('hangup', callId);
}

function answer(callId: string) {
  emit('answer', callId);
}

function mute(callId: string) {
  emit('mute', callId);
}

function unmute(callId: string) {
  emit('unmute', callId);
}

function hold(callId: string) {
  emit('hold', callId);
}

function unhold(callId: string) {
  emit('unhold', callId);
}
</script>

<style lang="scss" scoped>
div.content-wrapper {
  display: flex;
  min-width: fit-content;

  span.remote-number {
    align-self: center;
    font-weight: bold;
    margin-right: 20px;
  }

  Button {
    font-size: 14px;
    margin: 10px 5px;
    min-width: 60px;
  }

  .dtmf-input {
    margin: auto;
    margin-left: 15px;
  }
}
</style>
