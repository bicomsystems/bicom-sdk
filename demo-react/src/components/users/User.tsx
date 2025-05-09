import { User, UserWithPresence } from "@bicomsystems/bicom-sdk";
import { Ripple } from "primereact/ripple";
import { useState } from "react";
import "./User.css";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import UserAvatar from "./UserAvatar";

interface UserProps {
  userWithPresence: UserWithPresence;
  callMonitorEnabled: boolean;
  downloadAvatar: (avatar: string) => Promise<string>;
  onCallMonitor: (extension: User) => void;
}

function UserComponent(props: UserProps) {
  const [userInfoDialogVisible, setUserInfoDialogVisible] = useState(false);

  return (
    <div
      className="extension-wrapper p-ripple"
      onClick={() => setUserInfoDialogVisible(true)}
    >
      <UserAvatar
        avatar={props.userWithPresence.user.avatar}
        presenceStatusIcon={props.userWithPresence.presence?.statusIcon}
        downloadAvatar={props.downloadAvatar}
        size="large"
        shape="circle"
      />
      <div className="extension-info">
        <div>{props.userWithPresence.user.name}</div>
        <div>{props.userWithPresence.user.extension}</div>
      </div>
      <Ripple />

      <Dialog
        header="Profile info"
        visible={userInfoDialogVisible}
        onHide={() => {
          setUserInfoDialogVisible(false);
        }}
      >
        <div>
          <UserAvatar
            avatar={props.userWithPresence.user.avatar}
            presenceStatusIcon={props.userWithPresence.presence?.statusIcon}
            downloadAvatar={props.downloadAvatar}
            size="large"
            shape="circle"
          />
          <div>
            <h3>User info</h3>
            <div>Name: {props.userWithPresence.user.name}</div>
            <div>Email: {props.userWithPresence.user.email}</div>
            <div>User: {props.userWithPresence.user.extension}</div>
            <div>Dnd: {props.userWithPresence.user.dnd}</div>
            <div>User id: {props.userWithPresence.user.userId}</div>
            <div>Location: {props.userWithPresence.user.location}</div>
            <div>
              Departments:{" "}
              {JSON.stringify(props.userWithPresence.user.departments)}
            </div>
            <div>
              Mobile phones:{" "}
              {JSON.stringify(props.userWithPresence.user.mobilePhones)}
            </div>
            <div>Protocol: {props.userWithPresence.user.protocol}</div>
            <div>Title: {props.userWithPresence.user.title}</div>
            <div>
              Video supported: {props.userWithPresence.user.videoSupported}
            </div>
            <div>
              Voicemail enabled: {props.userWithPresence.user.voicemailEnabled}
            </div>
            <div>Description: {props.userWithPresence.user.description}</div>
            <div>Sms did: {props.userWithPresence.user.smsDid}</div>
            <div>Suspend: {props.userWithPresence.user.suspend}</div>
          </div>
          {props.userWithPresence.presence && (
            <div>
              <h3>Presence info</h3>
              <div>
                Status code: {props.userWithPresence.presence.statusCode}
              </div>
              <div>
                Status message: {props.userWithPresence.presence.statusMessage}
              </div>
              <div>
                Status icon: {props.userWithPresence.presence.statusIcon}
              </div>
              <div>
                Online status:{" "}
                {JSON.stringify(props.userWithPresence.presence.onlineStatus)}
              </div>
              <div>
                Desktop status:{" "}
                {JSON.stringify(props.userWithPresence.presence.desktopStatus)}
              </div>
              <div>
                Mobile status:{" "}
                {JSON.stringify(props.userWithPresence.presence.mobileStatus)}
              </div>
              <div>
                Web status:{" "}
                {JSON.stringify(props.userWithPresence.presence.webStatus)}
              </div>
            </div>
          )}
          {props.callMonitorEnabled && (
            <Button
              label="Call monitor"
              onClick={() => {
                props.onCallMonitor(props.userWithPresence.user);
                setUserInfoDialogVisible(false);
              }}
            />
          )}
        </div>
      </Dialog>
    </div>
  );
}

export default UserComponent;
