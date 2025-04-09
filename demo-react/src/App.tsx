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
  AdditionalOptions,
  AsyncRequestEvent,
  AsyncRequestState,
  EnhancedService,
  MobilePhone,
  NotConnectedError,
  ParkedCall,
  PwpConnectionState,
  PwpServiceConnectionState,
  SipConnectionState,
  SipServiceConnectionState,
  ParkingLot,
  PwpConfigItem,
  SipConfig,
  VoicemailList,
} from "@bicomsystems/bicom-sdk";
import { Conference, StaticConferenceInfo } from "@bicomsystems/bicom-sdk";
import { Sidebar } from "primereact/sidebar";
import SidebarContent from "./components/SidebarContent";
import { CallModel } from "./types/CallModel";

const sdkConnector: SdkConnector = new DefaultSdkConnector();

function App() {
  const toast = useRef<Toast>(null);
  const audioElement = useRef<HTMLAudioElement>(null);

  const [sideBarVisible, setSideBarVisible] = useState(false);
  const [sipConnectionState, setSipConnectionState] = useState(
    SipConnectionState.DISCONNECTED
  );
  const [pwpConnectionState, setPwpConnectionState] = useState(
    PwpConnectionState.DISCONNECTED
  );
  const [activeCalls, setActiveCalls] = useState<CallModel[]>([]);
  const [parkedCalls, setParkedCalls] = useState<ParkedCall[]>([]);
  const [mobilePhones, setMobilePhones] = useState<MobilePhone[]>([]);
  const [allowDisconnect, setAllowDisconnect] = useState(false);
  const [dynamicConferences, setDynamicConferences] = useState<Conference[]>(
    []
  );
  const [staticConferences, setStaticConferences] = useState<
    StaticConferenceInfo[]
  >([]);
  const [callRecordingEnabled, setCallRecordingEnabled] = useState(
    sdkConnector.isServiceEnabled(EnhancedService.START_CALL_RECORDING)
  );
  const [voicemailList, setVoicemailList] = useState<VoicemailList>({
    new: [],
    old: [],
  });
  const [phoneDndChecked, setPhoneDndChecked] = useState(false);

  const showToastMessage = (message: ToastMessageOptions) => {
    toast.current?.show(message);
  };

  const connect = (
    host: string,
    email: string,
    password: string,
    deviceUid: string
  ) => {
    try {
      sdkConnector.connect(host, email, password, deviceUid);
    } catch (err: unknown) {
      if (isNotConnectedError(err)) {
        const error: NotConnectedError = err;
        if (checkIfErrorHasMessage(error)) {
          showErrorToast(error.message);
        }
      }
    }
  };

  const connectSkipSIP = (
    host: string,
    email: string,
    password: string,
    deviceUid: string
  ) => {
    try {
      sdkConnector.connectSkipSIP(host, email, password, deviceUid);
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
    sdkConnector.disconnect().catch((err) => {
      showErrorToast(err.message);
    });
  };

  const togglePhoneDnd = (dndStatus: boolean) => {
    setPhoneDndChecked(dndStatus);
    sdkConnector
      .togglePhoneDnd(dndStatus)
      .then(() => {})
      .catch((err) => {
        setPhoneDndChecked(!dndStatus);
        showErrorToast(err.message);
      });
  };

  const makeCall = (number: string, callbackNumber?: string) => {
    const audioCurrent = audioElement.current ?? undefined;
    try {
      if (callbackNumber) {
        sdkConnector.makeCallWithCallback(callbackNumber, number);
        return;
      }
      sdkConnector.makeCall(number, audioCurrent);
    } catch (err: unknown) {
      if (isNotConnectedError(err)) {
        const error: NotConnectedError = err;
        if (checkIfErrorHasMessage(error)) {
          showErrorToast(error.message);
        }
      }
    }
  };

  const takeCall = (number: string) => {
    const audioCurrent = audioElement.current ?? undefined;
    try {
      sdkConnector.makeCall(number, audioCurrent, false);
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
    try {
      const audioCurrent = audioElement.current ?? undefined;
      sdkConnector.answerCall(callId, audioCurrent);
    } catch (err: unknown) {
      if (isNotConnectedError(err)) {
        const error: NotConnectedError = err;
        if (checkIfErrorHasMessage(error)) {
          showErrorToast(error.message);
        }
        return;
      }
    }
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

  const checkIfErrorHasMessage = (err: unknown) => {
    return (
      err &&
      typeof err === "object" &&
      "message" in err &&
      typeof err.message === "string"
    );
  };

  const getProfileInfo = () => {
    return sdkConnector.profileInfo;
  };
  const [parkingLots, setParkingLots] = useState<ParkingLot[]>([]);
  const [configItems, setConfigItems] = useState<PwpConfigItem[]>([]);
  const [additionalOptions, setAdditionalOptions] =
    useState<AdditionalOptions>();
  const [sipConfig, setSipConfig] = useState<SipConfig>();
  const [glocomSipProxy, setGlocomSipProxy] = useState("");

  class Listener implements SdkConnectorListener {
    onPwpServiceConnectionChange(
      pwpServiceConnectionState: PwpServiceConnectionState
    ) {
      switch (pwpServiceConnectionState.state) {
        case PwpConnectionState.CONNECTED:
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

        case PwpConnectionState.CONNECTING:
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: "Connecting.",
            life: 2000,
          });
          break;

        case PwpConnectionState.DISCONNECTED: {
          let detail = "Connection closed ";
          if (pwpServiceConnectionState.errorCode) {
            detail =
              detail + "with error code " + pwpServiceConnectionState.errorCode;
            if (pwpServiceConnectionState.message) {
              detail = detail + " message " + pwpServiceConnectionState.message;
            }
          }
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: detail,
            life: 2000,
          });
          break;
        }
      }

      setPwpConnectionState(pwpServiceConnectionState.state);
      setAllowDisconnect(
        pwpServiceConnectionState.state === PwpConnectionState.CONNECTED
      );
    }

    onSipServiceConnectionChange(
      sipServiceConnectionState: SipServiceConnectionState
    ) {
      switch (sipServiceConnectionState.state) {
        case SipConnectionState.CONNECTED:
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: "SIP connection established.",
            life: 2000,
          });
          break;
        case SipConnectionState.CONNECTING:
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: "Connecting SIP",
            life: 2000,
          });
          break;
        case SipConnectionState.DISCONNECTED:
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: "SIP Disconnected",
            life: 2000,
          });
          break;
      }

      setSipConnectionState(sipServiceConnectionState.state);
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

    onParkedCallsListUpdated(parkedCalls: ParkedCall[]) {
      setParkedCalls(parkedCalls);
    }

    onMobilePhonesListUpdated(mobilePhones: MobilePhone[]) {
      setMobilePhones(mobilePhones);
    }

    onAsyncRequestEvent(event: AsyncRequestEvent) {
      if (
        event.actionName === "CallbackAction" &&
        event.state === AsyncRequestState.FAILED
      ) {
        showErrorToast("Callback failed " + event.stateText);
      }
    }

    onParkingLotsUpdated(pLots: ParkingLot[]) {
      setParkingLots(pLots);
    }

    onConfigItemsUpdated(configItems: PwpConfigItem[]) {
      setConfigItems(configItems);
    }

    onAdditionalOptionsUpdated(additionalOptions: AdditionalOptions) {
      setAdditionalOptions(additionalOptions);
    }

    onSipConfigUpdated(sipConfig: SipConfig) {
      setSipConfig(sipConfig);
    }

    onGlocomSipProxyUpdated(glocomSipProxy: string) {
      setGlocomSipProxy(glocomSipProxy);
    }
  }

  sdkConnector.setListener(new Listener());

  return (
    <div id="app">
      <Header
        sipConnectionState={sipConnectionState}
        pwpConnectionState={pwpConnectionState}
        getProfileInfo={getProfileInfo}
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
          connectSkipSIP={connectSkipSIP}
          disconnect={disconnect}
          allowDisconnect={allowDisconnect}
          togglePhoneDnd={togglePhoneDnd}
          isDndEnabledInEnhancedServices={sdkConnector.isDndEnabledInEnhancedServices()}
          phoneDndChecked={phoneDndChecked}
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
          parkedCalls={parkedCalls}
          takeCall={takeCall}
          mobilePhones={mobilePhones}
          isNotConnectedError={isNotConnectedError}
          showErrorToast={showErrorToast}
          checkIfErrorHasMessage={checkIfErrorHasMessage}
          parkingLots={parkingLots}
          configItems={configItems}
          sipConfig={sipConfig}
          additionalOptions={additionalOptions}
          glocomSipProxy={glocomSipProxy}
        />
      </div>
      <Toast position="bottom-right" ref={toast} />
      <audio ref={audioElement} />
    </div>
  );
}

export default App;
