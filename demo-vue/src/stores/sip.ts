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

  function addToActiveCalls(callData: Call) {
    activeCalls.push(callData);
  }

  function updateActiveCall(callData: Call) {
    const callToBeUpdated = activeCalls.find((call) => call.id === callData.id);
    if (!callToBeUpdated) {
      return;
    }
    Object.assign(callToBeUpdated, callData);
  }

  function removeFromActiveCalls(callId: string) {
    const callToBeRemovedIndex = activeCalls.findIndex((call) => call.id === callId);
    activeCalls.splice(callToBeRemovedIndex, 1);
  }

  return {
    connectionState,
    getConnectionState,
    getActiveCalls,
    addToActiveCalls,
    updateActiveCall,
    removeFromActiveCalls,
    updateConnectionState,
  };
});
