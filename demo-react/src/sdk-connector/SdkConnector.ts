import {
  AdditionalOptions,
  AsyncRequestEvent,
  EnhancedService,
  MobilePhone,
  PwpServiceConnectionState,
  SipServiceConnectionState,
  ParkingLot,
  PwpConfigItem,
  SystemFeature,
  SipConfig,
  Voicemail,
  VoicemailDownload,
  VoicemailList,
  UserPresence,
  UserWithPresence,
  User,
  AvailablePresenceStatus,
  StatusCode,
  BlockCallerId,
  CallHistory,
  CallHistoryItem,
  Dashboard,
  SmsSession,
  FileSharing,
  SmsInitState,
} from "@bicomsystems/bicom-sdk";
import { Conference, StaticConferenceInfo } from "@bicomsystems/bicom-sdk";
import { CallModel } from "../types/CallModel";
import { Device } from "@bicomsystems/bicom-sdk";
import { ProfileInfo } from "@bicomsystems/bicom-sdk";
import { ParkedCall } from "@bicomsystems/bicom-sdk";

export interface SdkConnector {
  setListener(listener: SdkConnectorListener): void;
  connect: (
    host: string,
    email: string,
    password: string,
    deviceUid: string
  ) => void;
  connectSkipSIP: (
    host: string,
    email: string,
    password: string,
    deviceUid: string
  ) => void;
  disconnect: () => Promise<void>;
  makeCall(
    number: string,
    audioElement?: HTMLAudioElement,
    addTenantCode?: boolean
  ): void;
  answerCall(callId: string, audioElement?: HTMLAudioElement): void;
  hangup: (activeCallId: string) => void;
  mute: (activeCallId: string) => void;
  unmute: (activeCallId: string) => void;
  hold: (activeCallId: string) => void;
  unhold: (activeCallId: string) => void;
  sendDTMF: (callId: string, digit: string) => void;
  transferCall: (callId: string, number: string) => void;
  transferCallSupervised: (callId: string, number: string) => void;
  completeSupervisedTransfer: (callId: string) => void;
  cancelSupervisedTransfer: (callId: string) => void;
  startCallRecording: (callId: string) => void;
  pauseCallRecording: (callId: string) => void;
  stopCallRecording: (callId: string) => void;
  isServiceEnabled: (service: EnhancedService) => boolean;
  isFeatureEnabled: (feature: SystemFeature) => boolean;
  startStaticConference: (
    conferenceNumber: string,
    device: Device,
    numbers: string[]
  ) => Promise<void>;
  startDynamicConference: (
    conferenceNumber: string,
    fromNumber: string,
    device: Device,
    numbers: string[]
  ) => Promise<void>;
  joinDynamicConference: (
    conferenceId: string,
    fromNumber: string,
    device: Device,
    numbers: string[]
  ) => Promise<void>;
  kickParticipantFromConference(
    conferenceId: string,
    participantUid: string
  ): Promise<void>;
  muteParticipantInConference(
    conferenceId: string,
    participantUid: string
  ): Promise<void>;
  unmuteParticipantInConference(
    conferenceId: string,
    participantUid: string
  ): Promise<void>;
  addIntoCall(callId: string, calls: string[], numbers: string[]): void;
  get profileInfo(): ProfileInfo | undefined;
  moveVoicemail(voiceimail: Voicemail): Promise<void>;
  deleteVoicemail(voiceimail: Voicemail): Promise<void>;
  downloadVoicemail(voiceimail: Voicemail): Promise<VoicemailDownload>;
  parkCall(callId: string, parkinglot?: string, tenantCode?: string): void;
  addPhoneNumber(mobilePhone: MobilePhone): Promise<void>;
  editPhoneNumber(mobilePhone: MobilePhone, position: number): Promise<void>;
  deletePhoneNumber(mobilePhone: MobilePhone): Promise<void>;
  makeCallWithCallback(
    fromNumber: string,
    destinationNumber: string
  ): Promise<unknown>;
  togglePhoneDnd(dndStatus: boolean): Promise<unknown>;
  isDndEnabledInEnhancedServices(): boolean;
  getUsers(): User[];
  getUsersWithPresence(): UserWithPresence[];
  getArchivedUsers(): User[];
  getDepartments(): string[];
  downloadAvatar(avatar: string): Promise<string>;
  setPresence(
    statusCode: StatusCode,
    expiration?: number,
    statusMessage?: string
  ): Promise<void>;
  setBlockCallerId(blockCallerId: BlockCallerId): Promise<void>;
  getCallMonitoringPrefixNumber(): string;
  fetchCallHistory(
    lastFetchedTimestamp: number,
    callHistoryLimit?: number
  ): Promise<CallHistory>;
  clearCallHistory(): Promise<unknown>;
  seenCallHistory(): Promise<unknown>;
  smsSession(number: string): Promise<SmsSession>;
  getFileSharing(): FileSharing;
}

export interface SdkConnectorListener {
  onPwpServiceConnectionChange: (
    pwpServiceConnectionState: PwpServiceConnectionState
  ) => void;
  onSipServiceConnectionChange: (
    sipServiceConnectionState: SipServiceConnectionState
  ) => void;
  onActiveCallsUpdated: (activeCalls: CallModel[]) => void;
  onStaticConferencesUpdated: (conferences: StaticConferenceInfo[]) => void;
  onDynamicConferencesUpdated: (conferences: Conference[]) => void;
  onCallAutoAnswer: (xGlocomId: string) => void;
  onVoicemailListUpdated: (voicemailList: VoicemailList) => void;
  onParkedCallsListUpdated: (parkedCalls: ParkedCall[]) => void;
  onMobilePhonesListUpdated: (mobilePhones: MobilePhone[]) => void;
  onAsyncRequestEvent: (event: AsyncRequestEvent) => void;
  onParkingLotsUpdated: (pLots: ParkingLot[]) => void;
  onConfigItemsUpdated: (configItems: PwpConfigItem[]) => void;
  onAdditionalOptionsUpdated: (additionalOptions: AdditionalOptions) => void;
  onSipConfigUpdated: (sipConfig: SipConfig) => void;
  onGlocomSipProxyUpdated: (glocomSipProxy: string) => void;
  onDepartmentsUpdated: (departments: string[]) => void;
  onUsersPresenceUpdated: (usersPresence: UserPresence[]) => void;
  onUsersUpdated: (users: User[]) => void;
  onUsersWithPresenceUpdated: (usersWithPresence: UserWithPresence[]) => void;
  onArchivedUsersUpdated: (archivedUsers: User[]) => void;
  onAvailablePresenceStatusesUpdated: (
    availablePresenceStatuses: AvailablePresenceStatus[]
  ) => void;
  onProfileInfoUpdated: (profileInfo: ProfileInfo) => void;
  onBlockCallerIdUpdated: (blockCallerId: BlockCallerId) => void;
  onCallHistoryUpdated: (callHistory: CallHistory) => void;
  onCallHistoryCleared: (timestamp: number) => void;
  onCallHistoryNewItem: (callHistoryItem: CallHistoryItem) => void;
  onCallHistoryMissedCallsCount: (count: number) => void;
  onDashboardUpdated: (dashboard: Dashboard) => void;
  onSmsSessionsUpdated: (smsSessions: SmsSession[]) => void;
  onSmsInitStateUpdated: (state: SmsInitState) => void;
}
