import Dialer from "./Dialer";
import { Divider } from "primereact/divider";
import "./MainContent.css";
import { SdkConnector } from "../sdk-connector/SdkConnector";
import { ToastMessageOptions } from "primereact/toast";
import { TabPanel, TabView } from "primereact/tabview";
import {
  Conference,
  StaticConferenceInfo,
  Voicemail,
  VoicemailDownload,
  VoicemailList,
} from "bicom-sdk";
import StaticConferences from "./conferences/StaticConferences";
import DynamicConferences from "./conferences/DynamicConferences";
import { CallModel } from "../types/CallModel";
import { Device } from "bicom-sdk";
import { useState } from "react";
import AddConferenceParticipantsDialog from "./dialog/AddConferenceParticipantsDialog";
import { InputText } from "primereact/inputtext";
import { MuteAction } from "bicom-sdk";
import AddToCallDialog from "./dialog/AddToCallDialog";
import ActiveCalls from "./call/ActiveCalls";
import Voicemails from "./voicemail/Voicemails";

interface MainContentProps {
  sdkConnector: SdkConnector;
  activeCalls: CallModel[];
  staticConferences: StaticConferenceInfo[];
  dynamicConferences: Conference[];
  voicemailList: VoicemailList;
  callRecordingEnabled: boolean;
  showToastMessage: (message: ToastMessageOptions) => void;
  makeCall: (number: string) => void;
  answerCall: (callId: string) => void;
}

function MainContent(props: MainContentProps) {
  const [addStatConfPartDialogVisible, setAddStatConfPartDialogVisible] =
    useState(false);
  const [addDynConfPartDialogVisible, setAddDynConfPartDialogVisible] =
    useState(false);
  const [joinDynConfPartDialogVisible, setJoinDynConfPartDialogVisible] =
    useState(false);
  const [addIntooCallDialogVisible, setAddIntooCallDialogVisible] =
    useState(false);
  const [selectedDynamicConferenceId, setSelectedDynamicConferenceId] =
    useState("");
  const [dynamicConferenceFromNumber, setDynamicConferenceFromNumber] =
    useState("");
  const [selectedStaticConferenceNumber, setSelectedStaticConferenceNumber] =
    useState("");
  const [selectedCallIdAddIntoCall, setSelectedCallIdAddIntoCall] =
    useState("");

  const hangup = (callId: string, supervisedTransferInProgress: boolean) => {
    if (supervisedTransferInProgress) {
      props.sdkConnector.cancelSupervisedTransfer(callId);
    } else {
      props.sdkConnector.hangup(callId);
    }
  };

  const mute = (callId: string) => {
    props.sdkConnector.mute(callId);
  };

  const unmute = (callId: string) => {
    props.sdkConnector.unmute(callId);
  };

  const hold = (callId: string) => {
    props.sdkConnector.hold(callId);
  };

  const unhold = (callId: string) => {
    props.sdkConnector.unhold(callId);
  };

  const sendDTMF = (callId: string, digit: string) => {
    props.sdkConnector.sendDTMF(callId, digit);
  };

  const transferCall = (
    callId: string,
    number: string,
    supervised: boolean
  ) => {
    if (supervised) {
      props.sdkConnector.transferCallSupervised(
        callId,
        props.sdkConnector.profileInfo?.tenantCode + number
      );
    } else {
      props.sdkConnector.transferCall(
        callId,
        props.sdkConnector.profileInfo?.tenantCode + number
      );
    }
  };

  const completeSupervisedTransfer = (callId: string) => {
    props.sdkConnector.completeSupervisedTransfer(callId);
  };

  const startCallRecording = (callId: string) => {
    props.sdkConnector.startCallRecording(callId);
  };

  const pauseCallRecording = (callId: string) => {
    props.sdkConnector.pauseCallRecording(callId);
  };

  const stopCallRecording = (callId: string) => {
    props.sdkConnector.stopCallRecording(callId);
  };

  const isStaticConference = (conference: Conference) => {
    props.staticConferences.forEach((staticConference) => {
      if (staticConference.number === conference.number) {
        return true;
      }
    });
    return false;
  };

  const callStaticConference = (number: string) => {
    setSelectedStaticConferenceNumber(number);
    setAddStatConfPartDialogVisible(true);
  };

  const onStaticConferenceDialogCallClick = (participants: string[]) => {
    const participantsWithTenantCode =
      addTenantCodeToConferenceParticipants(participants);

    props.sdkConnector.startStaticConference(
      selectedStaticConferenceNumber,
      Device.SOFTPHONE,
      participantsWithTenantCode
    );
  };

  const onCreateDynamicConference = () => {
    setAddDynConfPartDialogVisible(true);
  };

  const onDynamicConferenceDialogCallClick = (participants: string[]) => {
    const participantsWithTenantCode =
      addTenantCodeToConferenceParticipants(participants);
    props.sdkConnector.startDynamicConference(
      "",
      dynamicConferenceFromNumber,
      Device.SOFTPHONE,
      participantsWithTenantCode
    );
    setDynamicConferenceFromNumber("");
  };

  const onJoinDynamicConference = (conferenceId: string) => {
    setSelectedDynamicConferenceId(conferenceId);
    setJoinDynConfPartDialogVisible(true);
  };

  const onJoinDynamicConferenceDialogCallClick = (participants: string[]) => {
    const participantsWithTenantCode =
      addTenantCodeToConferenceParticipants(participants);
    props.sdkConnector.joinDynamicConference(
      selectedDynamicConferenceId,
      dynamicConferenceFromNumber,
      Device.SOFTPHONE,
      participantsWithTenantCode
    );
    setDynamicConferenceFromNumber("");
  };

  const getAdditionalDynamicConferenceAction = () => {
    return (
      <InputText
        placeholder="From number"
        keyfilter="int"
        value={dynamicConferenceFromNumber}
        onChange={(e) => setDynamicConferenceFromNumber(e.target.value)}
      />
    );
  };

  const addTenantCodeToConferenceParticipants = (participants: string[]) => {
    const participantsWithTenantCode: string[] = [];
    participants.forEach((participant) => {
      participantsWithTenantCode.push(
        props.sdkConnector.profileInfo?.tenantCode + participant
      );
    });
    return participantsWithTenantCode;
  };

  const onAddToCallClick = (participants: string[], calls: string[]) => {
    const participantsWithTenantCode =
      addTenantCodeToConferenceParticipants(participants);
    props.sdkConnector.addIntoCall(
      selectedCallIdAddIntoCall,
      calls,
      participantsWithTenantCode
    );
  };

  const kickParticipantFromConference = (
    conferenceId: string,
    participantId: string
  ) => {
    props.sdkConnector.kickParticipantFromConference(
      conferenceId,
      participantId
    );
  };

  const muteParticipantInConference = (
    conferenceId: string,
    participantId: string,
    muteAction: MuteAction
  ) => {
    props.sdkConnector.muteParticipantInConference(
      conferenceId,
      participantId,
      muteAction
    );
  };

  const addToCall = (callId: string) => {
    setSelectedCallIdAddIntoCall(callId);
    setAddIntooCallDialogVisible(true);
  };

  const moveVoicemail = (voicemail: Voicemail) => {
    props.sdkConnector.moveVoicemail(voicemail);
  };

  const deleteVoicemail = (voicemail: Voicemail) => {
    props.sdkConnector.deleteVoicemail(voicemail);
  };

  const downloadVoicemail = (voicemail: Voicemail) => {
    props.sdkConnector
      .downloadVoicemail(voicemail)
      .then((voicemailDownload: VoicemailDownload) => {
        downloadBase64File(
          voicemailDownload.fileBase64Content,
          voicemailDownload.fileName,
          "audio/wav"
        );
      });
  };

  const downloadBase64File = (
    base64: string,
    fileName: string,
    mimeType: string
  ) => {
    const byteCharacters = atob(base64);
    const byteNumbers = new Uint8Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const blob = new Blob([byteNumbers], { type: mimeType });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  };

  return (
    <div>
      <AddConferenceParticipantsDialog
        visible={addStatConfPartDialogVisible}
        setVisible={setAddStatConfPartDialogVisible}
        onCallClick={onStaticConferenceDialogCallClick}
      />
      <AddConferenceParticipantsDialog
        visible={addDynConfPartDialogVisible}
        setVisible={setAddDynConfPartDialogVisible}
        onCallClick={onDynamicConferenceDialogCallClick}
        additionalAction={getAdditionalDynamicConferenceAction()}
      />
      <AddConferenceParticipantsDialog
        visible={joinDynConfPartDialogVisible}
        setVisible={setJoinDynConfPartDialogVisible}
        onCallClick={onJoinDynamicConferenceDialogCallClick}
        additionalAction={getAdditionalDynamicConferenceAction()}
      />
      <AddToCallDialog
        visible={addIntooCallDialogVisible}
        setVisible={setAddIntooCallDialogVisible}
        onAddToCallClick={onAddToCallClick}
      />
      {props.activeCalls.length > 0 && (
        <>
          <ActiveCalls
            activeCalls={props.activeCalls}
            callRecordingEnabled={props.callRecordingEnabled}
            onHangup={hangup}
            onAnswer={props.answerCall}
            onMute={mute}
            onUnmute={unmute}
            onHold={hold}
            onUnhold={unhold}
            onSendDtmf={sendDTMF}
            onTransferCall={transferCall}
            onCompleteSupervisedTransfer={completeSupervisedTransfer}
            onStartCallRecording={startCallRecording}
            onPauseCallRecording={pauseCallRecording}
            onStopCallRecording={stopCallRecording}
            onParticipantKick={kickParticipantFromConference}
            onParticipantMute={muteParticipantInConference}
            onAddToCall={addToCall}
          />
          <Divider />
        </>
      )}
      <TabView>
        <TabPanel header="Dialer">
          <Dialer onCall={props.makeCall} />
        </TabPanel>
        <TabPanel header="Dynamic conferences">
          <DynamicConferences
            conferences={props.dynamicConferences}
            isStaticConference={isStaticConference}
            onCreateDynamicConferenceClick={onCreateDynamicConference}
            onJoinDynamicConferenceClick={onJoinDynamicConference}
          ></DynamicConferences>
        </TabPanel>
        <TabPanel header="Static conferences">
          <StaticConferences
            conferences={props.staticConferences}
            onCallConferenceClick={callStaticConference}
          ></StaticConferences>
        </TabPanel>
        <TabPanel header="Voicemail">
          <Voicemails
            newVoicemail={props.voicemailList.new}
            oldVoicemail={props.voicemailList.old}
            onDeleteClick={deleteVoicemail}
            onMoveClick={moveVoicemail}
            onDownloadClick={downloadVoicemail}
          ></Voicemails>
        </TabPanel>
      </TabView>
    </div>
  );
}

export default MainContent;
