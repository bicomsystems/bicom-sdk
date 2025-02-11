import { Call } from "bicom-sdk";
import { BicomSDK, ConnectionState, StatusEvents } from "bicom-sdk";
import { SdkConnector, SdkConnectorListener } from "./SdkConnector";

class DefaultSdkConnector implements SdkConnector {
  sdk: BicomSDK = new BicomSDK();
  listener: SdkConnectorListener | undefined;
  activeCalls: Call[] = [];

  constructor() {
    this.sdk.emitter.on(StatusEvents.CALL_LIST_UPDATED, (calls: Call[]) => {
      this.activeCalls = calls;
      this.listener?.onActiveCallsUpdated(this.activeCalls);
    });

    this.sdk.emitter.on(
      StatusEvents.CONNECTION_STATE_CHANGED,
      (connectionState: ConnectionState) => {
        this.listener?.onConnectionChange(connectionState);
      }
    );
  }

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
}

export default DefaultSdkConnector;
