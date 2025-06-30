<template>
  <div class="sms-tab">
    <SmsSessions @show-sms-session="showSmsSession"></SmsSessions>
    <SmsSessionComponent v-if="selectedSmsSession" :sms-session="selectedSmsSession"></SmsSessionComponent>
  </div>
</template>

<script setup lang="ts">
import { SmsSession } from '@bicomsystems/bicom-sdk';
import SmsSessions from './SmsSessions.vue';
import SmsSessionComponent from './SmsSessionComponent.vue';
import { ref } from 'vue';

const selectedSmsSession = ref<SmsSession>();

function showSmsSession(smsSession: SmsSession) {
  selectedSmsSession.value = smsSession;
}
</script>

<style lang="css">
.sms-tab {
  display: flex;
  flex-direction: row;
  gap: 15px;
  height: 100vh;
}
</style>
