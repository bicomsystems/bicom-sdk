import { ParkedCall } from "@bicomsystems/bicom-sdk";
import { Button } from "primereact/button";
import "./ParkedCall.css";

interface ParkedCallProp {
  parkedCall: ParkedCall;
  onTakeCall: (parkedCallSlot: string) => void;
}

function ParkedCallComponent(props: ParkedCallProp) {
  return (
    <div className="parked-call-component">
      <div>{props.parkedCall.parkeeName}</div>
      <div>{props.parkedCall.parkeeNumber}</div>
      <Button
        label="Take call"
        onClick={() => {
          props.onTakeCall(props.parkedCall.slot);
        }}
      ></Button>
    </div>
  );
}

export default ParkedCallComponent;
