import { MobilePhone } from "@bicomsystems/bicom-sdk";
import "./MobilePhones.css";
import { Divider } from "primereact/divider";
import MobilePhoneComponent from "./MobilePhone";
import { Button } from "primereact/button";
import { useState } from "react";
import SetPhoneNumberDialog from "../dialog/SetPhoneNumberDialog";

interface MobilePhonesProps {
  mobilePhones: MobilePhone[];
  onAddPhoneNumber: (mobilePhone: MobilePhone) => void;
  onDeletePhoneNumber: (mobilePhone: MobilePhone) => void;
  onUpdatePhoneNumber: (mobilePhone: MobilePhone, position: number) => void;
}

function MobilePhones(props: MobilePhonesProps) {
  const [selectedMobilePhone, setSelectedMobilePhone] = useState<
    MobilePhone | undefined
  >(undefined);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [selectedMobilePhonePosition, setSelectedMobilePhonePosition] =
    useState<number | undefined>(undefined);

  const onEditClicked = (mobilePhone: MobilePhone, position: number) => {
    setSelectedMobilePhone(mobilePhone);
    setSelectedMobilePhonePosition(position);
    setDialogVisible(true);
  };

  const onDeleteClicked = (mobilePhone: MobilePhone) => {
    props.onDeletePhoneNumber(mobilePhone);
  };

  const onSaveNumber = (mobilePhone: MobilePhone) => {
    if (selectedMobilePhone) {
      props.onUpdatePhoneNumber(mobilePhone, selectedMobilePhonePosition!);
    } else {
      props.onAddPhoneNumber(mobilePhone);
    }
    setSelectedMobilePhonePosition(undefined);
    setSelectedMobilePhone(undefined);
  };

  const onAddPhoneNumber = () => {
    setSelectedMobilePhone(undefined);
    setDialogVisible(true);
  };

  return (
    <div className="mobile-phones">
      <SetPhoneNumberDialog
        visible={dialogVisible}
        setVisible={setDialogVisible}
        mobilePhone={selectedMobilePhone}
        onSavePhoneNumberClick={onSaveNumber}
      />
      <div className="add-phone-number-wrapper">
        <Button
          className="add-phone-number-button"
          label="Add new phone number"
          icon="pi pi-plus"
          onClick={onAddPhoneNumber}
        />
      </div>
      <Divider />
      {props.mobilePhones.map((mobilePhone, index) => (
        <div key={index}>
          <MobilePhoneComponent
            mobilePhone={mobilePhone}
            onEditClicked={() => {
              onEditClicked(mobilePhone, index);
            }}
            onDeleteClicked={onDeleteClicked}
          />
          <Divider />
        </div>
      ))}
    </div>
  );
}

export default MobilePhones;
