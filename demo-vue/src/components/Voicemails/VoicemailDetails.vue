<template>
  <div class="voicemail-details">
    <div class="info">
      <span class="sender">{{ voicemail.callerId }}</span>
      <span class="duration">{{ getFormattedDuration() }}</span>
    </div>
    <div class="actions">
      <Button label="Download" @click="download"></Button>
      <Button label="Move" severity="warn" @click="move"></Button>
      <Button label="Delete" severity="danger" @click="remove"></Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Voicemail, VoicemailDownload, VoicemailFolder } from 'bicom-sdk';
import { computed } from 'vue';
import { useSipStore } from '../../stores/connection';

const store = useSipStore();

const props = defineProps<{
  voicemail: Voicemail;
}>();

const sdk = computed(() => {
  return store.getSdkInstance;
});

const moveDestination = computed(() => {
  return props.voicemail.location === VoicemailFolder.NEW ? VoicemailFolder.OLD : VoicemailFolder.NEW;
});

function getFormattedDuration() {
  const minute = Math.floor(props.voicemail.duration / 60);
  let seconds: string | number = props.voicemail.duration - minute * 60;
  seconds = seconds <= 9 ? '0' + seconds : seconds;
  return minute + ':' + seconds;
}

async function download() {
  sdk.value.downloadVoicemail(props.voicemail.fileName, props.voicemail.location).then((voicemailData: VoicemailDownload) => {
    const fileData = 'data:audio/wav;base64,' + voicemailData.fileBase64Content;
    const a = document.createElement('a');
    a.href = fileData;
    a.download = voicemailData.fileName + '.wav';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  });
}

function move() {
  sdk.value.moveVoicemail([props.voicemail.fileName], props.voicemail.location, moveDestination.value);
}

function remove() {
  sdk.value.deleteVoicemail([props.voicemail.fileName], props.voicemail.location);
}
</script>

<style lang="scss" scoped>
div.voicemail-details {
  width: 50%;
  display: flex;
  justify-content: space-between;
  div.info {
    display: flex;
    flex-direction: column;

    span.sender {
      font-weight: 600;
    }
    span.duration {
      font-size: 0.9em;
      font-weight: 300;
    }
  }
  div.actions {
    display: flex;
    gap: 10px;
  }
}
</style>
