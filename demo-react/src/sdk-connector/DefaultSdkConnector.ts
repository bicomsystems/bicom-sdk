import {
  AdditionalOptions,
  AsyncRequestEvent,
  Call,
  CallType,
  DndState,
  EnhancedService,
  MobilePhone,
  ParkedCall,
  PwpConnectionState,
  PwpServiceConnectionState,
  SdkConnectionsEvents,
  SipServiceConnectionState,
  ParkingLot,
  PwpConfigItem,
  SipConfig,
  Voicemail,
  VoicemailDownload,
  VoicemailFolder,
} from "@bicomsystems/bicom-sdk";
import { BicomSDK, SdkDataUpdatedEvents } from "@bicomsystems/bicom-sdk";
import { SdkConnector, SdkConnectorListener } from "./SdkConnector";
import { Conference, StaticConferenceInfo } from "@bicomsystems/bicom-sdk";
import { CallModel } from "../types/CallModel";
import { Device } from "@bicomsystems/bicom-sdk";
import { ProfileInfo } from "@bicomsystems/bicom-sdk";
import { VoicemailList } from "@bicomsystems/bicom-sdk";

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
          this.profileInfo = this.sdk.profileInfo;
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
}

export default DefaultSdkConnector;
