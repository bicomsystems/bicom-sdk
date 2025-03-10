import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { useState } from "react";
import "./TransferCallHandler.css";
import { Checkbox } from "primereact/checkbox";

interface TransferCallHandlerProps {
  callId: string;
  transferCall(callId: string, number: string, supervised: boolean): void;
}

function TransferCallHandler(props: TransferCallHandlerProps) {
  const [number, setNumber] = useState("");
  const [supervised, setSupervised] = useState(false);

  const transferCall = () => {
    props.transferCall(props.callId, number, supervised);
  };

  return (
    <div className="transfer-content-wrapper">
      <InputText
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        type="text"
        placeholder="Enter Number"
      />
      <Button
        disabled={!number.length}
        label="Transfer"
        icon="pi pi-phone"
        onClick={transferCall}
      />
      <div className="flex align-items-center">
        <Checkbox
          inputId="supervised-checkbox"
          onChange={(e) => setSupervised(e.checked ? e.checked : false)}
          checked={supervised}
        ></Checkbox>
        <label htmlFor="supervised" className="ml-2 supervised-checkbox-label">
          Supervised
        </label>
      </div>
    </div>
  );
}

export default TransferCallHandler;
