import { Divider } from "primereact/divider";
import ConnectionManager from "./ConnectionManager";
import "./SidebarContent.css";

interface SidebarContentProps {
  connect: (host: string, email: string, password: string) => void;
  disconnect: () => void;
  allowDisconnect: boolean;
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
          onDisconnect={props.disconnect}
          allowDisconnect={props.allowDisconnect}
        ></ConnectionManager>
      </div>
      <Divider />
    </div>
  );
}

export default SidebarContent;
