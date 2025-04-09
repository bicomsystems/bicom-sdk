<template>
  <div>
    <Tabs v-model:value="selectedTab">
      <TabList>
        <Tab :value="PwpConfigTab.CONFIG_ITEMS">Config Items</Tab>
        <Tab :value="PwpConfigTab.SIP_CONFIG">Sip config</Tab>
        <Tab :value="PwpConfigTab.ADDITIONAL_OPTIONS">Additional options</Tab>
        <Tab :value="PwpConfigTab.SIP_PROXY">Sip proxy</Tab>
      </TabList>
      <TabPanels>
        <TabPanel :value="PwpConfigTab.CONFIG_ITEMS">
          <ConfigItems />
        </TabPanel>
        <TabPanel :value="PwpConfigTab.SIP_CONFIG">
          <SipConfig />
        </TabPanel>
        <TabPanel :value="PwpConfigTab.ADDITIONAL_OPTIONS">
          <AdditionalOptions />
        </TabPanel>
        <TabPanel :value="PwpConfigTab.SIP_PROXY">
          <div>Glocom sip proxy: {{ glocomSipProxy }}</div>
          <Divider />
        </TabPanel>
      </TabPanels>
    </Tabs>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import Tab from 'primevue/tab';
import TabList from 'primevue/tablist';
import TabPanel from 'primevue/tabpanel';
import TabPanels from 'primevue/tabpanels';
import Tabs from 'primevue/tabs';
import { PwpConfigTab } from '../../enums/PwpConfigTab';
import ConfigItems from './ConfigItems.vue';
import SipConfig from './SipConfig.vue';
import AdditionalOptions from './AdditionalOptions.vue';
import { useSdkStore } from '../../stores/connection';

const selectedTab = ref<PwpConfigTab>(PwpConfigTab.CONFIG_ITEMS);

const store = useSdkStore();
const glocomSipProxy = computed(() => {
  return store.getGlocomSipProxy;
});
</script>
