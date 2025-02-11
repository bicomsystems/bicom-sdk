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
import { Call, ConnectionState } from "bicom-sdk";

const sdkConnector: SdkConnector = new DefaultSdkConnector();

function App() {
  const toast = useRef<Toast>(null);

  var [sipConnected, setSipConnected] = useState(false);
  var [activeCalls, setActiveCalls] = useState<Call[]>([]);
  var [allowDisconnect, setAllowDisconnect] = useState(false);

  const showToastMessage = (message: ToastMessageOptions) => {
    toast.current?.show(message);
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
      setAllowDisconnect(connectionState !== ConnectionState.DISCONNECTED);
    }

    onActiveCallsUpdated(activeCalls: Call[]) {
      const updatedList = [...activeCalls];
      setActiveCalls(updatedList);
    }
  }

  sdkConnector.setListener(new Listener());

  return (
    <div id="app">
      <Header sipConnected={sipConnected} />
      <div className="content">
        <MainContent
          sdkConnector={sdkConnector}
          allowDisconnect={allowDisconnect}
          activeCalls={activeCalls}
          showToastMessage={showToastMessage}
        />
      </div>
      <Toast position="bottom-right" ref={toast} />
    </div>
  );
}

export default App;
