import { Divider } from "primereact/divider";
import ConnectionManager from "./ConnectionManager";
import "./SidebarContent.css";
import { InputSwitch } from "primereact/inputswitch";
import { RadioButton } from "primereact/radiobutton";
import { BlockCallerId } from "@bicomsystems/bicom-sdk";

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
  isBlockCallerEnabledInEnhancedServices: boolean;
  blockCallerId: BlockCallerId;
  setBlockCallerId: (blockCallerId: BlockCallerId) => void;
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
            <Divider />
            <div className="flex flex-wrap gap-3">
              <div>Block caller id </div>
              <div className="flex align-items-center">
                <RadioButton
                  inputId="block-caller-id-off"
                  name="off"
                  value="Off"
                  disabled={!props.isBlockCallerEnabledInEnhancedServices}
                  onChange={() => props.setBlockCallerId(BlockCallerId.DISABLE)}
                  checked={props.blockCallerId === BlockCallerId.DISABLE}
                />
                <label htmlFor="block-caller-id-off" className="ml-2">
                  Off
                </label>
              </div>
              <div className="flex align-items-center">
                <RadioButton
                  inputId="block-caller-id-on"
                  name="on"
                  value="On"
                  disabled={!props.isBlockCallerEnabledInEnhancedServices}
                  onChange={() => props.setBlockCallerId(BlockCallerId.ENABLE)}
                  checked={props.blockCallerId === BlockCallerId.ENABLE}
                />
                <label htmlFor="block-caller-id-on" className="ml-2">
                  On
                </label>
              </div>
              <div className="flex align-items-center">
                <RadioButton
                  inputId="block-caller-id-next-call"
                  name="next-call"
                  value="Next call"
                  disabled={!props.isBlockCallerEnabledInEnhancedServices}
                  onChange={() =>
                    props.setBlockCallerId(BlockCallerId.ENABLE_NEXT_CALL_ONLY)
                  }
                  checked={
                    props.blockCallerId === BlockCallerId.ENABLE_NEXT_CALL_ONLY
                  }
                />
                <label htmlFor="block-caller-id-next-call" className="ml-2">
                  Next call
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
      <Divider />
    </div>
  );
}

export default SidebarContent;
