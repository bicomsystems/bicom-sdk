<template>
  <Tabs v-model:value="selectedTab">
    <TabList>
      <Tab :value="PageTabs.NEW">New</Tab>
      <Tab :value="PageTabs.OLD">Old</Tab>
    </TabList>
    <TabPanels>
      <TabPanel :value="PageTabs.NEW">
        <template v-if="voicemails.new.length">
          <div v-for="(voicemail, index) in voicemails.new" :key="index" class="voicemail-wrapper">
            <VoicemailDetails :voicemail="voicemail" />
            <Divider />
          </div>
        </template>
        <span v-else>No Voicemails</span>
      </TabPanel>
      <TabPanel :value="PageTabs.OLD">
        <template v-if="voicemails.old.length">
          <div v-for="(voicemail, index) in voicemails.old" :key="index" class="voicemail-wrapper">
            <VoicemailDetails :voicemail="voicemail" />
            <Divider />
          </div>
        </template>
        <span v-else>No Voicemails</span>
      </TabPanel>
    </TabPanels>
  </Tabs>
</template>

<script setup lang="ts">
import Tab from 'primevue/tab';
import TabList from 'primevue/tablist';
import TabPanel from 'primevue/tabpanel';
import TabPanels from 'primevue/tabpanels';
import Tabs from 'primevue/tabs';
import { computed, ref } from 'vue';
import { useSipStore } from '../../stores/connection';
import VoicemailDetails from './VoicemailDetails.vue';

enum PageTabs {
  NEW,
  OLD,
}

const store = useSipStore();
const selectedTab = ref(PageTabs.NEW);

const voicemails = computed(() => {
  return store.getVoicemails;
});
</script>
