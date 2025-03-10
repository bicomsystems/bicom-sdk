import {
  Call,
  CallType,
  EnhancedService,
  Voicemail,
  VoicemailDownload,
  VoicemailFolder,
} from "bicom-sdk";
import { BicomSDK, ConnectionState, StatusEvents } from "bicom-sdk";
import { SdkConnector, SdkConnectorListener } from "./SdkConnector";
import { Conference, StaticConferenceInfo } from "bicom-sdk";
import { CallModel } from "../types/CallModel";
import { Device } from "bicom-sdk";
import { ProfileInfo } from "bicom-sdk";
import { MuteAction } from "bicom-sdk";
import { VoicemailList } from "bicom-sdk";

class DefaultSdkConnector implements SdkConnector {
  sdk: BicomSDK = new BicomSDK();
  listener: SdkConnectorListener | undefined;
  activeCalls: CallModel[] = [];
  calls: Call[] = [];
  staticConferences: StaticConferenceInfo[] = [];
  dynamicConferences: Conference[] = [];
  profileInfo: ProfileInfo | undefined = undefined;
  voicemailList: VoicemailList | undefined = undefined;

  constructor() {
    this.sdk.emitter.on(StatusEvents.CALL_LIST_UPDATED, (calls: Call[]) => {
      this.calls = calls;
      this.updateActiveCalls();
    });

    this.sdk.emitter.on(
      StatusEvents.CONNECTION_STATE_CHANGED,
      (connectionState: ConnectionState) => {
        this.listener?.onConnectionChange(connectionState);
        if (connectionState === ConnectionState.CONNECTED) {
          this.profileInfo = this.sdk.profileInfo;
        }
      }
    );

    this.sdk.emitter.on(
      StatusEvents.CONFERENCES_LIST_UPDATED,
      (conferences: Conference[]) => {
        this.dynamicConferences = conferences;
        this.listener?.onDynamicConferencesUpdated(this.dynamicConferences);
        this.updateActiveCalls();
      }
    );

    this.sdk.emitter.on(
      StatusEvents.STATIC_CONFERENCES_LIST_UPDATED,
      (conferences: StaticConferenceInfo[]) => {
        this.staticConferences = conferences;
        this.listener?.onStaticConferencesUpdated(this.staticConferences);
        this.updateActiveCalls();
      }
    );

    this.sdk.emitter.on(StatusEvents.AUTO_ANSWER_CALL, (xGlocomId: string) => {
      this.listener?.onCallAutoAnswer(xGlocomId);
    });

    this.sdk.emitter.on(
      StatusEvents.VOICEMAIL_LIST_UPDATED,
      (voicemailList: VoicemailList) => {
        this.voicemailList = voicemailList;
        this.listener?.onVoicemailListUpdated(this.voicemailList);
      }
    );
  }

  updateActiveCalls = () => {
    const activeCallModels: CallModel[] = [];
    this.calls.forEach((call) => {
      var conference: Conference | undefined = undefined;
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

  connect(host: string, email: string, password: string) {
    this.sdk.connect(email, password, host);
  }

  disconnect() {
    this.sdk.disconnect();
  }

  makeCall(number: string, audioElement?: HTMLAudioElement) {
    this.sdk.makeCall(number, audioElement);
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
    return this.sdk.startStaticConference(conferenceNumber, device, numbers);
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
      numbers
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
      numbers
    );
  }

  kickParticipantFromConference(conferenceId: string, participantUid: string) {
    return this.sdk.kickParticipantFromConference(conferenceId, participantUid);
  }

  muteParticipantInConference(
    conferenceId: string,
    participantUid: string,
    muteAction: MuteAction
  ) {
    return this.sdk.muteParticipantInConference(
      conferenceId,
      participantUid,
      muteAction
    );
  }

  addIntoCall(callId: string, calls: string[], numbers: string[]) {
    return this.sdk.addIntoCall(callId, calls, numbers);
  }

  moveVoicemail(voiceimail: Voicemail): Promise<unknown> {
    var destination: VoicemailFolder = VoicemailFolder.OLD;
    if (voiceimail.location === destination) {
      destination = VoicemailFolder.NEW;
    }
    return this.sdk.moveVoicemail(
      [voiceimail.fileName],
      voiceimail.location,
      destination
    );
  }

  deleteVoicemail(voiceimail: Voicemail): Promise<unknown> {
    return this.sdk.deleteVoicemail([voiceimail.fileName], voiceimail.location);
  }

  downloadVoicemail(voiceimail: Voicemail): Promise<VoicemailDownload> {
    return this.sdk.downloadVoicemail(voiceimail.fileName, voiceimail.location);
  }
}

export default DefaultSdkConnector;
