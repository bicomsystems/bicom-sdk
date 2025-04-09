import { TabPanel, TabView } from "primereact/tabview";
import {
  AdditionalOptions,
  PwpConfigItem,
  SipConfig,
} from "@bicomsystems/bicom-sdk";
import ConfigItems from "./ConfigItems";
import SipConfigComponent from "./SipConfig";
import AdditionalOptionsComponent from "./AdditionalOptions";

interface PwpConfigProps {
  configItems: PwpConfigItem[];
  sipConfig: SipConfig | undefined;
  additionalOptions: AdditionalOptions | undefined;
  glocomSipProxy: string;
}

function PwpConfig(props: PwpConfigProps) {
  return (
    <div>
      <TabView>
        <TabPanel header="Config items">
          <ConfigItems configItems={props.configItems}></ConfigItems>
        </TabPanel>
        <TabPanel header="Sip config">
          <SipConfigComponent sipConfig={props.sipConfig}></SipConfigComponent>
        </TabPanel>
        <TabPanel header="Additional options">
          <AdditionalOptionsComponent
            additionalOptions={props.additionalOptions}
          ></AdditionalOptionsComponent>
        </TabPanel>
        <TabPanel header="Sip proxy">
          <div>glocomSipProxy: {props.glocomSipProxy}</div>
        </TabPanel>
      </TabView>
    </div>
  );
}

export default PwpConfig;
