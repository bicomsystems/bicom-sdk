import Header from "./components/Header";
import MainContent from "./components/MainContent";
import { Toast, ToastMessageOptions } from "primereact/toast";
import "./App.css";
import { useRef, useState } from "react";
import {
  SdkConnector,
  SdkConnectorListener,
} from "./sdk-connector/SdkConnector";
import DefaultSdkConnector from "./sdk-connector/DefaultSdkConnector";
import {
  AlreadyDisconnectedError,
  ConnectionState,
  EnhancedService,
  NotConnectedError,
  VoicemailList,
} from "bicom-sdk";
import { Conference, StaticConferenceInfo } from "bicom-sdk";
import { Sidebar } from "primereact/sidebar";
import SidebarContent from "./components/SidebarContent";
import { CallModel } from "./types/CallModel";

const sdkConnector: SdkConnector = new DefaultSdkConnector();

function App() {
  const toast = useRef<Toast>(null);
  const audioElement = useRef<HTMLAudioElement>(null);

  var [sideBarVisible, setSideBarVisible] = useState(false);
  var [sipConnected, setSipConnected] = useState(false);
  var [activeCalls, setActiveCalls] = useState<CallModel[]>([]);
  var [allowDisconnect, setAllowDisconnect] = useState(false);
  var [dynamicConferences, setDynamicConferences] = useState<Conference[]>([]);
  var [staticConferences, setStaticConferences] = useState<
    StaticConferenceInfo[]
  >([]);
  var [callRecordingEnabled, setCallRecordingEnabled] = useState(
    sdkConnector.isServiceEnabled(EnhancedService.START_CALL_RECORDING)
  );
  var [voicemailList, setVoicemailList] = useState<VoicemailList>({
    new: [],
    old: [],
  });

  const showToastMessage = (message: ToastMessageOptions) => {
    toast.current?.show(message);
  };

  const connect = (host: string, email: string, password: string) => {
    try {
      sdkConnector.connect(host, email, password);
    } catch (err: unknown) {
      if (isNotConnectedError(err)) {
        const error: NotConnectedError = err;
        if (checkIfErrorHasMessage(error)) {
          showErrorToast(error.message);
        }
      }
    }
  };

  const disconnect = () => {
    try {
      sdkConnector.disconnect();
    } catch (err: unknown) {
      if (isAlreadyDisconnectedError(err)) {
        const error: AlreadyDisconnectedError = err;
        showErrorToast(error.message);
      } else {
        showErrorToast();
      }
    }
  };

  const makeCall = (number: string) => {
    const audioCurrent = audioElement.current ?? undefined;
    try {
      sdkConnector.makeCall(
        sdkConnector.profileInfo?.tenantCode + number,
        audioCurrent
      );
    } catch (err: unknown) {
      if (isNotConnectedError(err)) {
        const error: NotConnectedError = err;
        if (checkIfErrorHasMessage(error)) {
          showErrorToast(error.message);
        }
      }
    }
  };

  const answerCall = (callId: string) => {
    const audioCurrent = audioElement.current ?? undefined;
    sdkConnector.answerCall(callId, audioCurrent);
  };

  const showErrorToast = (message?: string) => {
    const errorToast: ToastMessageOptions = {
      severity: "error",
      summary: "Error",
      detail: message || "Unknown error!",
      life: 2000,
    };

    showToastMessage(errorToast);
  };

  const isNotConnectedError = (value: unknown): value is NotConnectedError => {
    return typeof value === "object" && value !== null && "message" in value;
  };

  const isAlreadyDisconnectedError = (
    value: unknown
  ): value is AlreadyDisconnectedError => {
    return typeof value === "object" && value !== null && "message" in value;
  };

  const checkIfErrorHasMessage = (err: unknown) => {
    return (
      err &&
      typeof err === "object" &&
      "message" in err &&
      typeof err.message === "string"
    );
  };

  class Listener implements SdkConnectorListener {
    onConnectionChange(connectionState: ConnectionState) {
      switch (connectionState) {
        case ConnectionState.CONNECTED:
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: "Connection established.",
            life: 2000,
          });
          setCallRecordingEnabled(
            sdkConnector.isServiceEnabled(EnhancedService.START_CALL_RECORDING)
          );
          break;
        case ConnectionState.DISCONNECTED:
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: "Connection closed.",
            life: 2000,
          });
          break;
        case ConnectionState.SIP_DISCONNECTED:
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: "SIP connection closed.",
            life: 2000,
          });
          break;
        case ConnectionState.CONNECTING:
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: "Connecting.",
            life: 2000,
          });
          break;
        case ConnectionState.AUTHORIZING_PW_PROXY_FAILED:
          toast.current?.show({
            severity: "error",
            summary: "Error",
            detail: "Authorization failed.",
            life: 2000,
          });
          break;
      }
      setSipConnected(connectionState === ConnectionState.CONNECTED);
      setAllowDisconnect(
        connectionState !== ConnectionState.DISCONNECTED &&
          connectionState !== ConnectionState.AUTHORIZING_PW_PROXY_FAILED
      );
    }

    onActiveCallsUpdated(activeCalls: CallModel[]) {
      const updatedList = [...activeCalls];
      setActiveCalls(updatedList);
    }

    onStaticConferencesUpdated(conferences: StaticConferenceInfo[]) {
      const updatedList = [...conferences];
      setStaticConferences(updatedList);
    }

    onDynamicConferencesUpdated(conferences: Conference[]) {
      const updatedList = [...conferences];
      setDynamicConferences(updatedList);
    }

    onCallAutoAnswer(xGlocomId: string) {
      answerCall(xGlocomId);
    }

    onVoicemailListUpdated(voicemailList: VoicemailList) {
      setVoicemailList(voicemailList);
    }
  }

  sdkConnector.setListener(new Listener());

  return (
    <div id="app">
      <Header
        sipConnected={sipConnected}
        onSettingsIconClick={() => {
          setSideBarVisible(!sideBarVisible);
        }}
      />
      <Sidebar
        visible={sideBarVisible}
        onHide={() => setSideBarVisible(false)}
        position="right"
        header={<div className="sidebar-title">Settings</div>}
      >
        <SidebarContent
          connect={connect}
          disconnect={disconnect}
          allowDisconnect={allowDisconnect}
        />
      </Sidebar>
      <div className="content">
        <MainContent
          sdkConnector={sdkConnector}
          activeCalls={activeCalls}
          staticConferences={staticConferences}
          dynamicConferences={dynamicConferences}
          voicemailList={voicemailList}
          callRecordingEnabled={callRecordingEnabled}
          showToastMessage={showToastMessage}
          makeCall={makeCall}
          answerCall={answerCall}
        />
      </div>
      <Toast position="bottom-right" ref={toast} />
      <audio ref={audioElement} />
    </div>
  );
}

export default App;
