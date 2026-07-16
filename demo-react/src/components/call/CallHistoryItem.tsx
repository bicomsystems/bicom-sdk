import { Divider } from "primereact/divider";
import { Button } from "primereact/button";
import { Direction } from "@bicomsystems/bicom-sdk";
import { CallHistoryItem } from "@bicomsystems/bicom-sdk";

interface CallHistoryItemProps {
  callHistoryItem: CallHistoryItem;
  onCall: (number: string, callbackNumber?: string) => void;
}

function CallHistoryItemComponent(props: CallHistoryItemProps) {
  let directionIcon = "";
  let color = "";
  if (props.callHistoryItem.direction === Direction.INCOMING) {
    directionIcon = "pi pi-arrow-down-left";
    color = "green";
  } else if (props.callHistoryItem.direction === Direction.MISSED) {
    directionIcon = "pi pi-times";
    color = "red";
  } else if (props.callHistoryItem.direction === Direction.OUTGOING) {
    directionIcon = "pi pi-arrow-up-right";
    color = "orange";
  }

  const formattedTimestamp = new Date(
    props.callHistoryItem?.timestamp * 1000
  ).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <div>
      <div
        className="call_history_item"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ padding: "10px", borderRadius: "5px" }}>
          <div>
            {props.callHistoryItem?.remoteName} (
            {props.callHistoryItem?.remoteNumber})
          </div>
          <div>
            <i
              className={directionIcon}
              style={{ color: color, marginRight: "8px" }}
            />
            {formattedTimestamp}
          </div>
        </div>
        <Button
          icon="pi pi-phone"
          rounded
          text
          aria-label="Filter"
          onClick={() => {
            props.onCall(props.callHistoryItem?.remoteNumber);
          }}
        />
      </div>
      <Divider />
    </div>
  );
}

export default CallHistoryItemComponent;
