import { ConferenceParticipant, MuteAction } from "bicom-sdk";
import { Button } from "primereact/button";
import "./ConferenceParticipants.css";

interface ConferenceParticipantsProps {
  participants: ConferenceParticipant[];
  onParticipantKick: (conferenceId: string, participantId: string) => void;
  onParticipantMute: (
    conferenceId: string,
    participantId: string,
    muteAction: MuteAction
  ) => void;
}

function ConferenceParticipants(props: ConferenceParticipantsProps) {
  return (
    <div className="conference-participants">
      {props.participants.map((participant) => (
        <div key={participant.uid} className="conference-participant">
          <div className="conference-participant-name">{participant.name}</div>
          <Button
            visible={!participant.muted}
            severity="secondary"
            onClick={() =>
              props.onParticipantMute(
                participant.conferenceUid,
                participant.uid,
                MuteAction.MUTE
              )
            }
          >
            Mute
          </Button>
          <Button
            visible={participant.muted}
            severity="secondary"
            onClick={() =>
              props.onParticipantMute(
                participant.conferenceUid,
                participant.uid,
                MuteAction.UNMUTE
              )
            }
          >
            Unmute
          </Button>
          <Button
            severity="danger"
            onClick={() =>
              props.onParticipantKick(
                participant.conferenceUid,
                participant.uid
              )
            }
          >
            Kick
          </Button>
        </div>
      ))}
    </div>
  );
}

export default ConferenceParticipants;
