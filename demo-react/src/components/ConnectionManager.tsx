import React, { useState, useEffect } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import "./ConnectionManager.css";
import { LocalStorageKeys } from "../helpers/LocalStorageKeys";

interface ConnectionManagerProps {
  onConnect: (host: string, email: string, password: string) => void;
  onDisconnect: () => void;
  allowDisconnect: boolean;
}

interface SipAuthData {
  host: string;
  email: string;
  password: string;
}

function ConnectionManager(props: ConnectionManagerProps) {
  const [host, setHost] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);

  const connect = () => {
    const sipAuthData: SipAuthData = {
      host: host,
      email: email,
      password: password,
    };
    localStorage.setItem(LocalStorageKeys.AUTH, JSON.stringify(sipAuthData));
    props.onConnect(host, email, password);
  };

  const disconnect = () => {
    props.onDisconnect();
  };

  useEffect(() => {
    const storedAuthData = localStorage.getItem(LocalStorageKeys.AUTH);
    if (storedAuthData) {
      const sipAuthData: SipAuthData = JSON.parse(storedAuthData);
      setHost(sipAuthData.host);
      setEmail(sipAuthData.email);
      setPassword(sipAuthData.password);
    }
  }, []);

  return (
    <div className="input-wrapper">
      <div className="input-wrapper-column">
        <InputText
          value={host}
          onChange={(e) => setHost(e.target.value)}
          type="text"
          placeholder="Host"
        />
        <InputText
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="text"
          placeholder="Email"
        />
        <IconField iconPosition="left">
          <InputIcon
            className={`pi ${
              passwordVisible ? "pi-eye" : "pi-eye-slash"
            } hide-input-icon`}
            onClick={() => setPasswordVisible(!passwordVisible)}
          />
          <InputText
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type={passwordVisible ? "text" : "password"}
            placeholder="Password"
          />
        </IconField>
        <div className="actions-wrapper">
          <Button
            disabled={!props.allowDisconnect}
            label="Disconnect"
            icon="pi pi-times"
            severity="danger"
            className="manager-button"
            onClick={disconnect}
          />
          <Button
            disabled={props.allowDisconnect}
            label="Connect"
            icon="pi pi-link"
            onClick={connect}
          />
        </div>
      </div>
    </div>
  );
}

export default ConnectionManager;
