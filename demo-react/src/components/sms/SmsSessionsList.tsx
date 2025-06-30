import { SmsSession } from "@bicomsystems/bicom-sdk";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { Divider } from "primereact/divider";
import { InputText } from "primereact/inputtext";
import { useState } from "react";
import "./SmsSessionsList.css";
import { VirtualScroller } from "primereact/virtualscroller";

export interface SmsSessionsListProps {
  smsSessions: SmsSession[];
  getSmsSession: (number: string) => Promise<SmsSession>;
  showSmsSession: (smsSession: SmsSession) => void;
}

function SmsSessionsList(props: SmsSessionsListProps) {
  const [newSessionNumberDialogVisible, setNewSessionNumberDialogVisible] =
    useState(false);
  const [newSessionNumber, setNewSessionNumber] = useState("");

  const smsItemTemplate = (item: SmsSession) => (
    <div className="sms-session-item">
      <div>{item.info.remoteNumber}</div>
      <div>{item.info.unreadCount}</div>
      <div>
        <Button
          label="Show"
          onClick={() => {
            props.showSmsSession(item);
          }}
        />
        <Button
          label="Delete"
          severity="danger"
          onClick={() => {
            item.deleteSession();
          }}
        />
      </div>
    </div>
  );

  return (
    <div className="sms-sessions-list">
      <Dialog
        header="Enter number"
        visible={newSessionNumberDialogVisible}
        onHide={() => {
          setNewSessionNumberDialogVisible(false);
        }}
      >
        <div>
          <InputText
            value={newSessionNumber}
            onChange={(e) => setNewSessionNumber(e.target.value)}
            type="text"
            placeholder="Number"
          />
          <Button
            label="Create session"
            onClick={() => {
              props.getSmsSession(newSessionNumber);
            }}
          />
        </div>
      </Dialog>
      <Button
        label="New session"
        onClick={() => {
          setNewSessionNumber("");
          setNewSessionNumberDialogVisible(true);
        }}
      />
      <Divider />
      <VirtualScroller
        items={props.smsSessions}
        itemSize={50}
        itemTemplate={smsItemTemplate}
        className="sms-list-scroll"
      />
    </div>
  );
}

export default SmsSessionsList;
