import { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import "./Dialer.css";
import { Checkbox } from "primereact/checkbox";
import { Dropdown } from "primereact/dropdown";
import { MobilePhone } from "@bicomsystems/bicom-sdk";

interface DialerProps {
  onCall: (number: string, callbackNumber?: string) => void;
  mobilePhones: MobilePhone[];
}

type MobilePhoneDropdown = {
  mobilePhone: MobilePhone;
  label: string;
};

function Dialer(props: DialerProps) {
  const [number, setNumber] = useState("");
  const [useCallback, setUseCallback] = useState(false);

  const [selectedMobilePhone, setSelectedMobilePhone] =
    useState<MobilePhoneDropdown>();
  const [mobilePhones, setMobilePhones] = useState<MobilePhoneDropdown[]>([]);

  const call = () => {
    if (useCallback && selectedMobilePhone) {
      props.onCall(number, selectedMobilePhone.mobilePhone.number);
      return;
    }

    props.onCall(number);
  };

  const onUseCallbackChange = (checked: boolean) => {
    setUseCallback(checked);
  };

  useEffect(() => {
    const mobilePhonesDropdown = props.mobilePhones.map((phone) => {
      return {
        mobilePhone: phone,
        label: phone.number + " " + phone.name,
      };
    });
    setMobilePhones(mobilePhonesDropdown);
  }, [props.mobilePhones]);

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
      <div className="use-callback-wrapper">
        <Checkbox
          inputId="use-callback"
          name="useCallback"
          value="Use callback"
          onChange={(e) => onUseCallbackChange(e.checked!)}
          checked={useCallback}
        />
        <label htmlFor="use-callback" className="ml-2">
          Use callback
        </label>

        {useCallback && (
          <Dropdown
            value={selectedMobilePhone}
            onChange={(e) => setSelectedMobilePhone(e.value)}
            options={mobilePhones}
            optionLabel="label"
            placeholder="Select number"
            className="callback-number-dropdown"
          />
        )}
      </div>
    </div>
  );
}

export default Dialer;
