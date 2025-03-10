<template>
  <div class="card">
    <Tabs v-model:value="selectedTab">
      <TabList>
        <Tab :value="ActiveTab.ACTIVE_CALLS">Active Calls</Tab>
        <Tab :value="ActiveTab.DYNAMIC_CONFERENCES">Dynamic Conferences</Tab>
        <Tab :value="ActiveTab.STATIC_CONFERENCES">Static Conferences</Tab>
        <Tab :value="ActiveTab.VOICEMAILS">Voicemails</Tab>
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
import { Conference } from 'bicom-sdk';
import Tab from 'primevue/tab';
import TabList from 'primevue/tablist';
import TabPanel from 'primevue/tabpanel';
import TabPanels from 'primevue/tabpanels';
import Tabs from 'primevue/tabs';
import { computed, onMounted, ref, useAttrs } from 'vue';
import { ActiveTab } from '../enums/ActiveTab';
import { useSipStore } from '../stores/connection';
import ActiveCalls from './ActiveCalls.vue';
import Conferences from './Conferences.vue';
import CreateDynamicConference from './CreateDynamicConference.vue';
import Dialer from './Dialer.vue';
import Voicemails from './Voicemails/Voicemails.vue';

const store = useSipStore();
const attrs = useAttrs();

const emit = defineEmits(['call', 'conference-call']);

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
</script>
