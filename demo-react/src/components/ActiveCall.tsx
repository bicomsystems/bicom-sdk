import { Button } from "primereact/button";
import "./ActiveCall.css";
import DTMFHandler from "./DTMFHandler";
import { Call, SIPSessionState } from "bicom-sdk";

interface ActiveCallProps {
  activeCalls: Call[];
  onHangup: (callId: string) => void;
  onAnswer: (callId: string) => void;
  onMute: (callId: string) => void;
  onUnmute: (callId: string) => void;
  onHold: (callId: string) => void;
  onUnhold: (callId: string) => void;
  onSendDtmf: (callId: string, digit: string) => void;
}

function ActiveCall(props: ActiveCallProps) {
  const checkIsCallEstablished = (call: Call) => {
    return call.state === SIPSessionState.Established;
  };

  return (
    <div className="active-calls-wrapper">
      {props.activeCalls.map((activeCall) => (
        <div key={activeCall.id} className="active-call-content-wrapper">
          <span className="remote-number">{activeCall.connectedNumber}</span>
          {(activeCall.outgoing || checkIsCallEstablished(activeCall)) && (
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
              <Button
                label="Mute"
                severity="info"
                onClick={() => props.onMute(activeCall.id)}
              />
              <Button
                label="Unmute"
                severity="secondary"
                onClick={() => props.onUnmute(activeCall.id)}
              />
              <Button
                label="Hold"
                severity="info"
                onClick={() => props.onHold(activeCall.id)}
              />
              <Button
                label="Unhold"
                severity="secondary"
                onClick={() => props.onUnhold(activeCall.id)}
              />
              <DTMFHandler sendDTMF={props.onSendDtmf} callId={activeCall.id} />
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default ActiveCall;
