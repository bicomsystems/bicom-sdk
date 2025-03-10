import {
  EnhancedService,
  Voicemail,
  VoicemailDownload,
  VoicemailList,
} from "bicom-sdk";
import { ConnectionState } from "bicom-sdk";
import { Conference, StaticConferenceInfo } from "bicom-sdk";
import { CallModel } from "../types/CallModel";
import { Device } from "bicom-sdk";
import { ProfileInfo } from "bicom-sdk";
import { MuteAction } from "bicom-sdk";

export interface SdkConnector {
  setListener(listener: SdkConnectorListener): void;
  connect: (host: string, email: string, password: string) => void;
  disconnect: () => void;
  makeCall(number: string, audioElement?: HTMLAudioElement): void;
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
  startStaticConference: (
    conferenceNumber: string,
    device: Device,
    numbers: string[]
  ) => Promise<unknown>;
  startDynamicConference: (
    conferenceNumber: string,
    fromNumber: string,
    device: Device,
    numbers: string[]
  ) => Promise<unknown>;
  joinDynamicConference: (
    conferenceId: string,
    fromNumber: string,
    device: Device,
    numbers: string[]
  ) => Promise<unknown>;
  kickParticipantFromConference(
    conferenceId: string,
    participantUid: string
  ): Promise<unknown>;
  muteParticipantInConference(
    conferenceId: string,
    participantUid: string,
    muteAction: MuteAction
  ): Promise<unknown>;
  addIntoCall(callId: string, calls: string[], numbers: string[]): void;
  get profileInfo(): ProfileInfo | undefined;
  moveVoicemail(voiceimail: Voicemail): Promise<unknown>;
  deleteVoicemail(voiceimail: Voicemail): Promise<unknown>;
  downloadVoicemail(voiceimail: Voicemail): Promise<VoicemailDownload>;
}

export interface SdkConnectorListener {
  onConnectionChange: (connectionState: ConnectionState) => void;
  onActiveCallsUpdated: (activeCalls: CallModel[]) => void;
  onStaticConferencesUpdated: (conferences: StaticConferenceInfo[]) => void;
  onDynamicConferencesUpdated: (conferences: Conference[]) => void;
  onCallAutoAnswer: (xGlocomId: string) => void;
  onVoicemailListUpdated: (voicemailList: VoicemailList) => void;
}
