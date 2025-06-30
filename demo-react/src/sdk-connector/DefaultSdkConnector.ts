import {
  AdditionalOptions,
  AsyncRequestEvent,
  Call,
  CallType,
  DndState,
  EnhancedService,
  MobilePhone,
  ParkedCall,
  PwpServiceConnectionState,
  SdkConnectionsEvents,
  SipServiceConnectionState,
  ParkingLot,
  PwpConfigItem,
  SystemFeature,
  SipConfig,
  Voicemail,
  VoicemailDownload,
  VoicemailFolder,
  UserPresence,
  UserWithPresence,
  User,
  StatusCode,
  AvailablePresenceStatus,
  BlockCallerId,
  CallHistory,
  CallHistoryItem,
  Dashboard,
  SmsSession,
  FileSharing,
  SmsMessage,
  PwpConnectionState,
  SmsEvents,
  SmsInitState,
} from "@bicomsystems/bicom-sdk";
import { BicomSDK, SdkDataUpdatedEvents } from "@bicomsystems/bicom-sdk";
import { SdkConnector, SdkConnectorListener } from "./SdkConnector";
import { Conference, StaticConferenceInfo } from "@bicomsystems/bicom-sdk";
import { CallModel } from "../types/CallModel";
import { Device } from "@bicomsystems/bicom-sdk";
import { ProfileInfo } from "@bicomsystems/bicom-sdk";
import { VoicemailList } from "@bicomsystems/bicom-sdk";
import { db } from "../helpers/db";
import { LocalStorageKeys } from "../helpers/LocalStorageKeys";

class DefaultSdkConnector implements SdkConnector {
  sdk: BicomSDK = new BicomSDK();
  listener: SdkConnectorListener | undefined;
  activeCalls: CallModel[] = [];
  calls: Call[] = [];
  staticConferences: StaticConferenceInfo[] = [];
  dynamicConferences: Conference[] = [];
  profileInfo: ProfileInfo | undefined = undefined;
  voicemailList: VoicemailList | undefined = undefined;
  parkedCalls: ParkedCall[] = [];
  mobilePhones: MobilePhone[] = [];
  parkingLots: ParkingLot[] = [];
  configItems: PwpConfigItem[] = [];
  additionalOptions: AdditionalOptions | undefined = undefined;
  sipConfig: SipConfig | undefined = undefined;
  glocomSipProxy: string = "";
  departments: string[] = [];
  currentUserPresenceExpiry = 0;
  callHistory: CallHistory | undefined = undefined;
  dashboard: Dashboard | undefined = undefined;
  fileSharing: FileSharing | undefined = undefined;

  constructor() {
    this.sdk.emitter.on(
      SdkDataUpdatedEvents.CALL_LIST_UPDATED,
      (calls: Call[]) => {
        this.calls = calls;
        this.updateActiveCalls();
      }
    );

    this.sdk.emitter.on(
      SdkConnectionsEvents.PWP_SERVICE_CONNECTION_STATE_CHANGED,
      (pwpServiceConnectionState: PwpServiceConnectionState) => {
        this.listener?.onPwpServiceConnectionChange(pwpServiceConnectionState);
        if (pwpServiceConnectionState.state === PwpConnectionState.CONNECTED) {
          this.initializeSms();
        }
      }
    );

    this.sdk.emitter.on(
      SdkConnectionsEvents.SIP_SERVICE_CONNECTION_STATE_CHANGED,
      (sipServiceConnectionState: SipServiceConnectionState) => {
        this.listener?.onSipServiceConnectionChange(sipServiceConnectionState);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.CONFERENCES_LIST_UPDATED,
      (conferences: Conference[]) => {
        this.dynamicConferences = conferences;
        this.listener?.onDynamicConferencesUpdated(this.dynamicConferences);
        this.updateActiveCalls();
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.STATIC_CONFERENCES_LIST_UPDATED,
      (conferences: StaticConferenceInfo[]) => {
        this.staticConferences = conferences;
        this.listener?.onStaticConferencesUpdated(this.staticConferences);
        this.updateActiveCalls();
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.AUTO_ANSWER_CALL,
      (xGlocomId: string) => {
        this.listener?.onCallAutoAnswer(xGlocomId);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.VOICEMAIL_LIST_UPDATED,
      (voicemailList: VoicemailList) => {
        this.voicemailList = voicemailList;
        this.listener?.onVoicemailListUpdated(this.voicemailList);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.PARKED_CALLS_LIST_UPDATED,
      (parkedCalls: ParkedCall[]) => {
        this.parkedCalls = parkedCalls;
        this.listener?.onParkedCallsListUpdated(this.parkedCalls);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.MOBILE_PHONES_LIST_UPDATED,
      (mobilePhones: MobilePhone[]) => {
        this.mobilePhones = mobilePhones;
        this.listener?.onMobilePhonesListUpdated(mobilePhones);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.ASYNC_REQUESTS_EVENT,
      (event: AsyncRequestEvent) => {
        this.listener?.onAsyncRequestEvent(event);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.CALL_HISTORY_CLEARED,
      (timestamp: number) => {
        this.listener?.onCallHistoryCleared(timestamp);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.CALL_HISTORY_NEW_ITEM,
      (callHistoryItem: CallHistoryItem) => {
        this.listener?.onCallHistoryNewItem(callHistoryItem);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.CALL_HISTORY_MISSED_CALLS_COUNT,
      (count: number) => {
        this.listener?.onCallHistoryMissedCallsCount(count);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.DASHBOARD_UPDATED,
      (dashboard: Dashboard) => {
        this.dashboard = dashboard;
        this.listener?.onDashboardUpdated(dashboard);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.PARKING_LOTS_UPDATED,
      (pLots: ParkingLot[]) => {
        this.parkingLots = pLots;
        this.listener?.onParkingLotsUpdated(pLots);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.CONFIG_ITEMS_UPDATED,
      (items: PwpConfigItem[]) => {
        this.configItems = items;
        this.listener?.onConfigItemsUpdated(items);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.ADDITIONAL_OPTIONS_UPDATED,
      (options: AdditionalOptions) => {
        this.additionalOptions = options;
        this.listener?.onAdditionalOptionsUpdated(options);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.SIP_CONFIG_UPDATED,
      (config: SipConfig) => {
        this.sipConfig = config;
        this.listener?.onSipConfigUpdated(config);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.GLOCOM_SIP_PROXY_UPDATED,
      (glocomSipProxy: string) => {
        this.glocomSipProxy = glocomSipProxy;
        this.listener?.onGlocomSipProxyUpdated(glocomSipProxy);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.PROFILE_INFO_UPDATED,
      (profileInfo: ProfileInfo) => {
        this.profileInfo = profileInfo;
        this.listener?.onProfileInfoUpdated(profileInfo);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.DEPARTMENTS_UPDATED,
      (departments: string[]) => {
        this.departments = departments;
        this.listener?.onDepartmentsUpdated(departments);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.USERS_PRESENCE_UPDATED,
      (extensionsPresence: UserPresence[]) => {
        this.listener?.onUsersPresenceUpdated(extensionsPresence);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.AVAILABLE_PRESENCE_STATUSES_UPDATED,
      (availablePresenceStatuses: AvailablePresenceStatus[]) => {
        this.listener?.onAvailablePresenceStatusesUpdated(
          availablePresenceStatuses
        );
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.CURRENT_USER_PRESENCE_EXPIRY_UPDATED,
      (expiry: number) => {
        this.currentUserPresenceExpiry = expiry;
      }
    );

    this.sdk.emitter.on(SdkDataUpdatedEvents.USERS_UPDATED, (users: User[]) => {
      this.listener?.onUsersUpdated(users);
    });

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.USERS_WITH_PRESENCE_UPDATED,
      (usersWithPresence: UserWithPresence[]) => {
        this.listener?.onUsersWithPresenceUpdated(usersWithPresence);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.ARCHIVED_USERS_UPDATED,
      (archivedUsers: User[]) => {
        this.listener?.onArchivedUsersUpdated(archivedUsers);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.BLOCK_CALLER_ID_UPDATED,
      (blockCallerId: BlockCallerId) => {
        this.listener?.onBlockCallerIdUpdated(blockCallerId);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.BLOCK_CALLER_ID_UPDATED,
      (blockCallerId: BlockCallerId) => {
        this.listener?.onBlockCallerIdUpdated(blockCallerId);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.SMS_SESSIONS_UPDATED,
      (smsSessions: SmsSession[]) => {
        this.listener?.onSmsSessionsUpdated(smsSessions);
        smsSessions.forEach((smsSession) => {
          db.smsSessions.put(smsSession.info, smsSession.info.sessionId);
        });
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.SMS_SESSIONS_DELETED,
      (sessionIds: string[]) => {
        db.smsSessions.bulkDelete(sessionIds);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.SMS_MESSAGES_DELETED,
      (sessionId: string, messageIds: string[]) => {
        const deleteKeys = messageIds.map((messageId) => {
          return [messageId, sessionId];
        });
        db.smsMessages.bulkDelete(deleteKeys);
      }
    );

    this.sdk.emitter.on(
      SdkDataUpdatedEvents.SMS_MESSAGES_UPDATED,
      (messages: SmsMessage[]) => {
        messages.forEach((message) => {
          db.smsMessages.put(message, [message.messageUid, message.sessionId]);
        });
      }
    );

    this.sdk.emitter.on(
      SdkConnectionsEvents.SMS_INIT_STATE_CHANGED,
      (state: SmsInitState) => {
        this.listener?.onSmsInitStateUpdated(state);
      }
    );
  }

  updateActiveCalls = () => {
    const activeCallModels: CallModel[] = [];
    this.calls.forEach((call) => {
      let conference: Conference | undefined = undefined;
      if (call.callType === CallType.CONFERENCE && call.confId) {
        conference = this.dynamicConferences.find((dynamicConference) => {
          return dynamicConference.uid === call.confId;
        });
      }
      activeCallModels.push({
        call: call,
        conference: conference,
      });
    });
    this.activeCalls = activeCallModels;
    this.listener?.onActiveCallsUpdated(this.activeCalls);
  };

  setListener(listener: SdkConnectorListener): void {
    this.listener = listener;
  }

  connect(host: string, email: string, password: string, deviceUid: string) {
    this.sdk.connect(email, password, host, deviceUid);
  }

  connectSkipSIP(
    host: string,
    email: string,
    password: string,
    deviceUid: string
  ) {
    this.sdk.connectSkipSIP(email, password, host, deviceUid);
  }

  disconnect() {
    return this.sdk.disconnect();
  }

  makeCall(
    number: string,
    audioElement?: HTMLAudioElement,
    addTenantCode: boolean = true
  ) {
    let numberToCall = number;
    if (addTenantCode && this.profileInfo?.tenantCode) {
      numberToCall = this.profileInfo?.tenantCode + number;
    }
    this.sdk.makeCall(numberToCall, audioElement);
  }

  answerCall(callId: string, audioElement?: HTMLAudioElement) {
    this.sdk.answerCall(callId, audioElement);
  }

  hangup(activeCallId: string) {
    this.sdk.hangup(activeCallId);
  }

  mute(activeCallId: string) {
    this.sdk.muteCall(activeCallId);
  }

  unmute(activeCallId: string) {
    this.sdk.unmuteCall(activeCallId);
  }

  hold(activeCallId: string) {
    this.sdk.holdCall(activeCallId);
  }

  unhold(activeCallId: string) {
    this.sdk.unholdCall(activeCallId);
  }

  sendDTMF(callId: string, digit: string) {
    this.sdk.sendDTMF(callId, digit);
  }

  transferCall(callId: string, number: string) {
    this.sdk.transferCall(callId, number);
  }

  transferCallSupervised(callId: string, number: string) {
    this.sdk.transferCallSupervised(callId, number);
  }

  completeSupervisedTransfer(callId: string) {
    this.sdk.completeSupervisedTransfer(callId);
  }

  cancelSupervisedTransfer(callId: string) {
    this.sdk.cancelSupervisedTransfer(callId);
  }

  startCallRecording(callId: string) {
    this.sdk.startCallRecording(callId);
  }

  pauseCallRecording(callId: string) {
    this.sdk.pauseCallRecording(callId);
  }

  stopCallRecording(callId: string) {
    this.sdk.stopCallRecording(callId);
  }

  isServiceEnabled(service: EnhancedService) {
    return this.sdk.isServiceEnabled(service);
  }

  isFeatureEnabled(feature: SystemFeature) {
    return this.sdk.isFeatureEnabled(feature);
  }

  startStaticConference(
    conferenceNumber: string,
    device: Device,
    numbers: string[]
  ) {
    return this.sdk.startStaticConference(
      conferenceNumber,
      device,
      this.addTenantCodeToNumbers(numbers)
    );
  }

  startDynamicConference(
    conferenceNumber: string,
    fromNumber: string,
    device: Device,
    numbers: string[]
  ) {
    return this.sdk.startDynamicConference(
      conferenceNumber,
      fromNumber,
      device,
      this.addTenantCodeToNumbers(numbers)
    );
  }

  joinDynamicConference(
    conferenceId: string,
    fromNumber: string,
    device: Device,
    numbers: string[]
  ) {
    return this.sdk.joinDynamicConference(
      conferenceId,
      fromNumber,
      device,
      this.addTenantCodeToNumbers(numbers)
    );
  }

  kickParticipantFromConference(conferenceId: string, participantUid: string) {
    return this.sdk.kickParticipantFromConference(conferenceId, participantUid);
  }

  muteParticipantInConference(conferenceId: string, participantUid: string) {
    return this.sdk.muteConferenceParticipant(conferenceId, participantUid);
  }

  unmuteParticipantInConference(conferenceId: string, participantUid: string) {
    return this.sdk.unmuteConferenceParticipant(conferenceId, participantUid);
  }

  addIntoCall(callId: string, calls: string[], numbers: string[]) {
    return this.sdk.addIntoCall(
      callId,
      calls,
      this.addTenantCodeToNumbers(numbers)
    );
  }

  moveVoicemail(voiceimail: Voicemail): Promise<void> {
    let destination: VoicemailFolder = VoicemailFolder.OLD;
    if (voiceimail.location === destination) {
      destination = VoicemailFolder.NEW;
    }
    return this.sdk.moveVoicemail(
      [voiceimail.fileName],
      voiceimail.location,
      destination
    );
  }

  deleteVoicemail(voiceimail: Voicemail): Promise<void> {
    return this.sdk.deleteVoicemail([voiceimail.fileName], voiceimail.location);
  }

  downloadVoicemail(voiceimail: Voicemail): Promise<VoicemailDownload> {
    return this.sdk.downloadVoicemail(voiceimail.fileName, voiceimail.location);
  }

  parkCall(callId: string, parkinglot?: string, tenantCode?: string): void {
    return this.sdk.parkCall(callId, parkinglot, tenantCode);
  }

  addPhoneNumber(mobilePhone: MobilePhone): Promise<void> {
    const mobilePhones = [...this.mobilePhones];
    mobilePhones.push(mobilePhone);
    return this.sdk.setMobilePhones(mobilePhones);
  }

  editPhoneNumber(mobilePhone: MobilePhone, position: number): Promise<void> {
    const mobilePhones = [...this.mobilePhones];
    mobilePhones[position] = mobilePhone;
    return this.sdk.setMobilePhones(mobilePhones);
  }

  deletePhoneNumber(mobilePhone: MobilePhone): Promise<void> {
    const mobilePhones = this.mobilePhones.filter((phone) => {
      return phone.number !== mobilePhone.number;
    });
    return this.sdk.setMobilePhones(mobilePhones);
  }

  makeCallWithCallback(
    fromNumber: string,
    destinationNumber: string
  ): Promise<unknown> {
    return this.sdk.makeCallWithCallback(fromNumber, destinationNumber);
  }

  private addTenantCodeToNumbers(numbers: string[]): string[] {
    if (this.profileInfo?.tenantCode) {
      return numbers.map((number) => {
        return this.profileInfo?.tenantCode + number;
      });
    }
    return numbers;
  }

  togglePhoneDnd(dndStatus: boolean): Promise<void> {
    const dndNumber: DndState = dndStatus ? DndState.ON : DndState.OFF;
    return this.sdk.setPhoneDnd(dndNumber);
  }

  isDndEnabledInEnhancedServices(): boolean {
    return this.sdk.isServiceEnabled(EnhancedService.DND);
  }

  getDepartments(): string[] {
    return this.sdk.getDepartments();
  }

  downloadAvatar(avatar: string): Promise<string> {
    return this.sdk.downloadAvatar(avatar);
  }

  getUsers(): User[] {
    return this.sdk.getUsers();
  }

  getUsersWithPresence(): UserWithPresence[] {
    return this.sdk.getUsersWithPresence();
  }

  getArchivedUsers(): User[] {
    return this.sdk.getArchivedUsers();
  }

  setPresence(
    statusCode: StatusCode,
    expiration?: number,
    statusMessage?: string
  ): Promise<void> {
    return this.sdk.changePresenceStatus(statusCode, expiration, statusMessage);
  }

  setBlockCallerId(blockCallerId: BlockCallerId): Promise<void> {
    return this.sdk.setBlockCallerId(blockCallerId);
  }

  getCallMonitoringPrefixNumber(): string {
    return this.sdk.getCallMonitoringPrefixNumber();
  }

  fetchCallHistory(
    lastFetchedTimestamp: number,
    callHistoryLimit?: number
  ): Promise<CallHistory> {
    return this.sdk.fetchCallHistory(lastFetchedTimestamp, callHistoryLimit);
  }

  clearCallHistory(): Promise<unknown> {
    return this.sdk.clearCallHistory();
  }

  seenCallHistory(): Promise<unknown> {
    return this.sdk.seenCallHistory();
  }

  smsSession(number: string): Promise<SmsSession> {
    return this.sdk.smsSession(number);
  }

  getFileSharing(): FileSharing {
    return this.sdk.getFileSharing();
  }

  async initializeSms() {
    const storedSmsSessions = await db.smsSessions.toArray();
    const storedMessages = await db.smsMessages.toArray();
    const syncTimestapString = localStorage.getItem(
      LocalStorageKeys.SMS_SYNC_TIMESTAP
    );
    const syncTimestamp = syncTimestapString ? Number(syncTimestapString) : 0;
    try {
      const newSyncTimestamp = await this.sdk.initializeSms(
        storedSmsSessions,
        storedMessages,
        syncTimestamp
      );
      localStorage.setItem(
        LocalStorageKeys.SMS_SYNC_TIMESTAP,
        newSyncTimestamp.toString()
      );
    } catch (err) {
      //do nothing
    }
  }
}

export default DefaultSdkConnector;
