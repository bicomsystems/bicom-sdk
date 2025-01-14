import { Call } from "bicom-sdk";
import {
  BicomSDK,
  CallManagerEvents,
  ConnectionState,
  StatusEvents,
} from "bicom-sdk";
import { SdkConnector, SdkConnectorListener } from "./SdkConnector";

class DefaultSdkConnector implements SdkConnector {
  sdk: BicomSDK = new BicomSDK();
  listener: SdkConnectorListener | undefined;
  activeCalls: Call[] = [];

  constructor() {
    this.sdk.emitter.on(StatusEvents.CALL_STATE_CHANGED, (eventData) => {
      switch (eventData.event) {
        case CallManagerEvents.ADDED:
          this.activeCalls.push(eventData.callData);
          this.listener?.onActiveCallsUpdated(this.activeCalls);
          break;
        case CallManagerEvents.REMOVED:
          const callToBeRemovedIndex = this.activeCalls.findIndex(
            (call) => call.id === eventData.id
          );
          this.activeCalls.splice(callToBeRemovedIndex, 1);
          this.listener?.onActiveCallsUpdated(this.activeCalls);
          break;
        case CallManagerEvents.SESSION_ESTABLISHED:
          const callToBeUpdated = this.activeCalls.find(
            (call) => call.id === eventData.callData.id
          );
          if (!callToBeUpdated) {
            return;
          }
          Object.assign(callToBeUpdated, eventData.callData);
          this.listener?.onActiveCallsUpdated(this.activeCalls);
          break;
      }
    });

    this.sdk.emitter.on(
      StatusEvents.CONNECTION_STATE_CHANGED,
      (connectionState: ConnectionState) => {
        switch (connectionState) {
          case ConnectionState.CONNECTED:
            this.listener?.onConnectionChange(connectionState);
            break;
          case ConnectionState.DISCONNECTED:
            this.listener?.onConnectionChange(connectionState);
            break;
        }
      }
    );
  }

  setListener(listener: SdkConnectorListener): void {
    this.listener = listener;
  }

  connect(
    host: string,
    extension: string,
    secret: string,
    displayName: string,
    appName: string
  ) {
    this.sdk.setAuthData(host, extension, displayName, appName, secret);
    this.sdk.connect();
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
}

export default DefaultSdkConnector;
