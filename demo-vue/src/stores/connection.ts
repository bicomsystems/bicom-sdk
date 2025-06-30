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
  UserWithPresence,
  User,
  AvailablePresenceStatus,
  ProfileInfo,
  BlockCallerId,
  CallHistory,
  Dashboard,
  SmsSession,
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
  const systemFeatures = ref<string[]>(['']);
  const conferences = ref();
  const voicemails = ref();
  const parkedCalls = ref();
  const mobilePhones = ref();
  const parkingLots = ref();
  const configItems = ref();
  const sipConfig = ref();
  const additionalOptions = ref();
  const glocomSipProxy = ref();
  const _departments = ref<string[]>([]);
  const _users = ref<User[]>([]);
  const _usersWithPresence = ref<UserWithPresence[]>([]);
  const _archivedUsers = ref<User[]>([]);
  const _availablePresenceStatuses = ref<AvailablePresenceStatus[]>([]);
  const _profileInfo = ref<ProfileInfo | undefined>(undefined);
  const _blockCallerId = ref<BlockCallerId>(BlockCallerId.DISABLE);
  const callHistory = ref();
  const dashboard = ref();
  const _smsSessions = ref<SmsSession[]>();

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

  const getSystemFeatures = computed(() => {
    return systemFeatures.value;
  });

  function setSystemFeatures(features: string[]) {
    systemFeatures.value = features;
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

  function setDepartments(departments: string[]) {
    _departments.value = departments;
  }

  const getDepartments = computed(() => {
    return _departments.value;
  });

  function setUsers(users: User[]) {
    _users.value = users;
  }

  const getUsers = computed(() => {
    return _users.value;
  });

  function setUsersWithPresence(usersWithPresence: UserWithPresence[]) {
    _usersWithPresence.value = usersWithPresence;
  }

  const getUsersWithPresence = computed(() => {
    return _usersWithPresence.value;
  });

  function setArchivedUsers(archivedUsers: User[]) {
    _archivedUsers.value = archivedUsers;
  }

  const getArchivedUsers = computed(() => {
    return _archivedUsers.value;
  });

  function setAvailablePresenceStatuses(availablePresenceStatuses: AvailablePresenceStatus[]) {
    _availablePresenceStatuses.value = availablePresenceStatuses;
  }

  const getAvailablePresenceStatuses = computed(() => {
    return _availablePresenceStatuses;
  });

  function setProfileInfo(profileInfo: ProfileInfo) {
    _profileInfo.value = profileInfo;
  }

  const getProfileInfo = computed(() => {
    return _profileInfo;
  });
  function setCallHistory(history: CallHistory) {
    callHistory.value = history;
  }

  const getCallHistory = computed(() => {
    return callHistory.value;
  });

  function setDashboard(dashData: Dashboard) {
    dashboard.value = dashData;
  }

  const getDashboard = computed(() => {
    return dashboard.value;
  });

  function setBlockCallerId(blockCallerId: BlockCallerId) {
    _blockCallerId.value = blockCallerId;
  }

  const getBlockCallerId = computed(() => {
    return _blockCallerId;
  });

  function setSmsSessions(smsSessions: SmsSession[]) {
    _smsSessions.value = smsSessions;
  }

  const getSmsSessions = computed(() => {
    return _smsSessions.value;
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
    setDepartments,
    getDepartments,
    setUsers,
    getUsers,
    setUsersWithPresence,
    getUsersWithPresence,
    setArchivedUsers,
    getArchivedUsers,
    setAvailablePresenceStatuses,
    getAvailablePresenceStatuses,
    setProfileInfo,
    getProfileInfo,
    setBlockCallerId,
    getBlockCallerId,
    setCallHistory,
    getCallHistory,
    getSystemFeatures,
    setSystemFeatures,
    getDashboard,
    setDashboard,
    setSmsSessions,
    getSmsSessions,
  };
});
