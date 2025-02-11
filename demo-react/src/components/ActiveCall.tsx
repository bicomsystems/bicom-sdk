import { Button } from "primereact/button";
import "./ActiveCall.css";
import DTMFHandler from "./DTMFHandler";
import { Call, CallRecordingState, SIPSessionState } from "bicom-sdk";
import { Message } from "primereact/message";
import TransferCallHandler from "./TransferCallHandler";

interface ActiveCallProps {
  activeCalls: Call[];
  onHangup: (callId: string, supervisedTransferInProgress: boolean) => void;
  onAnswer: (callId: string) => void;
  onMute: (callId: string) => void;
  onUnmute: (callId: string) => void;
  onHold: (callId: string) => void;
  onUnhold: (callId: string) => void;
  onSendDtmf: (callId: string, digit: string) => void;
  onTransferCall: (callId: string, number: string, supervised: boolean) => void;
  onCompleteSupervisedTransfer: (callId: string) => void;
}

function ActiveCall(props: ActiveCallProps) {
  const checkIsCallEstablished = (call: Call) => {
    return call.state === SIPSessionState.Established;
  };

  return (
    <div className="active-calls-wrapper">
      {props.activeCalls.map((activeCall) => (
        <div key={activeCall.id} className="active-call-content-wrapper">
          <span className="remote-number">{activeCall.connectedName}</span>
          {activeCall.outgoing && !checkIsCallEstablished(activeCall) && (
            <Button
              label="Hangup"
              severity="danger"
              onClick={() => props.onHangup(activeCall.id)}
            />
          )}
          {!activeCall.outgoing && (
            <>
              {!checkIsCallEstablished(activeCall) && (
                <>
                  <Button
                    label="Reject"
                    severity="danger"
                    onClick={() => props.onHangup(activeCall.id)}
                  />
                  <Button
                    label="Answer"
                    severity="success"
                    onClick={() => props.onAnswer(activeCall.id)}
                  />
                </>
              )}
            </>
          )}
          {checkIsCallEstablished(activeCall) && (
            <>
              <div className="-call-functions-container">
                <div className="primary-call-functions-container">
                  <Button
                    label="Transfer"
                    severity="success"
                    visible={activeCall.supervisedTransferInProgress}
                    onClick={() =>
                      props.onCompleteSupervisedTransfer(activeCall.id)
                    }
                  />
                  <Button
                    label="Hangup"
                    severity="danger"
                    onClick={() =>
                      props.onHangup(
                        activeCall.id,
                        activeCall.supervisedTransferInProgress
                      )
                    }
                  />
                  <Button
                    label="Mute"
                    severity="info"
                    visible={!activeCall.muted}
                    onClick={() => props.onMute(activeCall.id)}
                  />
                  <Button
                    label="Unmute"
                    severity="secondary"
                    visible={activeCall.muted}
                    onClick={() => props.onUnmute(activeCall.id)}
                  />
                  <Button
                    label="Hold"
                    severity="info"
                    visible={!activeCall.onHold}
                    onClick={() => props.onHold(activeCall.id)}
                  />
                  <Button
                    label="Unhold"
                    severity="secondary"
                    visible={activeCall.onHold}
                    onClick={() => props.onUnhold(activeCall.id)}
                  />
                </div>
                <div className="call-info-container">
                  {activeCall.recordingState ===
                    CallRecordingState.RECORDING_PAUSED && (
                    <Message severity="warn" text="Call recording paused" />
                  )}
                  {activeCall.recordingState ===
                    CallRecordingState.RECORDING && (
                    <Message severity="error" text="Call recording active" />
                  )}
                </div>
              </div>
              <div className="secondary-call-functions-container">
                <DTMFHandler
                  sendDTMF={props.onSendDtmf}
                  callId={activeCall.id}
                />
                {!activeCall.supervisedTransferInProgress && (
                  <TransferCallHandler
                    transferCall={props.onTransferCall}
                    callId={activeCall.id}
                  />
                )}
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default ActiveCall;
