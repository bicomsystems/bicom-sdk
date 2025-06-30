import Dialer from "./Dialer";
import { Divider } from "primereact/divider";
import "./MainContent.css";
import { SdkConnector } from "../sdk-connector/SdkConnector";
import { ToastMessageOptions } from "primereact/toast";
import { TabPanel, TabView } from "primereact/tabview";
import {
  AdditionalOptions,
  CallHistory,
  Conference,
  User,
  UserWithPresence,
  MobilePhone,
  NotConnectedError,
  ParkedCall,
  ParkingLot,
  PwpConfigItem,
  SipConfig,
  StaticConferenceInfo,
  Voicemail,
  VoicemailDownload,
  VoicemailList,
  Dashboard,
  SmsSession,
  FssFile,
} from "@bicomsystems/bicom-sdk";
import StaticConferences from "./conferences/StaticConferences";
import DynamicConferences from "./conferences/DynamicConferences";
import { CallModel } from "../types/CallModel";
import { Device } from "@bicomsystems/bicom-sdk";
import { useState } from "react";
import AddConferenceParticipantsDialog from "./dialog/AddConferenceParticipantsDialog";
import { InputText } from "primereact/inputtext";
import AddToCallDialog from "./dialog/AddToCallDialog";
import ActiveCalls from "./call/ActiveCalls";
import Voicemails from "./voicemail/Voicemails";
import ParkedCalls from "./call/ParkedCalls";
import MobilePhones from "./userconf/MobilePhones";
import PwpConfig from "./pwpconfig/PwpConfig";
import UsersComponent from "./users/Users";
import CallHistoryComponent from "./call/CallHistory";
import DashboardComponent from "./dashboard/DashboardComponent";
import SmsTestingTab from "./sms/SmsTestingTab";

interface MainContentProps {
  sdkConnector: SdkConnector;
  activeCalls: CallModel[];
  staticConferences: StaticConferenceInfo[];
  dynamicConferences: Conference[];
  voicemailList: VoicemailList;
  parkedCalls: ParkedCall[];
  mobilePhones: MobilePhone[];
  callRecordingEnabled: boolean;
  showToastMessage: (message: ToastMessageOptions) => void;
  makeCall: (number: string, callbackNumber?: string) => void;
  answerCall: (callId: string) => void;
  takeCall: (number: string) => void;
  isNotConnectedError: (value: unknown) => value is NotConnectedError;
  showErrorToast: (message?: string) => void;
  checkIfErrorHasMessage: (err: unknown) => unknown;
  parkingLots: ParkingLot[];
  configItems: PwpConfigItem[];
  sipConfig?: SipConfig;
  additionalOptions?: AdditionalOptions;
  glocomSipProxy: string;
  departments: string[];
  usersWithPresence: UserWithPresence[];
  archivedUsers: User[];
  callMonitor: (extension: User) => void;
  callMonitorEnabled: boolean;
  callHistory?: CallHistory;
  fetchCallHistory: (
    lastFetchedTimestamp: number,
    callHistoryLimit?: number
  ) => void;
  clearCallHistory: () => void;
  seenCallHistory: () => void;
  isCallHistoryEnabled: boolean;
  dashboard: Dashboard | undefined;
  smsSessions: SmsSession[];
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

  const handleNotConnectedError = (error: NotConnectedError) => {
    if (props.checkIfErrorHasMessage(error)) {
      props.showErrorToast(error.message);
    }
  };

  const hangup = (callId: string, supervisedTransferInProgress: boolean) => {
    try {
      if (supervisedTransferInProgress) {
        props.sdkConnector.cancelSupervisedTransfer(callId);
      } else {
        props.sdkConnector.hangup(callId);
      }
    } catch (err: unknown) {
      if (props.isNotConnectedError(err)) {
        handleNotConnectedError(err);
      }
    }
  };

  const mute = (callId: string) => {
    try {
      props.sdkConnector.mute(callId);
    } catch (err: unknown) {
      if (props.isNotConnectedError(err)) {
        handleNotConnectedError(err);
      }
    }
  };

  const unmute = (callId: string) => {
    try {
      props.sdkConnector.unmute(callId);
    } catch (err: unknown) {
      if (props.isNotConnectedError(err)) {
        handleNotConnectedError(err);
      }
    }
  };

  const hold = (callId: string) => {
    try {
      props.sdkConnector.hold(callId);
    } catch (err: unknown) {
      if (props.isNotConnectedError(err)) {
        handleNotConnectedError(err);
      }
    }
  };

  const unhold = (callId: string) => {
    try {
      props.sdkConnector.unhold(callId);
    } catch (err: unknown) {
      if (props.isNotConnectedError(err)) {
        handleNotConnectedError(err);
      }
    }
  };

  const sendDTMF = (callId: string, digit: string) => {
    try {
      props.sdkConnector.sendDTMF(callId, digit);
    } catch (err: unknown) {
      if (props.isNotConnectedError(err)) {
        handleNotConnectedError(err);
      }
    }
  };

  const transferCall = (
    callId: string,
    number: string,
    supervised: boolean
  ) => {
    try {
      if (supervised) {
        props.sdkConnector.transferCallSupervised(callId, number);
      } else {
        props.sdkConnector.transferCall(callId, number);
      }
    } catch (err: unknown) {
      if (props.isNotConnectedError(err)) {
        handleNotConnectedError(err);
      }
    }
  };

  const completeSupervisedTransfer = (callId: string) => {
    try {
      props.sdkConnector.completeSupervisedTransfer(callId);
    } catch (err: unknown) {
      if (props.isNotConnectedError(err)) {
        handleNotConnectedError(err);
      }
    }
  };

  const startCallRecording = (callId: string) => {
    try {
      props.sdkConnector.startCallRecording(callId);
    } catch (err: unknown) {
      if (props.isNotConnectedError(err)) {
        handleNotConnectedError(err);
      }
    }
  };

  const pauseCallRecording = (callId: string) => {
    try {
      props.sdkConnector.pauseCallRecording(callId);
    } catch (err: unknown) {
      if (props.isNotConnectedError(err)) {
        handleNotConnectedError(err);
      }
    }
  };

  const stopCallRecording = (callId: string) => {
    try {
      props.sdkConnector.stopCallRecording(callId);
    } catch (err: unknown) {
      if (props.isNotConnectedError(err)) {
        handleNotConnectedError(err);
      }
    }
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
    props.sdkConnector
      .startStaticConference(
        selectedStaticConferenceNumber,
        Device.SOFTPHONE,
        participants
      )
      .catch((err) => {
        if (props.isNotConnectedError(err)) {
          handleNotConnectedError(err);
        }
      });
  };

  const onCreateDynamicConference = () => {
    setAddDynConfPartDialogVisible(true);
  };

  const onDynamicConferenceDialogCallClick = (participants: string[]) => {
    props.sdkConnector
      .startDynamicConference(
        "",
        dynamicConferenceFromNumber,
        Device.SOFTPHONE,
        participants
      )
      .then(() => {
        setDynamicConferenceFromNumber("");
      })
      .catch((err) => {
        props.showErrorToast(err.message);
      });
  };

  const onJoinDynamicConference = (conferenceId: string) => {
    setSelectedDynamicConferenceId(conferenceId);
    setJoinDynConfPartDialogVisible(true);
  };

  const onJoinDynamicConferenceDialogCallClick = (participants: string[]) => {
    props.sdkConnector
      .joinDynamicConference(
        selectedDynamicConferenceId,
        dynamicConferenceFromNumber,
        Device.SOFTPHONE,
        participants
      )
      .then(() => {
        setDynamicConferenceFromNumber("");
      })
      .catch((err) => {
        props.showErrorToast(err.message);
      });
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

  const onAddToCallClick = (participants: string[], calls: string[]) => {
    try {
      props.sdkConnector.addIntoCall(
        selectedCallIdAddIntoCall,
        calls,
        participants
      );
    } catch (err: unknown) {
      if (props.isNotConnectedError(err)) {
        handleNotConnectedError(err);
      }
    }
  };

  const kickParticipantFromConference = (
    conferenceId: string,
    participantId: string
  ) => {
    props.sdkConnector
      .kickParticipantFromConference(conferenceId, participantId)
      .catch((err) => {
        props.showErrorToast(err.message);
      });
  };

  const muteParticipantInConference = (
    conferenceId: string,
    participantId: string
  ) => {
    props.sdkConnector
      .muteParticipantInConference(conferenceId, participantId)
      .catch((err) => {
        props.showErrorToast(err.message);
      });
  };

  const unmuteParticipantInConference = (
    conferenceId: string,
    participantId: string
  ) => {
    props.sdkConnector
      .unmuteParticipantInConference(conferenceId, participantId)
      .catch((err) => {
        props.showErrorToast(err.message);
      });
  };

  const addToCall = (callId: string) => {
    setSelectedCallIdAddIntoCall(callId);
    setAddIntooCallDialogVisible(true);
  };

  const moveVoicemail = (voicemail: Voicemail) => {
    props.sdkConnector.moveVoicemail(voicemail).catch((err) => {
      props.showErrorToast(err.message);
    });
  };

  const deleteVoicemail = (voicemail: Voicemail) => {
    props.sdkConnector.deleteVoicemail(voicemail).catch((err) => {
      props.showErrorToast(err.message);
    });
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
      })
      .catch((err) => {
        props.showErrorToast(err.message);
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

  const parkCall = (callId: string, parkinglot?: string) => {
    const tenantCode = props.sdkConnector.profileInfo?.tenantCode;
    try {
      props.sdkConnector.parkCall(callId, parkinglot, tenantCode);
    } catch (err: unknown) {
      if (props.isNotConnectedError(err)) {
        handleNotConnectedError(err);
      }
    }
  };

  const takeParkedCall = (slot: string) => {
    try {
      props.takeCall(slot);
    } catch (err: unknown) {
      if (props.isNotConnectedError(err)) {
        handleNotConnectedError(err);
      }
    }
  };

  const addPhoneNumber = (mobilePhone: MobilePhone) => {
    props.sdkConnector.addPhoneNumber(mobilePhone).catch((err) => {
      props.showErrorToast(err.message);
    });
  };

  const deletePhoneNumber = (mobilePhone: MobilePhone) => {
    props.sdkConnector.deletePhoneNumber(mobilePhone).catch((err) => {
      props.showErrorToast(err.message);
    });
  };

  const updatePhoneNumber = (mobilePhone: MobilePhone, position: number) => {
    props.sdkConnector.editPhoneNumber(mobilePhone, position).catch((err) => {
      props.showErrorToast(err.message);
    });
  };

  const downloadAvatar = (avatar: string) => {
    return props.sdkConnector.downloadAvatar(avatar);
  };

  const getSmsSession = (number: string) => {
    return props.sdkConnector.smsSession(number);
  };

  const uploadFile = (file: File) => {
    try {
      const fileSharing = props.sdkConnector.getFileSharing();
      const fileId = `${file.name}-${file.size}-${file.lastModified}`;
      return fileSharing.upload(file, fileId);
    } catch (err: unknown) {
      return Promise.reject(err);
    }
  };

  const downloadFile = (fssFile: FssFile) => {
    try {
      const fileSharing = props.sdkConnector.getFileSharing();
      return fileSharing.download(fssFile);
    } catch (err: unknown) {
      return Promise.reject(err);
    }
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
            onParticipantUnmute={unmuteParticipantInConference}
            onAddToCall={addToCall}
            onParkCall={parkCall}
            parkingLots={props.parkingLots}
          />
          <Divider />
        </>
      )}
      <TabView>
        <TabPanel header="Dialer">
          <Dialer onCall={props.makeCall} mobilePhones={props.mobilePhones} />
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
        <TabPanel header="Parked calls">
          <ParkedCalls
            parkedCalls={props.parkedCalls}
            onTakeCall={takeParkedCall}
          ></ParkedCalls>
        </TabPanel>
        <TabPanel header="Mobile phones">
          <MobilePhones
            mobilePhones={props.mobilePhones}
            onAddPhoneNumber={addPhoneNumber}
            onUpdatePhoneNumber={updatePhoneNumber}
            onDeletePhoneNumber={deletePhoneNumber}
          ></MobilePhones>
        </TabPanel>
        <TabPanel header="Pwp config">
          <PwpConfig
            configItems={props.configItems}
            sipConfig={props.sipConfig}
            additionalOptions={props.additionalOptions}
            glocomSipProxy={props.glocomSipProxy}
          ></PwpConfig>
        </TabPanel>
        <TabPanel header="Users">
          <UsersComponent
            usersWithPresence={props.usersWithPresence}
            archivedUsers={props.archivedUsers}
            departments={props.departments}
            downloadAvatar={downloadAvatar}
            onCallMonitor={props.callMonitor}
            callMonitorEnabled={props.callMonitorEnabled}
          />
        </TabPanel>
        {props.isCallHistoryEnabled && (
          <TabPanel header="Call history">
            <CallHistoryComponent
              callHistory={props.callHistory}
              onCall={props.makeCall}
              fetchCallHistory={props.fetchCallHistory}
              clearCallHistory={props.clearCallHistory}
              seenCallHistory={props.seenCallHistory}
            />
          </TabPanel>
        )}
        <TabPanel header="Dashboard">
          <DashboardComponent dashboard={props.dashboard} />
        </TabPanel>
        <TabPanel header="Sms">
          <SmsTestingTab
            smsSessions={props.smsSessions}
            getSmsSession={getSmsSession}
            uploadFile={uploadFile}
            downloadFile={downloadFile}
          ></SmsTestingTab>
        </TabPanel>
      </TabView>
    </div>
  );
}

export default MainContent;
