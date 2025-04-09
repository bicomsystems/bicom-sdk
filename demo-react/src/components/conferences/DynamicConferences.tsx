import { Button } from "primereact/button";
import { Divider } from "primereact/divider";
import { Conference } from "@bicomsystems/bicom-sdk";
import "./DynamicConferences.css";

interface DynamicConferencesProps {
  conferences: Conference[];
  isStaticConference: (conference: Conference) => boolean;
  onCreateDynamicConferenceClick: () => void;
  onJoinDynamicConferenceClick: (conferenceId: string) => void;
}

function DynamicConferences(props: DynamicConferencesProps) {
  return (
    <div className="dynamic-conferences-container">
      <Button
        label="Create dynamic conference"
        icon="pi pi-plus"
        onClick={props.onCreateDynamicConferenceClick}
      />
      {props.conferences
        .filter((conference) => {
          return !props.isStaticConference(conference);
        })
        .map((conference) => (
          <div>
            <div
              key={conference.number}
              className="dynamic-conference-container"
            >
              <div className="dynamic-conference-info">
                <div>{conference.name}</div>
                <div>{conference.number}</div>
              </div>
              <Button
                icon="pi pi-phone"
                rounded
                text
                aria-label="Call"
                onClick={() =>
                  props.onJoinDynamicConferenceClick(conference.uid)
                }
              />
            </div>
            <Divider />
          </div>
        ))}
    </div>
  );
}

export default DynamicConferences;
