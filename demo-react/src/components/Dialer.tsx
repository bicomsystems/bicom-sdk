import { useState } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import "./Dialer.css";

interface DialerProps {
  onCall: (number: string) => void;
}

function Dialer(props: DialerProps) {
  const [number, setNumber] = useState("");

  const call = () => {
    props.onCall(number);
  };

  return (
    <div className="dialer-content-wrapper">
      <InputText
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        type="text"
        placeholder="Number to dial"
      />
      <Button
        disabled={!number.length}
        label="Call"
        icon="pi pi-phone"
        onClick={call}
      />
    </div>
  );
}

export default Dialer;
