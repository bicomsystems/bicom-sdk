import "./ActiveCalls.css";
import {
  Call,
  CallType,
  ParkingLot,
  SIPSessionState,
} from "@bicomsystems/bicom-sdk";
import { TabPanel, TabView } from "primereact/tabview";
import { CallModel } from "../../types/CallModel";
import { ConferenceParticipant } from "@bicomsystems/bicom-sdk";
import ActiveCall from "./ActiveCall";
import ConferenceParticipants from "../conferences/ConferenceParticipants";

interface ActiveCallsProps {
  activeCalls: CallModel[];
  callRecordingEnabled: boolean;
  onHangup: (callId: string, supervisedTransferInProgress: boolean) => void;
  onAnswer: (callId: string) => void;
  onMute: (callId: string) => void;
  onUnmute: (callId: string) => void;
  onHold: (callId: string) => void;
  onUnhold: (callId: string) => void;
  onSendDtmf: (callId: string, digit: string) => void;
  onTransferCall: (callId: string, number: string, supervised: boolean) => void;
  onCompleteSupervisedTransfer: (callId: string) => void;
  onStartCallRecording: (callId: string) => void;
  onPauseCallRecording: (callId: string) => void;
  onStopCallRecording: (callId: string) => void;
  onParticipantKick: (conferenceId: string, participantId: string) => void;
  onParticipantMute: (conferenceId: string, participantId: string) => void;
  onParticipantUnmute: (conferenceId: string, participantId: string) => void;
  onAddToCall: (callId: string) => void;
  onParkCall: (callId: string, parkinglot?: string) => void;
  parkingLots: ParkingLot[];
}

function ActiveCalls(props: ActiveCallsProps) {
  const checkIsCallEstablished = (call: Call) => {
    return call.state === SIPSessionState.Established;
  };

  const getParticipantsList = (
    participants?: Map<string, ConferenceParticipant>
  ) => {
    if (!participants) {
      return [];
    }

    return Array.from(participants.values());
  };

  return (
    <div className="active-calls-wrapper">
      {props.activeCalls.map((activeCall) => (
        <div
          key={activeCall.call.id}
          className="active-call-with-conf-info-content"
        >
          {activeCall.call.callType === CallType.CALL && (
            <ActiveCall
              activeCall={activeCall.call}
              checkIsCallEstablished={checkIsCallEstablished}
              callRecordingEnabled={props.callRecordingEnabled}
              onHangup={props.onHangup}
              onAnswer={props.onAnswer}
              onMute={props.onMute}
              onUnmute={props.onUnmute}
              onHold={props.onHold}
              onUnhold={props.onUnhold}
              onSendDtmf={props.onSendDtmf}
              onTransferCall={props.onTransferCall}
              onCompleteSupervisedTransfer={props.onCompleteSupervisedTransfer}
              onStartCallRecording={props.onStartCallRecording}
              onPauseCallRecording={props.onPauseCallRecording}
              onStopCallRecording={props.onStopCallRecording}
              onAddToCall={props.onAddToCall}
              onParkCall={props.onParkCall}
              parkingLots={props.parkingLots}
            />
          )}
          {activeCall.call.callType === CallType.CONFERENCE && (
            <TabView>
              <TabPanel header="Call">
                <ActiveCall
                  activeCall={activeCall.call}
                  checkIsCallEstablished={checkIsCallEstablished}
                  callRecordingEnabled={props.callRecordingEnabled}
                  onHangup={props.onHangup}
                  onAnswer={props.onAnswer}
                  onMute={props.onMute}
                  onUnmute={props.onUnmute}
                  onHold={props.onHold}
                  onUnhold={props.onUnhold}
                  onSendDtmf={props.onSendDtmf}
                  onTransferCall={props.onTransferCall}
                  onCompleteSupervisedTransfer={
                    props.onCompleteSupervisedTransfer
                  }
                  onStartCallRecording={props.onStartCallRecording}
                  onPauseCallRecording={props.onPauseCallRecording}
                  onStopCallRecording={props.onStopCallRecording}
                  onAddToCall={props.onAddToCall}
                  onParkCall={props.onParkCall}
                  parkingLots={props.parkingLots}
                />
              </TabPanel>
              <TabPanel header="Participants">
                <ConferenceParticipants
                  participants={getParticipantsList(
                    activeCall.conference?.participants
                  )}
                  onParticipantKick={props.onParticipantKick}
                  onParticipantMute={props.onParticipantMute}
                  onParticipantUnmute={props.onParticipantUnmute}
                ></ConferenceParticipants>
              </TabPanel>
            </TabView>
          )}
        </div>
      ))}
    </div>
  );
}

export default ActiveCalls;
