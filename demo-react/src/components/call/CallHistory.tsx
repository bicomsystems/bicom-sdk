import { Button } from "primereact/button";
import CallHistoryItemComponent from "./CallHistoryItem";
import { Toolbar } from "primereact/toolbar";
import { Dialog } from "primereact/dialog";
import { useState } from "react";
import "./CallHistory.css";
import { CallHistory } from "@bicomsystems/bicom-sdk";

interface CallHistoryProps {
  callHistory: CallHistory | undefined;
  onCall: (number: string, callbackNumber?: string) => void;
  fetchCallHistory: (
    lastFetchedTimestamp: number,
    callHistoryLimit?: number
  ) => void;
  clearCallHistory: () => void;
  seenCallHistory: () => void;
}

function CallHistoryComponent(props: CallHistoryProps) {
  const [dialogVisible, setDialogVisible] = useState(false);
  const startContents = (
    <div className="flex gap-2">
      {props.callHistory !== undefined &&
        props.callHistory.missedCallsCount > 0 && (
          <h3 className="missed-calls-text">
            Missed calls: {props.callHistory.missedCallsCount}
          </h3>
        )}
    </div>
  );

  // Right section
  const endContents = (
    <div className="flex gap-2">
      <Button
        icon="pi pi-refresh"
        className="p-button-rounded p-button-primary button-size"
        onClick={() => {
          {
            if (props.callHistory !== undefined) {
              props.fetchCallHistory(props.callHistory.syncTimestamp, 100);
            } else {
              props.fetchCallHistory(0, 100);
            }
          }
        }}
      />
      <Button
        icon="pi pi-check"
        className="p-button-rounded p-button-success button-size"
        onClick={() => {
          props.seenCallHistory();
        }}
      />
      <Button
        icon="pi pi-trash"
        className="p-button-rounded p-button-danger button-size"
        onClick={() => setDialogVisible(true)}
      />
    </div>
  );

  return (
    <div>
      <Dialog
        header={"Delete call history"}
        visible={dialogVisible}
        onHide={() => {
          if (!dialogVisible) {
            return;
          }
          setDialogVisible(false);
        }}
      >
        <p>Are you sure you want to delete all entries from call history?</p>
        <div className="center-buttons">
          <Button
            label="Cancel"
            text
            onClick={() => {
              if (!dialogVisible) {
                return;
              }
              setDialogVisible(false);
            }}
          />
          <Button
            label="Delete"
            severity="danger"
            text
            onClick={() => {
              props.clearCallHistory();
              if (!dialogVisible) {
                return;
              }
              setDialogVisible(false);
            }}
          />
        </div>
      </Dialog>

      <Toolbar
        start={startContents}
        end={endContents}
        className="toolbar-style"
      />
      {props.callHistory?.calls.map((call, index) => (
        <div key={index}>
          <CallHistoryItemComponent
            callHistoryItem={call}
            onCall={props.onCall}
          />
        </div>
      ))}
    </div>
  );
}

export default CallHistoryComponent;
