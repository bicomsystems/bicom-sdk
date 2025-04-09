import { Divider } from "primereact/divider";
import ConnectionManager from "./ConnectionManager";
import "./SidebarContent.css";
import { InputSwitch } from "primereact/inputswitch";
import { useState } from "react";

interface SidebarContentProps {
  connect: (
    host: string,
    email: string,
    password: string,
    deviceUid: string
  ) => void;
  connectSkipSIP: (
    host: string,
    email: string,
    password: string,
    deviceUid: string
  ) => void;
  disconnect: () => void;
  allowDisconnect: boolean;
  togglePhoneDnd: (dndStatus: boolean) => void;
  isDndEnabledInEnhancedServices: boolean;
  phoneDndChecked: boolean;
}

function SidebarContent(props: SidebarContentProps) {
  return (
    <div className="sidebar-content">
      <div className="sidebar-content-connection">
        <div className="sidebar-content-connection-title">
          Connection manager
        </div>
        <ConnectionManager
          onConnect={props.connect}
          onConnectSkipSIP={props.connectSkipSIP}
          onDisconnect={props.disconnect}
          allowDisconnect={props.allowDisconnect}
        ></ConnectionManager>
        {props.allowDisconnect && (
          <div>
            <Divider />
            <div className="sidebar-phone-dnd">
              <label htmlFor="phoneDndSwitch">Phone DND</label>

              <InputSwitch
                checked={props.phoneDndChecked}
                onChange={(e) => {
                  props.togglePhoneDnd(e.value);
                }}
                inputId="phoneDndSwitch"
                disabled={!props.isDndEnabledInEnhancedServices}
              />
            </div>
          </div>
        )}
      </div>
      <Divider />
    </div>
  );
}

export default SidebarContent;
