<template>
  <div v-for="activeCall in store.getActiveCalls" :key="activeCall.id" class="content-wrapper">
    <span class="remote-number">{{ activeCall.connectedName || activeCall.connectedNumber }}</span>
    <template v-if="activeCall.outgoing || checkIsCallEstablished(activeCall)">
      <Button label="Hang up" severity="danger" @click="hangup(activeCall.id)"></Button>
    </template>
    <template v-if="!activeCall?.outgoing">
      <Button v-if="!checkIsCallEstablished(activeCall)" label="Reject" severity="danger" @click="hangup(activeCall.id)"></Button>
      <Button label="Answer" severity="success" @click="answer(activeCall.id)"></Button>
    </template>
    <template v-if="checkIsCallEstablished(activeCall)">
      <Button v-if="activeCall.muted" label="Unmute" severity="secondary" @click="unmute(activeCall.id)"></Button>
      <Button v-else label="Mute" severity="info" @click="mute(activeCall.id)"></Button>
      <Button v-if="activeCall.onHold" label="Unhold" severity="secondary" @click="unhold(activeCall.id)"></Button>
      <Button v-else label="Hold" severity="info" @click="hold(activeCall.id)"></Button>
    </template>
    <DTMFhandler
      class="dtmf-input"
      @send-dtmf="
        (digit) => {
          sendDTMF(activeCall.id, digit);
        }
      "
    />
    <TransferCall
      class="transfer-call"
      :call="activeCall"
      @transfer="transfer"
      @transfer-supervised="transferSupervised"
      @transfer-supervised-cancel="transferSupervisedCancel"
      @transfer-supervised-complete="transferSupervisedComplete"
    ></TransferCall>
  </div>
</template>

<script setup lang="ts">
import { SIPSessionState, Call } from 'bicom-sdk';
import { useSipStore } from '../stores/connection';
import DTMFhandler from './DTMFhandler.vue';
import TransferCall from './TransferCall.vue';

const store = useSipStore();
const emit = defineEmits([
  'hangup',
  'mute',
  'unmute',
  'hold',
  'unhold',
  'answer',
  'reject',
  'send-dtmf',
  'transfer',
  'transfer-supervised',
  'transfer-supervised-cancel',
  'transfer-supervised-complete',
]);

function checkIsCallEstablished(call: Call) {
  return call.state === SIPSessionState.Established;
}

function sendDTMF(callId: string, digit: string) {
  emit('send-dtmf', {
    callId: callId,
    digit: digit,
  });
}

function transfer(transferData: { id: string; number: string }) {
  emit('transfer', transferData);
}

function transferSupervised(transferData: { id: string; number: string }) {
  emit('transfer-supervised', transferData);
}

function transferSupervisedCancel(callId: string) {
  emit('transfer-supervised-cancel', callId);
}

function transferSupervisedComplete(callId: string) {
  emit('transfer-supervised-complete', callId);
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
    font-size: 13px;
    margin: 10px 5px;
    width: 80px;
  }

  .dtmf-input,
  .transfer-call {
    margin: auto;
    margin-left: 15px;
  }
}
</style>
