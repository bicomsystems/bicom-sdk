import { ParkedCall } from "@bicomsystems/bicom-sdk";
import ParkedCallComponent from "./ParkedCall";
import "./ParkedCalls.css";

interface ParkedCallsProps {
  parkedCalls: ParkedCall[];
  onTakeCall: (parkedCallSlot: string) => void;
}

function ParkedCalls(props: ParkedCallsProps) {
  return (
    <div className="parked-calls">
      {props.parkedCalls.map((parkedCall) => (
        <div key={parkedCall.uid}>
          <ParkedCallComponent
            parkedCall={parkedCall}
            onTakeCall={props.onTakeCall}
          />
        </div>
      ))}
    </div>
  );
}

export default ParkedCalls;
