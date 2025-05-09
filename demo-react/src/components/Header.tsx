import { Toolbar } from "primereact/toolbar";
import { Chip } from "primereact/chip";
import "./Header.css";
import { Button } from "primereact/button";
import { Message } from "primereact/message";
import {
  AvailablePresenceStatus,
  ProfileInfo,
  PwpConnectionState,
  SipConnectionState,
} from "@bicomsystems/bicom-sdk";
import { Dialog } from "primereact/dialog";
import { useState } from "react";
import UserAvatar from "./users/UserAvatar";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { Checkbox } from "primereact/checkbox";

interface HeaderProps {
  sipConnectionState: SipConnectionState;
  pwpConnectionState: PwpConnectionState;
  availablePresenceStatuses: AvailablePresenceStatus[];
  profileInfo?: ProfileInfo;
  onSettingsIconClick: () => void;
  downloadAvatar: (avatar: string) => Promise<string>;
  setPresence: (
    availablePresenceStatus: AvailablePresenceStatus,
    displayStatusExpiry: number
  ) => void;
}

function Header(props: HeaderProps) {
  const [profileInfoDialogVisible, setProfileInfoDialogVisible] =
    useState(false);
  const [presenceInfoDialogVisible, setPresenceInfoDialogVisible] =
    useState(false);
  const [selectedPresenceStatus, setSelectedPresenceStatus] = useState<
    AvailablePresenceStatus | undefined
  >(undefined);
  const [displayStatusExpiry, setDisplayStatusExpiry] = useState<
    number | undefined
  >(0);
  const [displayStatusAlwaysCheckbox, setDisplayStatusAlwaysCheckbox] =
    useState(false);

  const onShowPresenceDialogClick = () => {
    setSelectedPresenceStatus(undefined);
    setDisplayStatusExpiry(60);
    setDisplayStatusAlwaysCheckbox(false);
    setPresenceInfoDialogVisible(true);
  };

  const onSetPresenceClick = () => {
    if (selectedPresenceStatus) {
      let statusExpiry = 0;
      if (!displayStatusAlwaysCheckbox) {
        statusExpiry = displayStatusExpiry ? displayStatusExpiry : 0;
      }
      props.setPresence(selectedPresenceStatus, statusExpiry);
    }
    setPresenceInfoDialogVisible(false);
  };

  const getPresenceExpiryDate = (expiryTimestamp: number) => {
    if (expiryTimestamp === 0) {
      return "Never";
    }
    const date = new Date(expiryTimestamp * 1000);
    return date.toISOString();
  };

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
                if (props.profileInfo) {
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
              <UserAvatar
                avatar={props.profileInfo?.avatar}
                presenceStatusIcon={props.profileInfo?.presence?.statusIcon}
                downloadAvatar={props.downloadAvatar}
                size="xlarge"
                shape="circle"
              />
              <div>Name: {props.profileInfo?.name}</div>
              <div>User: {props.profileInfo?.extension}</div>
              <div>Tenant: {props.profileInfo?.tenantCode}</div>
              <div>Api token: {props.profileInfo?.apiToken}</div>
              <div>Device uid: {props.profileInfo?.deviceUid}</div>
              <div>
                Presence expires at:{" "}
                {getPresenceExpiryDate(
                  props.profileInfo
                    ? props.profileInfo.presenceExpiryTimestamp
                    : 0
                )}
              </div>
              <Button
                label="Presence"
                onClick={onShowPresenceDialogClick}
              ></Button>
            </div>
          </Dialog>

          <Dialog
            header="Personal presence status"
            visible={presenceInfoDialogVisible}
            onHide={() => {
              setPresenceInfoDialogVisible(false);
            }}
          >
            <div className="presence-dialog-container">
              <div>
                <div>Status</div>
                <Dropdown
                  value={selectedPresenceStatus}
                  onChange={(e) => setSelectedPresenceStatus(e.value)}
                  options={props.availablePresenceStatuses}
                  placeholder="Select status"
                  optionLabel="statusMessage"
                />
              </div>
              <div>
                <div>Display status for</div>
                <div className="display-status-container">
                  <InputNumber
                    value={displayStatusExpiry}
                    onValueChange={(e) =>
                      setDisplayStatusExpiry(e.value ? e.value : 0)
                    }
                    suffix=" minutes"
                    disabled={displayStatusAlwaysCheckbox}
                    min={1}
                  />
                  <div className="display-always">
                    <Checkbox
                      inputId="check-display-status"
                      onChange={(e) =>
                        setDisplayStatusAlwaysCheckbox(
                          e.checked ? e.checked : false
                        )
                      }
                      checked={displayStatusAlwaysCheckbox}
                    ></Checkbox>
                    <label htmlFor="check-display-status" className="ml-2">
                      Always
                    </label>
                  </div>
                </div>
              </div>
              <Button label="Set presence" onClick={onSetPresenceClick} />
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
