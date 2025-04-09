import { Voicemail } from "@bicomsystems/bicom-sdk";
import { TabPanel, TabView } from "primereact/tabview";
import VoicemailItem from "./VoicemailItem";
import "./Voicemails.css";
import { Divider } from "primereact/divider";

interface VoicemailsProps {
  newVoicemail: Voicemail[];
  oldVoicemail: Voicemail[];
  onMoveClick: (voicemail: Voicemail) => void;
  onDeleteClick: (voicemail: Voicemail) => void;
  onDownloadClick: (voicemail: Voicemail) => void;
}

function Voicemails(props: VoicemailsProps) {
  return (
    <div>
      <TabView>
        <TabPanel header="New">
          <div className="voicemail-list">
            {props.newVoicemail
              .sort((v1, v2) => v2.timestamp - v1.timestamp)
              .map((voicemail) => (
                <div key={voicemail.fileName}>
                  <VoicemailItem
                    voicemail={voicemail}
                    onMoveClick={props.onMoveClick}
                    onDeleteClick={props.onDeleteClick}
                    onDownloadClick={props.onDownloadClick}
                  ></VoicemailItem>
                  <Divider />
                </div>
              ))}
          </div>
        </TabPanel>
        <TabPanel header="Archive">
          <div className="voicemail-list">
            {props.oldVoicemail
              .sort((v1, v2) => v2.timestamp - v1.timestamp)
              .map((voicemail) => (
                <div key={voicemail.fileName}>
                  <VoicemailItem
                    voicemail={voicemail}
                    onMoveClick={props.onMoveClick}
                    onDeleteClick={props.onDeleteClick}
                    onDownloadClick={props.onDownloadClick}
                  ></VoicemailItem>
                  <Divider />
                </div>
              ))}
          </div>
        </TabPanel>
      </TabView>
    </div>
  );
}

export default Voicemails;
