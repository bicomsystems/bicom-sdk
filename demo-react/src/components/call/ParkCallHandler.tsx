import { Button } from "primereact/button";
import { useEffect, useState } from "react";
import "./ParkCallHandler.css";
import { ParkingLot } from "../../../../sdk/src/types";
import { Dropdown } from "primereact/dropdown";

interface ParkCallHandlerProps {
  parkCall(slot?: string): void;
  parkingLots: ParkingLot[];
}

type ParkedCallDropdown = {
  extension: string;
  label: string;
};

function ParkCallHandler(props: ParkCallHandlerProps) {
  const [selectedParkedCall, setSelectedParkedCall] = useState<ParkingLot>();
  const [parkedCalls, setParkedCalls] = useState<ParkedCallDropdown[]>();

  const parkCall = () => {
    props.parkCall(selectedParkedCall?.ext);
  };

  useEffect(() => {
    const parkedCallsDropdown = props.parkingLots.map((parkedCall) => {
      return {
        extension: parkedCall.ext,
        label: parkedCall.ext + " " + parkedCall.name,
      };
    });
    setParkedCalls(parkedCallsDropdown);
  }, [props.parkingLots]);

  return (
    <div className="park-call-content-wrapper">
      <Dropdown
        value={selectedParkedCall}
        onChange={(e) => setSelectedParkedCall(e.value)}
        options={parkedCalls}
        optionLabel="label"
        placeholder="Select parked call"
        className="callback-number-dropdown"
      />
      <Button label="Park call" onClick={parkCall} />
    </div>
  );
}

export default ParkCallHandler;
