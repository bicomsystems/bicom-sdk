import { Button } from "primereact/button";
import { StaticConferenceInfo } from "@bicomsystems/bicom-sdk";
import "./StaticConferences.css";
import { Divider } from "primereact/divider";

interface StaticConferencesProps {
  conferences: StaticConferenceInfo[];
  onCallConferenceClick: (number: string) => void;
}

function StaticConferences(props: StaticConferencesProps) {
  return (
    <div className="static-conferences-container">
      {props.conferences.map((conference) => (
        <div>
          <div key={conference.number} className="static-conference-container">
            <div className="static-conference-info">
              <div>{conference.name}</div>
              <div>{conference.number}</div>
            </div>
            <Button
              icon="pi pi-phone"
              rounded
              text
              aria-label="Call"
              onClick={() => {
                props.onCallConferenceClick(conference.number);
              }}
            />
          </div>
          <Divider />
        </div>
      ))}
    </div>
  );
}

export default StaticConferences;
