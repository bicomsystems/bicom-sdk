<template>
  <div class="card">
    <Tabs v-model:value="selectedTab" :lazy="true">
      <TabList>
        <Tab :value="ActiveTab.ACTIVE_CALLS">Active Calls</Tab>
        <Tab :value="ActiveTab.DYNAMIC_CONFERENCES">Dynamic Conferences</Tab>
        <Tab :value="ActiveTab.STATIC_CONFERENCES">Static Conferences</Tab>
        <Tab :value="ActiveTab.VOICEMAILS">Voicemails</Tab>
        <Tab :value="ActiveTab.PARKED_CALLS">Parked calls</Tab>
        <Tab :value="ActiveTab.MOBILE_PHONES">Mobile phones</Tab>
        <Tab :value="ActiveTab.PWP_CONFIG">Pwp config</Tab>
        <Tab :value="ActiveTab.USERS">Users</Tab>
        <Tab v-if="isCallHistoryEnabled()" :value="ActiveTab.CALL_HISTORY">Call history</Tab>
        <Tab :value="ActiveTab.DASHBOARD">Dashboard</Tab>
        <Tab :value="ActiveTab.SMS">Sms</Tab>
      </TabList>
      <TabPanels>
        <TabPanel :value="ActiveTab.ACTIVE_CALLS">
          <div>
            <Dialer @call="call" />
            <ActiveCalls v-bind="attrs" />
          </div>
        </TabPanel>
        <TabPanel :value="ActiveTab.DYNAMIC_CONFERENCES">
          <CreateDynamicConference
            @conference-call="
              ($event) => {
                $emit('conference-call', $event);
                selectedTab = ActiveTab.ACTIVE_CALLS;
              }
            "
          />
          <Divider />
          <Conferences :conferences="dynamicConferences" @call="call" />
        </TabPanel>
        <TabPanel :value="ActiveTab.STATIC_CONFERENCES">
          <Conferences :conferences="staticConferences" @call="call" />
        </TabPanel>
        <TabPanel :value="ActiveTab.VOICEMAILS">
          <Voicemails />
        </TabPanel>
        <TabPanel :value="ActiveTab.PARKED_CALLS">
          <ParkedCalls @take-call="takeCall" />
        </TabPanel>
        <TabPanel :value="ActiveTab.MOBILE_PHONES">
          <MobilePhones />
        </TabPanel>
        <TabPanel :value="ActiveTab.PWP_CONFIG">
          <PwpConfig />
        </TabPanel>
        <TabPanel :value="ActiveTab.USERS">
          <Users @call-monitor="callMonitor" />
        </TabPanel>
        <TabPanel v-if="isCallHistoryEnabled()" :value="ActiveTab.CALL_HISTORY">
          <CallHistory @call="call" />
        </TabPanel>
        <TabPanel :value="ActiveTab.DASHBOARD">
          <Dashboard />
        </TabPanel>
        <TabPanel :value="ActiveTab.SMS">
          <SmsTab />
        </TabPanel>
      </TabPanels>
    </Tabs>
  </div>
</template>

<script lang="ts">
export default {
  inheritAttrs: false,
};
</script>

<script setup lang="ts">
import { Conference, SystemFeature } from '@bicomsystems/bicom-sdk';
import Tab from 'primevue/tab';
import TabList from 'primevue/tablist';
import TabPanel from 'primevue/tabpanel';
import TabPanels from 'primevue/tabpanels';
import Tabs from 'primevue/tabs';
import { computed, onMounted, ref, useAttrs } from 'vue';
import { ActiveTab } from '../enums/ActiveTab';
import { useSdkStore } from '../stores/connection';
import ActiveCalls from './ActiveCalls.vue';
import Conferences from './Conferences.vue';
import CreateDynamicConference from './CreateDynamicConference.vue';
import Dialer from './Dialer.vue';
import Voicemails from './Voicemails/Voicemails.vue';
import ParkedCalls from './ParkedCalls.vue';
import MobilePhones from './UserConf/MobilePhones.vue';
import PwpConfig from './PwpConf/PwpConfig.vue';
import Users from './Users/Users.vue';
import CallHistory from './CallHistory.vue';
import Dashboard from './Dashboard.vue';
import SmsTab from './Sms/SmsTab.vue';

const store = useSdkStore();
const attrs = useAttrs();

const emit = defineEmits(['call', 'conference-call', 'call-monitor']);

const selectedTab = ref<ActiveTab>(ActiveTab.ACTIVE_CALLS);

const dynamicConferences = ref<Conference[] | null>(null);
const staticConferences = ref<Conference[] | null>(null);

const sdk = computed(() => {
  return store.getSdkInstance;
});

onMounted(() => {
  dynamicConferences.value = sdk.value.getConferences() || null;
  staticConferences.value = sdk.value.getStaticConferences() || null;
});

function call(number: string) {
  emit('call', number);
  selectedTab.value = ActiveTab.ACTIVE_CALLS;
}

function takeCall(takeCallData: { slot: string }) {
  emit('call', takeCallData.slot);
  selectedTab.value = ActiveTab.ACTIVE_CALLS;
}

function callMonitor(callMonitorNumber: string) {
  emit('call-monitor', callMonitorNumber);
  selectedTab.value = ActiveTab.ACTIVE_CALLS;
}
function isCallHistoryEnabled(): boolean {
  return sdk.value.isFeatureEnabled(SystemFeature.CALL_HISTORY_SYNC);
}
</script>
