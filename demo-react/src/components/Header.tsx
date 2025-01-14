import { Toolbar } from 'primereact/toolbar';
import { Chip } from 'primereact/chip';
import './Header.css';

interface HeaderProps {
  sipConnected: Boolean;
}

function Header(props: HeaderProps) {
  return (
    <Toolbar
      start={<div className="header-title">Bicom SDK</div>}
      end={
        props.sipConnected ? (
          <Chip label="SIP connected" icon="pi pi-circle-fill connected" />
        ) : (
          <Chip label="SIP not connected" icon="pi pi-circle-fill not-connected" />
        )
      }
    />
  );
}

export default Header;
