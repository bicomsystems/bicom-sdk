import { Voicemail } from "@bicomsystems/bicom-sdk";
import "./VoicemailItem.css";
import { Button } from "primereact/button";

interface VoicemailItemProps {
  voicemail: Voicemail;
  onMoveClick: (voicemail: Voicemail) => void;
  onDeleteClick: (voicemail: Voicemail) => void;
  onDownloadClick: (voicemail: Voicemail) => void;
}

function VoicemailItem(props: VoicemailItemProps) {
  const voicemailDate = new Date(
    props.voicemail.timestamp * 1000
  ).toLocaleDateString("en-US");
  return (
    <div className="voicemail-item">
      <div className="voicemail-item-header">
        <div>{props.voicemail.callerId}</div>
        <div className="voicemail-item-info">
          <div>{props.voicemail.duration} sec</div>
          <div>{voicemailDate}</div>
        </div>
      </div>
      <div className="voicemail-item-actions">
        <Button
          label="Download"
          onClick={() => {
            props.onDownloadClick(props.voicemail);
          }}
        />
        <Button
          label="Move"
          severity="warning"
          onClick={() => {
            props.onMoveClick(props.voicemail);
          }}
        />
        <Button
          label="Delete"
          severity="danger"
          onClick={() => {
            props.onDeleteClick(props.voicemail);
          }}
        />
      </div>
    </div>
  );
}

export default VoicemailItem;
