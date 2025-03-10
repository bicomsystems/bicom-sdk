<template>
  <span class="remote-number">{{ activeCall.connectedName || activeCall.connectedNumber }}</span>
  <template v-if="activeCall.outgoing || checkIsCallEstablished(activeCall)">
    <Button icon="pi pi-times-circle" severity="danger" @click="hangup(activeCall.id)"></Button>
  </template>
  <template v-if="!activeCall?.outgoing">
    <Button v-if="!checkIsCallEstablished(activeCall)" label="Reject" severity="danger" @click="hangup(activeCall.id)"></Button>
    <Button icon="pi pi-phone" severity="success" @click="answer(activeCall.id)"></Button>
  </template>
  <template v-if="checkIsCallEstablished(activeCall)">
    <Button v-if="activeCall.muted" icon="pi pi-microphone" severity="secondary" @click="unmute(activeCall.id)"></Button>
    <Button v-else icon="pi pi-microphone" severity="info" @click="mute(activeCall.id)"></Button>
    <Button v-if="activeCall.onHold" icon="pi pi-play-circle" severity="secondary" @click="unhold(activeCall.id)"></Button>
    <Button v-else icon="pi pi-pause-circle" severity="info" @click="hold(activeCall.id)"></Button>
    <template v-if="recordingEnabled">
      <Button
        v-if="activeCall.recordingState === CallRecordingState.NOT_RECORDING"
        icon="pi pi-stop-circle"
        label="Record"
        severity="danger"
        @click="startRecording(activeCall.id)"
      ></Button>
      <Button
        v-if="activeCall.recordingState === CallRecordingState.RECORDING"
        label="Pause"
        icon="pi pi-pause-circle"
        severity="danger"
        @click="pauseRecording(activeCall.id)"
      ></Button>
      <Button
        v-if="activeCall.recordingState === CallRecordingState.RECORDING_PAUSED"
        label="Resume"
        icon="pi pi-play-circle"
        severity="danger"
        @click="startRecording(activeCall.id)"
      ></Button>
      <Button
        v-if="activeCall.recordingState !== CallRecordingState.NOT_RECORDING"
        label="Stop"
        icon="pi pi-stop-circle"
        severity="danger"
        @click="stopRecording(activeCall.id)"
      ></Button>
    </template>
  </template>
  <DTMFhandler
    class="dtmf-input"
    @send-dtmf="
      (digit: string) => {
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
  <Button v-if="activeCall.confId" label="Participants" @click="participantsModalActive = true"></Button>
  <Dialog v-model:visible="participantsModalActive" modal header="Conference Participants">
    <div id="participants-content-wrapper">
      <div v-for="participant in conferenceParticipants" :key="participant.uid" class="participant">
        <span class="name">
          {{ participant.name }}
        </span>
        <div class="actions">
          <Button label="Kick" severity="danger" @click="sdk.kickParticipantFromConference(participant.conferenceUid, participant.uid)" />
          <Button
            v-if="!participant.muted"
            label="Mute"
            @click="
              () => {
                sdk.muteParticipantInConference(participant.conferenceUid, participant.uid, MuteAction.MUTE);
                participantsModalActive = false;
              }
            "
          />
          <Button
            v-else
            label="Unmute"
            @click="
              sdk.muteParticipantInConference(participant.conferenceUid, participant.uid, MuteAction.UNMUTE);
              participantsModalActive = false;
            "
          />
        </div>
      </div>
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import { Call, CallRecordingState, Conference, ConferenceParticipant, EnhancedService, MuteAction, SIPSessionState } from 'bicom-sdk';
import { computed, ref } from 'vue';
import { useSipStore } from '../stores/connection';
import DTMFhandler from './DTMFhandler.vue';
import TransferCall from './TransferCall.vue';
import { Dialog } from 'primevue';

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
  'start-recording',
  'pause-recording',
  'stop-recording',
]);

const props = defineProps<{
  activeCall: Call;
}>();

const sdk = computed(() => {
  return store.getSdkInstance;
});

const participantsModalActive = ref(false);

const conferences = computed(() => {
  return store.getConferences();
});

const conference = computed(() => {
  return conferences.value.find((conference: Conference) => conference.uid === props.activeCall.confId);
});

const conferenceParticipants = computed<ConferenceParticipant[] | []>(() => {
  if (!conference.value) {
    return [];
  }

  return Array.from(conference.value.participants.values());
});

const recordingEnabled = computed(() => {
  const enhancedServices = store.getEnhancedServices;
  return enhancedServices.includes(EnhancedService.START_CALL_RECORDING);
});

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

function startRecording(callId: string) {
  emit('start-recording', callId);
}

function pauseRecording(callId: string) {
  emit('pause-recording', callId);
}

function stopRecording(callId: string) {
  emit('stop-recording', callId);
}
</script>

<style lang="scss" scoped>
span.remote-number {
  align-self: center;
  font-weight: bold;
  margin-right: 20px;
}

Button {
  font-size: 13px;
  margin: 10px 5px;
}

.dtmf-input,
.transfer-call {
  align-self: center;
  margin-left: 15px;
}

#participants-content-wrapper {
  .participant {
    width: 300px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
