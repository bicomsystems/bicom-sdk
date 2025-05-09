<template>
  <div>
    <Tabs v-model:value="selectedTab">
      <TabList>
        <Tab :value="PageTabs.EXTENSIONS">Extensions</Tab>
        <Tab :value="PageTabs.ARCHIVED">Arcived</Tab>
      </TabList>
      <TabPanels>
        <TabPanel :value="PageTabs.EXTENSIONS">
          <div class="extensions-container">
            <Select
              v-show="true"
              v-model="selectedDepartment"
              :options="departments"
              placeholder="Select department"
              class="callback-number-dropdown"
              showClear
            />
            <Divider />
            <div v-for="userWithPresence in usersWithPresence" :key="userWithPresence.user.userId">
              <UserComponent :userWithPresence="userWithPresence" @callMonitor="callMonitor" />
              <Divider />
            </div>
          </div>
        </TabPanel>
        <TabPanel :value="PageTabs.ARCHIVED">
          <div v-for="archivedUser in archivedUsers" :key="archivedUser.userId">
            <div>
              <div>{{ archivedUser.name }}</div>
              <div>User id: {{ archivedUser.userId }}</div>
            </div>
            <Divider />
          </div>
        </TabPanel>
      </TabPanels>
    </Tabs>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSdkStore } from '../../stores/connection';
import Tab from 'primevue/tab';
import TabList from 'primevue/tablist';
import TabPanel from 'primevue/tabpanel';
import TabPanels from 'primevue/tabpanels';
import Tabs from 'primevue/tabs';
import UserComponent from './UserComponent.vue';

enum PageTabs {
  EXTENSIONS,
  ARCHIVED,
}
const emit = defineEmits(['callMonitor']);
const store = useSdkStore();
const usersWithPresence = computed(() => {
  return store.getUsersWithPresence.filter((userWithPresence) => {
    if (selectedDepartment.value) {
      if (
        userWithPresence.user.departments.find((department) => {
          return department === selectedDepartment.value;
        })
      ) {
        return userWithPresence;
      }
    } else {
      return userWithPresence;
    }
  });
});
const archivedUsers = computed(() => {
  return store.getArchivedUsers;
});
const departments = computed(() => {
  return store.getDepartments;
});
const selectedDepartment = ref<string>();
const selectedTab = ref(PageTabs.EXTENSIONS);

function callMonitor(callMonitorNumber: string) {
  emit('callMonitor', callMonitorNumber);
}
</script>

<style lang="css">
.extensions-container {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
</style>
