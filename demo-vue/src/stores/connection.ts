import { defineStore } from 'pinia';
import { ref, computed, reactive } from 'vue';
import { ConnectionState, Call } from 'bicom-sdk';

export const useSipStore = defineStore('sip', () => {
  const connectionState = ref(ConnectionState.DISCONNECTED);
  const activeCalls = reactive<Call[]>([]);

  const getConnectionState = computed(() => {
    return connectionState.value;
  });

  const getActiveCalls = computed(() => {
    return activeCalls;
  });

  function updateConnectionState(newState: ConnectionState) {
    connectionState.value = newState;
  }

  function updateActiveCallsList(calls: Call[]) {
    const activeCallsIds = calls.map((call) => call.id);
    const inactiveCallsIds = activeCalls.filter((call) => !activeCallsIds.includes(call.id));

    activeCalls.forEach((call) => {
      if (inactiveCallsIds.includes(call)) {
        const indexOfInactiveCall = activeCalls.findIndex((activeCall) => activeCall.id === call.id);
        if (indexOfInactiveCall !== -1) {
          activeCalls.splice(indexOfInactiveCall, 1);
        }
      }
    });

    calls.forEach((call) => {
      const existingCall = activeCalls.find((callItem) => callItem.id === call.id);
      if (existingCall) {
        Object.assign(existingCall, call);
      } else {
        activeCalls.push(call);
      }
    });
  }

  return {
    connectionState,
    getConnectionState,
    getActiveCalls,
    updateActiveCallsList,
    updateConnectionState,
  };
});
