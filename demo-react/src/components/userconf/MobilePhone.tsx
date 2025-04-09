import { MobilePhone } from "@bicomsystems/bicom-sdk";
import { Button } from "primereact/button";
import "./MobilePhone.css";

interface MobilePhoneProps {
  mobilePhone: MobilePhone;
  onEditClicked: (mobilePhone: MobilePhone) => void;
  onDeleteClicked: (mobilePhone: MobilePhone) => void;
}

function MobilePhoneComponent(props: MobilePhoneProps) {
  return (
    <div className="mobile-phone">
      <div className="mobile-phone-details">
        <div>{props.mobilePhone.name}</div>
        <div>{props.mobilePhone.number}</div>
      </div>
      <div className="mobile-phone-buttons">
        <Button
          className="mobile-phone-button"
          icon="pi pi-pencil"
          severity="secondary"
          aria-label="Edit"
          onClick={() => {
            props.onEditClicked(props.mobilePhone);
          }}
        />
        <Button
          className="mobile-phone-button"
          icon="pi pi-trash"
          severity="danger"
          aria-label="Delete"
          onClick={() => {
            props.onDeleteClicked(props.mobilePhone);
          }}
        />
      </div>
    </div>
  );
}

export default MobilePhoneComponent;
