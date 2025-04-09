import { AdditionalOptions } from "@bicomsystems/bicom-sdk";

interface AdditionalOptionsProps {
  additionalOptions: AdditionalOptions | undefined;
}

function AdditionalOptionsComponent(props: AdditionalOptionsProps) {
  return (
    <div>
      {props.additionalOptions && (
        <div>
          <div>ipv6 : {props.additionalOptions.ipv6}</div>
          <div>enableFailover : {props.additionalOptions.enableFailover}</div>
          <div>disableCallback : {props.additionalOptions.disableCallback}</div>
        </div>
      )}
    </div>
  );
}

export default AdditionalOptionsComponent;
