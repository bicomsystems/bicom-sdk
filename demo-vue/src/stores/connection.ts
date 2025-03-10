import { defineStore } from 'pinia';
import { ref, computed, reactive } from 'vue';
import { ConnectionState, Call, BicomSDK, Voicemail, Conference } from 'bicom-sdk';

export const useSipStore = defineStore('sip', () => {
  const sdk = ref<BicomSDK>(new BicomSDK());
  const connectionState = ref(ConnectionState.DISCONNECTED);
  const activeCalls = reactive<Call[]>([]);
  const enhancedServices = ref<string[]>(['']);
  const conferences = ref();
  const voicemails = ref();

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

  const getEnhancedServices = computed(() => {
    return enhancedServices.value;
  });

  function setEnhancedServices(services: string[]) {
    enhancedServices.value = services;
  }

  const getSdkInstance = computed(() => {
    return sdk.value;
  });

  function setVoicemails(vms: Voicemail[]) {
    voicemails.value = vms;
  }

  const getVoicemails = computed(() => {
    return voicemails.value;
  });

  function setConferences(vms: Conference[]) {
    conferences.value = vms;
  }

  const getConferences = computed(() => {
    return conferences.value;
  });

  return {
    connectionState,
    getConnectionState,
    getActiveCalls,
    updateActiveCallsList,
    updateConnectionState,
    getEnhancedServices,
    setEnhancedServices,
    getSdkInstance,
    getVoicemails,
    setVoicemails,
    setConferences,
    getConferences,
  };
});
