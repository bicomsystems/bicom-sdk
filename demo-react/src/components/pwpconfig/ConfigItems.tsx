import { PwpConfigItem } from "@bicomsystems/bicom-sdk";
import { Divider } from "primereact/divider";

interface ConfigItemsProps {
  configItems: PwpConfigItem[];
}

function ConfigItems(props: ConfigItemsProps) {
  return (
    <div>
      {props.configItems.map((item) => (
        <div key={item.name}>
          <div>
            {item.name} : {item.value}
          </div>
          <Divider></Divider>
        </div>
      ))}
    </div>
  );
}

export default ConfigItems;
