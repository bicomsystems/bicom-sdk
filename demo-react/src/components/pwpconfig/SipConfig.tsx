import { SipConfig } from "@bicomsystems/bicom-sdk";

interface SipConfigProps {
  sipConfig: SipConfig | undefined;
}

function SipConfigComponent(props: SipConfigProps) {
  return (
    <div>
      {props.sipConfig && (
        <div>
          <div>external : {props.sipConfig.external}</div>
          <div>server : {props.sipConfig.server}</div>
          <div>tcpPort : {props.sipConfig.tcpPort}</div>
          <div>tlsPort : {props.sipConfig.tlsPort}</div>
          <div>udpPort : {props.sipConfig.udpPort}</div>
          <div>srvDomain : {props.sipConfig.srvDomain}</div>
        </div>
      )}
    </div>
  );
}

export default SipConfigComponent;
