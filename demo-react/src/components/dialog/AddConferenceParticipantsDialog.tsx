import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { useState } from "react";
import "./AddConferenceParticipantsDialog.css";

interface AddConferenceParticipantsDialogProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  onCallClick: (participants: string[]) => void;
  additionalAction?: React.ReactNode | undefined;
}

function AddConferenceParticipantsDialog(
  props: AddConferenceParticipantsDialogProps
) {
  const [participants, setParticipants] = useState<string[]>([]);
  const [currentParticipantExtension, setCurrentParticipantExtension] =
    useState("");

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

  const onCallClick = () => {
    props.onCallClick(participants);
    setParticipants([]);
    props.setVisible(false);
    setCurrentParticipantExtension("");
  };

  return (
    <Dialog
      header="Add participants"
      visible={props.visible}
      onHide={() => {
        if (!props.visible) return;
        props.setVisible(false);
        setParticipants([]);
        setCurrentParticipantExtension("");
      }}
    >
      <div className="dialog-content">
        <div className="participants-list">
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
        <div className="dialog-actions">
          <Button label="Call" icon="pi pi-phone" onClick={onCallClick} />
          {props.additionalAction}
        </div>
      </div>
    </Dialog>
  );
}

export default AddConferenceParticipantsDialog;
