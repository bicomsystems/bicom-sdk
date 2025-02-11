import { useRef } from "react";
import ConnectionManager from "./ConnectionManager";
import Dialer from "./Dialer";
import ActiveCall from "./ActiveCall";
import { Divider } from "primereact/divider";
import "./MainContent.css";
import { SdkConnector } from "../sdk-connector/SdkConnector";
import { ToastMessageOptions } from "primereact/toast";
import { AlreadyDisconnectedError, NotConnectedError, Call } from "bicom-sdk";

interface MainContentProps {
  sdkConnector: SdkConnector;
  activeCalls: Call[];
  allowDisconnect: boolean;
  showToastMessage: (message: ToastMessageOptions) => void;
}

function MainContent(props: MainContentProps) {
  const audioElement = useRef<HTMLAudioElement>(null);

  const connect = (host: string, email: string, password: string) => {
    try {
      props.sdkConnector.connect(host, email, password);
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
      props.sdkConnector.disconnect();
    } catch (err: unknown) {
      if (isAlreadyDisconnectedError(err)) {
        const error: AlreadyDisconnectedError = err;
        showErrorToast(error.message);
      } else {
        showErrorToast();
      }
    }
  };

  const call = (number: string) => {
    const audioCurrent = audioElement.current ?? undefined;
    try {
      props.sdkConnector.makeCall(number, audioCurrent);
    } catch (err: unknown) {
      if (isNotConnectedError(err)) {
        const error: NotConnectedError = err;
        if (checkIfErrorHasMessage(error)) {
          showErrorToast(error.message);
        }
      }
    }
  };

  const hangup = (callId: string, supervisedTransferInProgress: boolean) => {
    if (supervisedTransferInProgress) {
      props.sdkConnector.cancelSupervisedTransfer(callId);
    } else {
      props.sdkConnector.hangup(callId);
    }
  };

  const answer = (callId: string) => {
    const audioCurrent = audioElement.current ?? undefined;
    props.sdkConnector.answerCall(callId, audioCurrent);
  };

  const mute = (callId: string) => {
    props.sdkConnector.mute(callId);
  };

  const unmute = (callId: string) => {
    props.sdkConnector.unmute(callId);
  };

  const hold = (callId: string) => {
    props.sdkConnector.hold(callId);
  };

  const unhold = (callId: string) => {
    props.sdkConnector.unhold(callId);
  };

  const sendDTMF = (callId: string, digit: string) => {
    props.sdkConnector.sendDTMF(callId, digit);
  };

  const transferCall = (
    callId: string,
    number: string,
    supervised: boolean
  ) => {
    if (supervised) {
      props.sdkConnector.transferCallSupervised(callId, number);
    } else {
      props.sdkConnector.transferCall(callId, number);
    }
  };

  const completeSupervisedTransfer = (callId: string) => {
    props.sdkConnector.completeSupervisedTransfer(callId);
  };

  const cancelSupervisedTransfer = (callId: string) => {
    props.sdkConnector.cancelSupervisedTransfer(callId);
  };

  function checkIfErrorHasMessage(err: unknown) {
    return (
      err &&
      typeof err === "object" &&
      "message" in err &&
      typeof err.message === "string"
    );
  }

  function isNotConnectedError(value: unknown): value is NotConnectedError {
    return typeof value === "object" && value !== null && "message" in value;
  }

  function isAlreadyDisconnectedError(
    value: unknown
  ): value is AlreadyDisconnectedError {
    return typeof value === "object" && value !== null && "message" in value;
  }

  function showErrorToast(message?: string) {
    const errorToast: ToastMessageOptions = {
      severity: "error",
      summary: "Error",
      detail: message || "Unknown error!",
      life: 2000,
    };

    props.showToastMessage(errorToast);
  }

  return (
    <div className="content-wrapper">
      <ConnectionManager
        onConnect={connect}
        onDisconnect={disconnect}
        allowDisconnect={props.allowDisconnect}
      />
      <Divider />
      <div className="call-wrapper">
        <div>
          <Dialer onCall={call} />
        </div>
        <div className="active-calls">
          <ActiveCall
            activeCalls={props.activeCalls}
            onHangup={hangup}
            onAnswer={answer}
            onMute={mute}
            onUnmute={unmute}
            onHold={hold}
            onUnhold={unhold}
            onSendDtmf={sendDTMF}
            onTransferCall={transferCall}
            onCompleteSupervisedTransfer={completeSupervisedTransfer}
          />
        </div>
      </div>
      <audio ref={audioElement} />
    </div>
  );
}

export default MainContent;
