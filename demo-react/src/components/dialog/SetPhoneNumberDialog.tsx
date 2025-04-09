import { MobilePhone } from "@bicomsystems/bicom-sdk";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { useEffect, useState } from "react";
import "./SetPhoneNumberDialog.css";

interface SetPhoneNumberProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  onSavePhoneNumberClick: (mobilePhone: MobilePhone) => void;
  mobilePhone?: MobilePhone;
}

function SetPhoneNumberDialog(props: SetPhoneNumberProps) {
  const [phoneName, setPhoneName] = useState<string>(
    props.mobilePhone ? props.mobilePhone.name : ""
  );
  const [phoneNumber, setPhoneNumber] = useState<string>(
    props.mobilePhone ? props.mobilePhone.number : ""
  );

  const onSaveClick = () => {
    const mobilePhone: MobilePhone = {
      name: phoneName,
      number: phoneNumber,
    };
    setPhoneName("");
    setPhoneNumber("");
    props.onSavePhoneNumberClick(mobilePhone);
    props.setVisible(false);
  };

  useEffect(() => {
    setPhoneName(props.mobilePhone ? props.mobilePhone.name : "");
    setPhoneNumber(props.mobilePhone ? props.mobilePhone.number : "");
  }, [props.mobilePhone]);

  return (
    <Dialog
      header={props.mobilePhone ? "Edit phone number" : "Add phone number"}
      visible={props.visible}
      onHide={() => {
        if (!props.visible) return;
        props.setVisible(false);
      }}
      className="dialog"
    >
      <div className="dialog-root">
        <InputText
          placeholder="Enter name"
          value={phoneName}
          onChange={(eventName) => setPhoneName(eventName.target.value)}
        />
        <InputText
          placeholder="Enter phone number"
          value={phoneNumber}
          onChange={(eventNumber) => setPhoneNumber(eventNumber.target.value)}
        />
        <Button label="Save" severity="success" onClick={onSaveClick} />
      </div>
    </Dialog>
  );
}

export default SetPhoneNumberDialog;
