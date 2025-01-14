import React, { useState, useEffect } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import "./ConnectionManager.css";
import { LocalStorageKeys } from "../helpers/LocalStorageKeys";

interface ConnectionManagerProps {
  onConnect: (
    host: string,
    extension: string,
    secret: string,
    displayName: string,
    appName: string
  ) => void;
  onDisconnect: () => void;
  sipConnected: boolean;
}

interface AuthData {
  host: string;
  extensionNumber: string;
  displayName: string;
  appName: string;
  secret: string;
}

function ConnectionManager(props: ConnectionManagerProps) {
  const [host, setHost] = useState("");
  const [extensionNumber, setExtensionNumber] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [appName, setAppName] = useState("");
  const [secret, setSecret] = useState("");
  const [secretVisible, setSecretVisible] = useState(false);

  const connect = () => {
    const authData: AuthData = {
      host: host,
      extensionNumber: extensionNumber,
      displayName: displayName,
      appName: appName,
      secret: secret,
    };
    localStorage.setItem(LocalStorageKeys.AUTH, JSON.stringify(authData));
    props.onConnect(host, extensionNumber, secret, displayName, appName);
  };

  const disconnect = () => {
    props.onDisconnect();
  };

  useEffect(() => {
    const storedAuthData = localStorage.getItem(LocalStorageKeys.AUTH);
    if (storedAuthData) {
      const authData: AuthData = JSON.parse(storedAuthData);
      setHost(authData.host);
      setExtensionNumber(authData.extensionNumber);
      setDisplayName(authData.displayName);
      setAppName(authData.appName);
      setSecret(authData.secret);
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
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          type="text"
          placeholder="Display Name"
        />
        <IconField iconPosition="left">
          <InputIcon
            className={`pi ${
              secretVisible ? "pi-eye" : "pi-eye-slash"
            } hide-input-icon`}
            onClick={() => setSecretVisible(!secretVisible)}
          />
          <InputText
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            type={secretVisible ? "text" : "password"}
            placeholder="Secret"
          />
        </IconField>
      </div>
      <div className="input-wrapper-column">
        <InputText
          value={extensionNumber}
          onChange={(e) => setExtensionNumber(e.target.value)}
          keyfilter="int"
          type="text"
          placeholder="Extension Number"
        />

        <InputText
          value={appName}
          onChange={(e) => setAppName(e.target.value)}
          type="text"
          placeholder="App Name"
        />

        <div className="actions-wrapper">
          <Button
            disabled={!props.sipConnected}
            label="Disconnect"
            icon="pi pi-times"
            severity="danger"
            className="manager-button"
            onClick={disconnect}
          />
          <Button
            disabled={props.sipConnected}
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
