import { Toolbar } from "primereact/toolbar";
import { Chip } from "primereact/chip";
import "./Header.css";
import { Button } from "primereact/button";

interface HeaderProps {
  sipConnected: Boolean;
  onSettingsIconClick: () => void;
}

function Header(props: HeaderProps) {
  return (
    <Toolbar
      start={<div className="header-title">Bicom SDK</div>}
      end={
        <div className="header-end">
          {props.sipConnected ? (
            <Chip label="SIP connected" icon="pi pi-circle-fill connected" />
          ) : (
            <Chip
              label="SIP not connected"
              icon="pi pi-circle-fill not-connected"
            />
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
