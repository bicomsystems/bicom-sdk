import { useState } from "react";
import "./AddToCallDialog.css";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";

interface AddToCallProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  onAddToCallClick: (participants: string[], calls: string[]) => void;
}

function AddToCallDialog(props: AddToCallProps) {
  const [participants, setParticipants] = useState<string[]>([]);
  const [currentParticipantExtension, setCurrentParticipantExtension] =
    useState("");
  const [calls, setCalls] = useState<string[]>([]);
  const [currentCall, setCurrentCall] = useState("");

  const addParticipant = () => {
    if (!currentParticipantExtension) {
      return;
    }
    participants.push(currentParticipantExtension);
    setParticipants(participants);
    setCurrentParticipantExtension("");
  };

  const removeParticipant = (index: number) => {
    {
      setParticipants((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const addCall = () => {
    if (!currentCall) {
      return;
    }
    calls.push(currentCall);
    setCalls(calls);
    setCurrentCall("");
  };

  const removeCall = (index: number) => {
    {
      setCalls((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const addToCall = () => {
    props.onAddToCallClick(participants, calls);
    setParticipants([]);
    setCalls([]);
    props.setVisible(false);
    setCurrentParticipantExtension("");
    setCurrentCall("");
  };

  return (
    <Dialog
      header="Add to call"
      visible={props.visible}
      onHide={() => {
        if (!props.visible) return;
        props.setVisible(false);
        setParticipants([]);
        setCalls([]);
        setCurrentParticipantExtension("");
        setCurrentCall("");
      }}
    >
      <div className="dialog-content">
        <div className="participants-with-calls-container">
          <div className="participants-list">
            <div>Participants</div>
            {participants.map((participant, index) => (
              <div className="p-inputgroup flex-1" key={index}>
                <InputText value={participant} disabled={true} />
                <Button
                  icon="pi pi-minus"
                  className="p-button-danger"
                  onClick={() => {
                    removeParticipant(index);
                  }}
                />
              </div>
            ))}
            <div className="p-inputgroup flex-1">
              <InputText
                placeholder="Extension"
                keyfilter="int"
                value={currentParticipantExtension}
                onChange={(e) => setCurrentParticipantExtension(e.target.value)}
              />
              <Button
                icon="pi pi-plus"
                className="p-button"
                onClick={addParticipant}
              />
            </div>
          </div>
          <div className="calls-list">
            <div>Calls</div>
            {calls.map((call, index) => (
              <div className="p-inputgroup flex-1" key={index}>
                <InputText value={call} disabled={true} />
                <Button
                  icon="pi pi-minus"
                  className="p-button-danger"
                  onClick={() => {
                    removeCall(index);
                  }}
                />
              </div>
            ))}
            <div className="p-inputgroup flex-1">
              <InputText
                placeholder="Call number"
                keyfilter="int"
                value={currentCall}
                onChange={(e) => setCurrentCall(e.target.value)}
              />
              <Button
                icon="pi pi-plus"
                className="p-button"
                onClick={addCall}
              />
            </div>
          </div>
        </div>
        <Button label="Add" icon="pi pi-plus" onClick={addToCall} />
      </div>
    </Dialog>
  );
}

export default AddToCallDialog;
