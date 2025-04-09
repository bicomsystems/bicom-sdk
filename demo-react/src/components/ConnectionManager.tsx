import { useState, useEffect } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import "./ConnectionManager.css";
import { LocalStorageKeys } from "../helpers/LocalStorageKeys";
import { v4 as uuidv4 } from "uuid";

interface ConnectionManagerProps {
  onConnect: (
    host: string,
    email: string,
    password: string,
    deviceUid: string
  ) => void;
  onConnectSkipSIP: (
    host: string,
    email: string,
    password: string,
    deviceUid: string
  ) => void;
  onDisconnect: () => void;
  allowDisconnect: boolean;
}

interface AuthData {
  host: string;
  email: string;
  password: string;
  deviceUid: string;
}

function ConnectionManager(props: ConnectionManagerProps) {
  const [host, setHost] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);

  const connect = () => {
    const authData: AuthData = {
      host: host,
      email: email,
      password: password,
      deviceUid: uuidv4(),
    };
    localStorage.setItem(LocalStorageKeys.AUTH, JSON.stringify(authData));
    props.onConnect(host, email, password, authData.deviceUid);
  };

  const connectSkipSIP = () => {
    const authData: AuthData = {
      host: host,
      email: email,
      password: password,
      deviceUid: uuidv4(),
    };
    localStorage.setItem(LocalStorageKeys.AUTH, JSON.stringify(authData));
    props.onConnectSkipSIP(host, email, password, authData.deviceUid);
  };

  const disconnect = () => {
    props.onDisconnect();
  };

  useEffect(() => {
    const storedAuthData = localStorage.getItem(LocalStorageKeys.AUTH);
    if (storedAuthData) {
      const authData: AuthData = JSON.parse(storedAuthData);
      setHost(authData.host);
      setEmail(authData.email);
      setPassword(authData.password);
    }
  }, []);

  return (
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
        <div className="actions-default">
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
        <Button
          disabled={props.allowDisconnect}
          label="Connect without SIP"
          icon="pi pi-link"
          severity="warning"
          onClick={connectSkipSIP}
        ></Button>
      </div>
    </div>
  );
}

export default ConnectionManager;
