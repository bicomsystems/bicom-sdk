import { defineStore } from 'pinia';
import { ref, computed, reactive, Ref } from 'vue';
import {
  Call,
  BicomSDK,
  Voicemail,
  Conference,
  ParkedCall,
  MobilePhone,
  SipConnectionState,
  PwpConnectionState,
  SipServiceConnectionState,
  PwpServiceConnectionState,
  ParkingLot,
  PwpConfigItem,
  SipConfig,
  AdditionalOptions,
} from '@bicomsystems/bicom-sdk';

export const useSdkStore = defineStore('sdk', () => {
  const sdk = ref<BicomSDK>(new BicomSDK());
  const sipConnectionState: Ref<SipServiceConnectionState, SipServiceConnectionState> = ref({
    state: SipConnectionState.DISCONNECTED,
  });
  const pwpConnectionState: Ref<PwpServiceConnectionState, PwpServiceConnectionState> = ref({
    state: PwpConnectionState.DISCONNECTED,
  });
  const activeCalls = reactive<Call[]>([]);
  const enhancedServices = ref<string[]>(['']);
  const conferences = ref();
  const voicemails = ref();
  const parkedCalls = ref();
  const mobilePhones = ref();
  const parkingLots = ref();
  const configItems = ref();
  const sipConfig = ref();
  const additionalOptions = ref();
  const glocomSipProxy = ref();

  const getSipConnectionState = computed(() => {
    return sipConnectionState.value;
  });

  const getPwpConnectionState = computed(() => {
    return pwpConnectionState.value;
  });

  const getActiveCalls = computed(() => {
    return activeCalls;
  });

  function updateSipConnectionState(newState: SipServiceConnectionState) {
    sipConnectionState.value = newState;
  }

  function updatePwpConnectionState(newState: PwpServiceConnectionState) {
    pwpConnectionState.value = newState;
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

  function setParkedCalls(pCalls: ParkedCall[]) {
    parkedCalls.value = [...pCalls];
  }

  const getParkedCalls = computed(() => {
    return parkedCalls.value;
  });

  function setMobilePhones(phones: MobilePhone[]) {
    mobilePhones.value = phones;
  }

  const getMobilePhones = computed(() => {
    return mobilePhones.value;
  });

  function setParkingLots(pLots: ParkingLot[]) {
    parkingLots.value = pLots;
  }

  const getParkingLots = computed(() => {
    return parkingLots.value;
  });

  function setConfigItems(configs: PwpConfigItem[]) {
    configItems.value = configs;
  }

  const getConfigItems = computed(() => {
    return configItems.value;
  });

  function setSipConfig(config: SipConfig) {
    sipConfig.value = config;
  }

  const getSipConfig = computed(() => {
    return sipConfig.value;
  });

  function setAdditionalOptions(options: AdditionalOptions) {
    additionalOptions.value = options;
  }

  const getAdditionalOptions = computed(() => {
    return additionalOptions.value;
  });

  function setGlocomSipProxy(sipProxy: string) {
    glocomSipProxy.value = sipProxy;
  }

  const getGlocomSipProxy = computed(() => {
    return glocomSipProxy.value;
  });

  return {
    sipConnectionState,
    getSipConnectionState,
    pwpConnectionState,
    getPwpConnectionState,
    getActiveCalls,
    updateActiveCallsList,
    updateSipConnectionState,
    updatePwpConnectionState,
    getEnhancedServices,
    setEnhancedServices,
    getSdkInstance,
    getVoicemails,
    setVoicemails,
    setConferences,
    getConferences,
    setParkedCalls,
    getParkedCalls,
    setMobilePhones,
    getMobilePhones,
    setParkingLots,
    getParkingLots,
    setConfigItems,
    getConfigItems,
    setSipConfig,
    getSipConfig,
    setAdditionalOptions,
    getAdditionalOptions,
    setGlocomSipProxy,
    getGlocomSipProxy,
  };
});
