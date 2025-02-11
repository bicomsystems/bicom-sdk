import { Call } from "bicom-sdk";
import { ConnectionState } from "bicom-sdk";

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
}

export interface SdkConnectorListener {
  onConnectionChange: (connectionState: ConnectionState) => void;
  onActiveCallsUpdated: (activeCalls: Call[]) => void;
}
