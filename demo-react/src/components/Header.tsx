import { Toolbar } from "primereact/toolbar";
import { Chip } from "primereact/chip";
import "./Header.css";
import { Button } from "primereact/button";
import { Message } from "primereact/message";
import {
  ProfileInfo,
  PwpConnectionState,
  SipConnectionState,
} from "@bicomsystems/bicom-sdk";
import { Dialog } from "primereact/dialog";
import { useState } from "react";

interface HeaderProps {
  sipConnectionState: SipConnectionState;
  pwpConnectionState: PwpConnectionState;
  getProfileInfo: () => ProfileInfo | undefined;
  onSettingsIconClick: () => void;
}

function Header(props: HeaderProps) {
  const [profileInfoDialogVisible, setProfileInfoDialogVisible] =
    useState(false);
  const [profileInfo, setProfileInfo] = useState<ProfileInfo>();

  return (
    <Toolbar
      start={
        <div className="header-start">
          <div className="header-title">Bicom SDK</div>
          {props.pwpConnectionState == PwpConnectionState.CONNECTED && (
            <Button
              icon="pi pi-info-circle"
              rounded
              text
              severity="info"
              aria-label="User"
              onClick={() => {
                const profileInfo = props.getProfileInfo();
                if (profileInfo) {
                  setProfileInfo(profileInfo);
                  setProfileInfoDialogVisible(true);
                }
              }}
            />
          )}
          <Dialog
            header="Profile info"
            visible={profileInfoDialogVisible}
            onHide={() => {
              setProfileInfoDialogVisible(false);
            }}
          >
            <div className="profile-info-container">
              <div>Name: {profileInfo?.name}</div>
              <div>Extension: {profileInfo?.extension}</div>
              <div>Tenant: {profileInfo?.tenantCode}</div>
              <div>Api token: {profileInfo?.apiToken}</div>
              <div>Device uid: {profileInfo?.deviceUid}</div>
            </div>
          </Dialog>
        </div>
      }
      end={
        <div className="header-end">
          {props.pwpConnectionState === PwpConnectionState.CONNECTED && (
            <Chip label="Connected" icon="pi pi-circle-fill connected" />
          )}
          {props.pwpConnectionState === PwpConnectionState.CONNECTING && (
            <Chip label="Connecting" icon="pi pi-circle-fill connecting" />
          )}
          {props.pwpConnectionState === PwpConnectionState.DISCONNECTED && (
            <Chip label="Disconnected" icon="pi pi-circle-fill not-connected" />
          )}
          {props.sipConnectionState === SipConnectionState.DISCONNECTED && (
            <Message severity="warn" text="SIP Disconnected" />
          )}
          {props.sipConnectionState === SipConnectionState.CONNECTING && (
            <Message severity="warn" text="SIP Connecting" />
          )}
          {props.sipConnectionState === SipConnectionState.CONNECTED && (
            <Message severity="success" text="SIP Connected" />
          )}
          <Button
            icon="pi pi-cog"
            rounded
            text
            severity="secondary"
            aria-label="Settings"
            className="settings-button"
            onClick={props.onSettingsIconClick}
          />
        </div>
      }
    />
  );
}

export default Header;
