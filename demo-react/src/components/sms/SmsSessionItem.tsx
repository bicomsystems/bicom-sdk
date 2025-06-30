import { SmsSession } from "@bicomsystems/bicom-sdk";
import { Button } from "primereact/button";
import "./SmsSessionItem.css";

export interface SmsSessionItemProps {
  smsSession: SmsSession;
  showSmsSession: (smsSession: SmsSession) => void;
}

function SmsSessionItem(props: SmsSessionItemProps) {
  return (
    <div className="sms-session-item">
      <div>{props.smsSession.info.remoteNumber}</div>
      <div>{props.smsSession.info.unreadCount}</div>
      <div>
        <Button
          label="Show"
          onClick={() => {
            props.showSmsSession(props.smsSession);
          }}
        />
        <Button
          label="Delete"
          severity="danger"
          onClick={() => {
            props.smsSession.deleteSession();
          }}
        />
      </div>
    </div>
  );
}

export default SmsSessionItem;
