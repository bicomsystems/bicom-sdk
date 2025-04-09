import { Call, CallRecordingState, ParkingLot } from "@bicomsystems/bicom-sdk";
import { Button } from "primereact/button";
import { Message } from "primereact/message";
import DTMFHandler from "./DTMFHandler";
import TransferCallHandler from "./TransferCallHandler";
import "./ActiveCall.css";
import ParkCallHandler from "./ParkCallHandler";

interface ActiveCallProps {
  activeCall: Call;
  checkIsCallEstablished: (call: Call) => boolean;
  callRecordingEnabled: boolean;
  onHangup: (callId: string, supervisedTransferInProgress: boolean) => void;
  onAnswer: (callId: string) => void;
  onMute: (callId: string) => void;
  onUnmute: (callId: string) => void;
  onHold: (callId: string) => void;
  onUnhold: (callId: string) => void;
  onSendDtmf: (callId: string, digit: string) => void;
  onTransferCall: (callId: string, number: string, supervised: boolean) => void;
  onCompleteSupervisedTransfer: (callId: string) => void;
  onStartCallRecording: (callId: string) => void;
  onPauseCallRecording: (callId: string) => void;
  onStopCallRecording: (callId: string) => void;
  onAddToCall: (callId: string) => void;
  onParkCall: (callId: string, parkinglot?: string) => void;
  parkingLots: ParkingLot[];
}

function ActiveCall(props: ActiveCallProps) {
  return (
    <div key={props.activeCall.id} className="active-call-content-wrapper">
      {props.activeCall.outgoing &&
        !props.checkIsCallEstablished(props.activeCall) && (
          <div className="active-call-unestablished">
            {props.activeCall.connectedName && (
              <div className="remote-number">
                {props.activeCall.connectedName}
              </div>
            )}
            {!props.activeCall.connectedName && (
              <div className="remote-number">
                {props.activeCall.connectedNumber}
              </div>
            )}
            <Button
              label="Hangup"
              severity="danger"
              onClick={() =>
                props.onHangup(
                  props.activeCall.id,
                  props.activeCall.supervisedTransferInProgress
                )
              }
            />
          </div>
        )}
      {!props.activeCall.outgoing && (
        <>
          {!props.checkIsCallEstablished(props.activeCall) && (
            <div className="active-call-unestablished-incoming">
              <div className="remote-number">
                {props.activeCall.connectedName}
              </div>
              <div className="active-call-unestablished-incoming-action-buttons">
                <Button
                  label="Reject"
                  severity="danger"
                  onClick={() =>
                    props.onHangup(
                      props.activeCall.id,
                      props.activeCall.supervisedTransferInProgress
                    )
                  }
                />
                <Button
                  label="Answer"
                  severity="success"
                  onClick={() => props.onAnswer(props.activeCall.id)}
                />
              </div>
            </div>
          )}
        </>
      )}
      {props.checkIsCallEstablished(props.activeCall) && (
        <div className="active-call-established-container">
          <div className="remote-number">{props.activeCall.connectedName}</div>
          <div className="primary-call-functions-container">
            <Button
              className="call-action-button"
              label="Transfer"
              severity="success"
              visible={props.activeCall.supervisedTransferInProgress}
              onClick={() =>
                props.onCompleteSupervisedTransfer(props.activeCall.id)
              }
            />
            <Button
              className="call-action-button"
              label="Hangup"
              severity="danger"
              onClick={() =>
                props.onHangup(
                  props.activeCall.id,
                  props.activeCall.supervisedTransferInProgress
                )
              }
            />
            <Button
              className="call-action-button"
              label="Mute"
              severity="info"
              visible={!props.activeCall.muted}
              onClick={() => props.onMute(props.activeCall.id)}
            />
            <Button
              className="call-action-button"
              label="Unmute"
              severity="secondary"
              visible={props.activeCall.muted}
              onClick={() => props.onUnmute(props.activeCall.id)}
            />
            <Button
              className="call-action-button"
              label="Hold"
              severity="info"
              visible={!props.activeCall.onHold}
              onClick={() => props.onHold(props.activeCall.id)}
            />
            <Button
              className="call-action-button"
              label="Unhold"
              severity="secondary"
              visible={props.activeCall.onHold}
              onClick={() => props.onUnhold(props.activeCall.id)}
            />
          </div>
          {props.callRecordingEnabled && (
            <div className="call-info-container-rec-enabled">
              <Button
                className="call-action-button"
                label="Start REC"
                severity="danger"
                visible={
                  props.activeCall.recordingState ===
                  CallRecordingState.NOT_RECORDING
                }
                onClick={() => props.onStartCallRecording(props.activeCall.id)}
              />
              <Button
                className="call-action-button"
                label="Pause REC"
                severity="warning"
                visible={
                  props.activeCall.recordingState ===
                  CallRecordingState.RECORDING
                }
                onClick={() => props.onPauseCallRecording(props.activeCall.id)}
              />
              <Button
                className="call-action-button"
                label="Resume REC"
                severity="warning"
                visible={
                  props.activeCall.recordingState ===
                  CallRecordingState.RECORDING_PAUSED
                }
                onClick={() => props.onStartCallRecording(props.activeCall.id)}
              />
              <Button
                className="call-action-button"
                label="Stop REC"
                severity="danger"
                visible={
                  props.activeCall.recordingState ===
                    CallRecordingState.RECORDING ||
                  props.activeCall.recordingState ===
                    CallRecordingState.RECORDING_PAUSED
                }
                onClick={() => props.onStopCallRecording(props.activeCall.id)}
              />
            </div>
          )}
          {!props.callRecordingEnabled && (
            <div className="call-info-container-rec-disabled">
              {props.activeCall.recordingState ===
                CallRecordingState.RECORDING_PAUSED && (
                <Message severity="warn" text="Call recording paused" />
              )}
              {props.activeCall.recordingState ===
                CallRecordingState.RECORDING && (
                <Message severity="error" text="Call recording active" />
              )}
            </div>
          )}
          <Button
            label="Add to call"
            icon="pi pi-plus"
            className="call-action-button"
            onClick={() => props.onAddToCall(props.activeCall.id)}
          />
          <ParkCallHandler
            parkCall={(slot) => {
              props.onParkCall(props.activeCall.id, slot);
            }}
            parkingLots={props.parkingLots}
          />
          <div className="secondary-call-functions-container">
            <DTMFHandler
              sendDTMF={props.onSendDtmf}
              callId={props.activeCall.id}
            />
            {!props.activeCall.supervisedTransferInProgress && (
              <TransferCallHandler
                transferCall={props.onTransferCall}
                callId={props.activeCall.id}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ActiveCall;
