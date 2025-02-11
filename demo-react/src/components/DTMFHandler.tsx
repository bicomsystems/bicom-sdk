import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { useState } from "react";
import "./DTMFHandler.css";

interface DTMFHandlerProps {
  callId: string;
  sendDTMF(callId: string, number: string): void;
}

function DTMFHandler(props: DTMFHandlerProps) {
  const [number, setNumber] = useState("");

  const sendDTMF = () => {
    props.sendDTMF(props.callId, number);
  };

  return (
    <div className="dtmf-content-wrapper">
      <InputText
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        type="text"
        placeholder="Enter DTMF"
      />
      <Button
        disabled={!number.length}
        label="Send"
        icon="pi pi-phone"
        onClick={sendDTMF}
      />
    </div>
  );
}

export default DTMFHandler;
