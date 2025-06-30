<template>
  <div v-if="dashboard.answeredCalls">
    <div>Answered calls: {{ dashboard.answeredCalls }}</div>
    <Divider />
  </div>
  <div v-if="dashboard.billing">
    <div>Billing: {{ dashboard.billing }}</div>
    <Divider />
  </div>
  <div v-if="dashboard.callForwarding">
    <div>Call forwarding: {{ dashboard.callForwarding }}</div>
    <Divider />
  </div>
  <div v-if="dashboard.callForwardingNumber">
    <div>Call forwarding number: {{ dashboard.callForwardingNumber }}</div>
    <Divider />
  </div>
  <div v-if="dashboard.callerIdBlocked">
    <div>Caller ID blocked: {{ dashboard.callerIdBlocked }}</div>
    <Divider />
  </div>
  <div v-if="dashboard.dnd">
    <div>DND: {{ dashboard.dnd }}</div>
    <Divider />
  </div>
  <div v-if="dashboard.timeOnCall">
    <div>Time on call: {{ dashboard.timeOnCall }}</div>
    <Divider />
  </div>
  <div v-if="dashboard.totalBill">
    <div>Total bill: {{ dashboard.totalBill }}</div>
    <Divider />
  </div>
  <div v-if="dashboard.totalCalls">
    <div>Total calls: {{ dashboard.totalCalls }}</div>
    <Divider />
  </div>
  <div v-if="dashboard.voicemail">
    <div>Voicemail: {{ dashboard.voicemail }}</div>
    <Divider />
  </div>
  <div v-if="dashboard.extInfo.online">
    <div>Online: {{ dashboard.extInfo.online }}</div>
    <Divider />
  </div>
  <div v-if="dashboard.extInfo.protocol">
    <div>Protocol: {{ dashboard.extInfo.protocol }}</div>
    <Divider />
  </div>
  <div v-for="(contactItem, index) in dashboard.extInfo.contacts" :key="index">
    <div>Contact: {{ contactItem.contact }}</div>
    <div>IP: {{ contactItem.ip }}</div>
    <div>ISO Code: {{ contactItem.isoCode }}</div>
    <div>Online: {{ contactItem.online }}</div>
    <div>Port: {{ contactItem.port }}</div>
    <Divider />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useSdkStore } from '../stores/connection';

const store = useSdkStore();
const dashboard = computed(() => {
  return store.getDashboard;
});
</script>
