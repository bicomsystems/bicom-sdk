import Header from "./components/Header";
import MainContent from "./components/MainContent";
import { Toast, ToastMessageOptions } from "primereact/toast";
import "./App.css";
import { useRef, useState } from "react";
import {
  SdkConnector,
  SdkConnectorListener,
} from "./sdk-connector/SdkConnector";
import DefaultSdkConnector from "./sdk-connector/DefaultSdkConnector";
import {
  AdditionalOptions,
  AsyncRequestEvent,
  AsyncRequestState,
  EnhancedService,
  MobilePhone,
  NotConnectedError,
  ParkedCall,
  PwpConnectionState,
  PwpServiceConnectionState,
  SipConnectionState,
  SipServiceConnectionState,
  ParkingLot,
  PwpConfigItem,
  SystemFeature,
  SipConfig,
  VoicemailList,
  UserPresence,
  UserWithPresence,
  User,
  AvailablePresenceStatus,
  ProfileInfo,
  BlockCallerId,
  CallHistory,
  CallHistoryItem,
  Dashboard,
  SmsSession,
  SmsInitState,
} from "@bicomsystems/bicom-sdk";
import { Conference, StaticConferenceInfo } from "@bicomsystems/bicom-sdk";
import { Sidebar } from "primereact/sidebar";
import SidebarContent from "./components/SidebarContent";
import { CallModel } from "./types/CallModel";
import { db } from "./helpers/db";

const sdkConnector: SdkConnector = new DefaultSdkConnector();

function App() {
  const toast = useRef<Toast>(null);
  const audioElement = useRef<HTMLAudioElement>(null);

  const [sideBarVisible, setSideBarVisible] = useState(false);
  const [sipConnectionState, setSipConnectionState] = useState(
    SipConnectionState.DISCONNECTED
  );
  const [pwpConnectionState, setPwpConnectionState] = useState(
    PwpConnectionState.DISCONNECTED
  );
  const [activeCalls, setActiveCalls] = useState<CallModel[]>([]);
  const [parkedCalls, setParkedCalls] = useState<ParkedCall[]>([]);
  const [mobilePhones, setMobilePhones] = useState<MobilePhone[]>([]);
  const [allowDisconnect, setAllowDisconnect] = useState(false);
  const [dynamicConferences, setDynamicConferences] = useState<Conference[]>(
    []
  );
  const [staticConferences, setStaticConferences] = useState<
    StaticConferenceInfo[]
  >([]);
  const [callRecordingEnabled, setCallRecordingEnabled] = useState(
    sdkConnector.isServiceEnabled(EnhancedService.START_CALL_RECORDING)
  );
  const [voicemailList, setVoicemailList] = useState<VoicemailList>({
    new: [],
    old: [],
  });
  const [phoneDndChecked, setPhoneDndChecked] = useState(false);
  const [parkingLots, setParkingLots] = useState<ParkingLot[]>([]);
  const [configItems, setConfigItems] = useState<PwpConfigItem[]>([]);
  const [additionalOptions, setAdditionalOptions] =
    useState<AdditionalOptions>();
  const [sipConfig, setSipConfig] = useState<SipConfig>();
  const [glocomSipProxy, setGlocomSipProxy] = useState("");
  const [departments, setDepartments] = useState<string[]>([]);
  const [usersPresence, setUsersPresence] = useState<UserPresence[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [usersWithPresence, setUsersWithPresence] = useState<
    UserWithPresence[]
  >([]);
  const [archivedUsers, setArchivedUsers] = useState<User[]>([]);
  const [availablePresenceStatuses, setAvailablePresenceStatuses] = useState<
    AvailablePresenceStatus[]
  >([]);
  const [profileInfo, setProfileInfo] = useState<ProfileInfo | undefined>(
    undefined
  );
  const [blockCallerId, setBlockCallerIdValue] = useState<BlockCallerId>(
    BlockCallerId.DISABLE
  );
  const [callMonitorEnabled, setCallMonitorEnabled] = useState(false);
  const [dashboard, setDashboard] = useState<Dashboard | undefined>(undefined);

  const showToastMessage = (message: ToastMessageOptions) => {
    toast.current?.show(message);
  };

  const [isCallHistoryEnabled, setCallHistoryEnabled] = useState(
    sdkConnector.isFeatureEnabled(SystemFeature.CALL_HISTORY_SYNC)
  );

  const [smsSessions, setSmsSessions] = useState<SmsSession[]>([]);

  const connect = (
    host: string,
    email: string,
    password: string,
    deviceUid: string
  ) => {
    try {
      sdkConnector.connect(host, email, password, deviceUid);
    } catch (err: unknown) {
      if (isNotConnectedError(err)) {
        const error: NotConnectedError = err;
        if (checkIfErrorHasMessage(error)) {
          showErrorToast(error.message);
        }
      }
    }
  };

  const connectSkipSIP = (
    host: string,
    email: string,
    password: string,
    deviceUid: string
  ) => {
    try {
      sdkConnector.connectSkipSIP(host, email, password, deviceUid);
    } catch (err: unknown) {
      if (isNotConnectedError(err)) {
        const error: NotConnectedError = err;
        if (checkIfErrorHasMessage(error)) {
          showErrorToast(error.message);
        }
      }
    }
  };

  const disconnect = () => {
    sdkConnector.disconnect().catch((err) => {
      showErrorToast(err.message);
    });
  };

  const togglePhoneDnd = (dndStatus: boolean) => {
    setPhoneDndChecked(dndStatus);
    sdkConnector
      .togglePhoneDnd(dndStatus)
      .then(() => {})
      .catch((err) => {
        setPhoneDndChecked(!dndStatus);
        showErrorToast(err.message);
      });
  };

  const saveCallHistoryToDb = (
    oldItem: CallHistory,
    callHistory: CallHistory
  ) => {
    const newList: CallHistoryItem[] = [...oldItem.calls, ...callHistory.calls];
    const newCallHistoryItem: CallHistory = {
      id: 0,
      calls: newList,
      lastDeleted: callHistory.lastDeleted,
      missedCallsCount: callHistory.missedCallsCount,
      syncTimestamp: callHistory.syncTimestamp,
      chatUserId: sdkConnector.profileInfo?.chatUserId,
    };

    setCallHistory(newCallHistoryItem);
    db.callHistory.put(newCallHistoryItem);
  };

  const fetchCallHistory = (
    lastFetchedTimestamp: number,
    callHistoryLimit?: number
  ) => {
    try {
      sdkConnector
        .fetchCallHistory(lastFetchedTimestamp, callHistoryLimit)
        .then((callHistory) => {
          db.callHistory.get(0).then((item) => {
            if (
              item !== undefined &&
              item.chatUserId === sdkConnector.profileInfo?.chatUserId
            ) {
              saveCallHistoryToDb(item, callHistory);
            } else {
              callHistory.id = 0;
              db.callHistory.put(callHistory);
              setCallHistory(callHistory);
            }
          });
          toast.current?.show({
            severity: "success",
            summary: "Success",
            detail: "Call history successfully fetched.",
            life: 3000,
          });
        })
        .catch(() => {
          showErrorToast("Nothing to fetch!");
        });
    } catch (err: unknown) {
      if (isNotConnectedError(err) && checkIfErrorHasMessage(err)) {
        showErrorToast(err.message);
      }
    }
  };

  const clearCallHistory = () => {
    try {
      sdkConnector.clearCallHistory();
    } catch (err: unknown) {
      if (isNotConnectedError(err) && checkIfErrorHasMessage(err)) {
        showErrorToast(err.message);
      }
    }
  };

  const seenCallHistory = () => {
    try {
      sdkConnector
        .seenCallHistory()
        .then(() => {
          toast.current?.show({
            severity: "success",
            summary: "Success",
            detail: "Missed calls marked as seen",
            life: 3000,
          });
        })
        .catch(() => {
          showErrorToast("No missed calls to be marked as seen!");
        });
    } catch (err: unknown) {
      if (isNotConnectedError(err) && checkIfErrorHasMessage(err)) {
        showErrorToast(err.message);
      }
    }
  };

  const makeCall = (
    number: string,
    callbackNumber?: string,
    addTenantCode: boolean = true
  ) => {
    const audioCurrent = audioElement.current ?? undefined;
    try {
      if (callbackNumber) {
        sdkConnector.makeCallWithCallback(callbackNumber, number);
        return;
      }
      sdkConnector.makeCall(number, audioCurrent, addTenantCode);
    } catch (err: unknown) {
      if (isNotConnectedError(err)) {
        const error: NotConnectedError = err;
        if (checkIfErrorHasMessage(error)) {
          showErrorToast(error.message);
        }
      }
    }
  };

  const takeCall = (number: string) => {
    const audioCurrent = audioElement.current ?? undefined;
    try {
      sdkConnector.makeCall(number, audioCurrent, false);
    } catch (err: unknown) {
      if (isNotConnectedError(err)) {
        const error: NotConnectedError = err;
        if (checkIfErrorHasMessage(error)) {
          showErrorToast(error.message);
        }
      }
    }
  };

  const answerCall = (callId: string) => {
    try {
      const audioCurrent = audioElement.current ?? undefined;
      sdkConnector.answerCall(callId, audioCurrent);
    } catch (err: unknown) {
      if (isNotConnectedError(err)) {
        const error: NotConnectedError = err;
        if (checkIfErrorHasMessage(error)) {
          showErrorToast(error.message);
        }
        return;
      }
    }
  };

  const showErrorToast = (message?: string) => {
    const errorToast: ToastMessageOptions = {
      severity: "error",
      summary: "Error",
      detail: message || "Unknown error!",
      life: 2000,
    };

    showToastMessage(errorToast);
  };

  const isNotConnectedError = (value: unknown): value is NotConnectedError => {
    return typeof value === "object" && value !== null && "message" in value;
  };

  const checkIfErrorHasMessage = (err: unknown) => {
    return (
      err &&
      typeof err === "object" &&
      "message" in err &&
      typeof err.message === "string"
    );
  };

  const downloadAvatar = (avatar: string) => {
    return sdkConnector.downloadAvatar(avatar);
  };

  const setPresence = (
    availablePresenceStatus: AvailablePresenceStatus,
    displayStatusExpiry: number
  ) => {
    sdkConnector
      .setPresence(
        availablePresenceStatus.statusCode,
        displayStatusExpiry,
        availablePresenceStatus.statusMessage
      )
      .catch((err) => {
        showErrorToast(err.message);
      });
  };
  const [callHistory, setCallHistory] = useState<CallHistory>();
  let currentMissedCallsCount: number | undefined = undefined;

  const setBlockCallerId = (blockCallerId: BlockCallerId) => {
    sdkConnector.setBlockCallerId(blockCallerId).catch((err) => {
      showErrorToast(err.message);
    });
  };

  const callMonitor = (user: User) => {
    const callMonitorPrefixNumber =
      sdkConnector.getCallMonitoringPrefixNumber();
    const number = "*" + callMonitorPrefixNumber + user.extension;
    makeCall(number, undefined, false);
  };

  class Listener implements SdkConnectorListener {
    onPwpServiceConnectionChange(
      pwpServiceConnectionState: PwpServiceConnectionState
    ) {
      switch (pwpServiceConnectionState.state) {
        case PwpConnectionState.CONNECTED:
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: "Connection established.",
            life: 2000,
          });
          setCallRecordingEnabled(
            sdkConnector.isServiceEnabled(EnhancedService.START_CALL_RECORDING)
          );
          setCallMonitorEnabled(
            sdkConnector.isServiceEnabled(EnhancedService.CALL_MONITOR)
          );
          setCallHistoryEnabled(
            sdkConnector.isFeatureEnabled(SystemFeature.CALL_HISTORY_SYNC)
          );
          this.initializeCallHistory();
          break;

        case PwpConnectionState.CONNECTING:
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: "Connecting.",
            life: 2000,
          });
          break;

        case PwpConnectionState.DISCONNECTED: {
          let detail = "Connection closed ";
          if (pwpServiceConnectionState.errorCode) {
            detail =
              detail + "with error code " + pwpServiceConnectionState.errorCode;
            if (pwpServiceConnectionState.message) {
              detail = detail + " message " + pwpServiceConnectionState.message;
            }
          }
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: detail,
            life: 2000,
          });
          break;
        }
      }

      setPwpConnectionState(pwpServiceConnectionState.state);
      setAllowDisconnect(
        pwpServiceConnectionState.state === PwpConnectionState.CONNECTED
      );
    }

    onSipServiceConnectionChange(
      sipServiceConnectionState: SipServiceConnectionState
    ) {
      switch (sipServiceConnectionState.state) {
        case SipConnectionState.CONNECTED:
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: "SIP connection established.",
            life: 2000,
          });
          break;
        case SipConnectionState.CONNECTING:
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: "Connecting SIP",
            life: 2000,
          });
          break;
        case SipConnectionState.DISCONNECTED: {
          let detail = "SIP Disconnected";
          if (sipServiceConnectionState.message) {
            detail = detail + ":" + sipServiceConnectionState.message;
          }
          toast.current?.show({
            severity: "info",
            summary: "Info",
            detail: detail,
            life: 2000,
          });
          break;
        }
      }

      setSipConnectionState(sipServiceConnectionState.state);
    }

    onActiveCallsUpdated(activeCalls: CallModel[]) {
      const updatedList = [...activeCalls];
      setActiveCalls(updatedList);
    }

    onStaticConferencesUpdated(conferences: StaticConferenceInfo[]) {
      const updatedList = [...conferences];
      setStaticConferences(updatedList);
    }

    onDynamicConferencesUpdated(conferences: Conference[]) {
      const updatedList = [...conferences];
      setDynamicConferences(updatedList);
    }

    onCallAutoAnswer(xGlocomId: string) {
      answerCall(xGlocomId);
    }

    onVoicemailListUpdated(voicemailList: VoicemailList) {
      setVoicemailList(voicemailList);
    }

    onParkedCallsListUpdated(parkedCalls: ParkedCall[]) {
      setParkedCalls(parkedCalls);
    }

    onMobilePhonesListUpdated(mobilePhones: MobilePhone[]) {
      setMobilePhones(mobilePhones);
    }

    onAsyncRequestEvent(event: AsyncRequestEvent) {
      if (
        event.actionName === "CallbackAction" &&
        event.state === AsyncRequestState.FAILED
      ) {
        showErrorToast("Callback failed " + event.stateText);
      }
    }

    async onCallHistoryCleared(timestamp: number) {
      const item = await db.callHistory.get(0);
      if (item !== undefined) {
        const clearedCallHistory: CallHistory = {
          id: 0,
          calls: [],
          lastDeleted: timestamp,
          missedCallsCount: 0,
          syncTimestamp: timestamp,
          chatUserId: sdkConnector.profileInfo?.chatUserId,
        };
        setCallHistory(clearedCallHistory);
        db.callHistory.put(clearedCallHistory);
      }
    }

    async onCallHistoryNewItem(callHistoryItem: CallHistoryItem) {
      const item = await db.callHistory.get(0);
      if (item !== undefined) {
        const updatedCalls: CallHistoryItem[] = [
          callHistoryItem,
          ...item.calls,
        ];

        let missedCallsCount = currentMissedCallsCount;
        if (missedCallsCount === undefined) {
          missedCallsCount = item.missedCallsCount;
        }

        const callHistoryWithNewItem: CallHistory = {
          id: 0,
          calls: updatedCalls,
          lastDeleted: item.lastDeleted,
          missedCallsCount: missedCallsCount,
          syncTimestamp: callHistoryItem.timestamp,
          chatUserId: sdkConnector.profileInfo?.chatUserId,
        };

        setCallHistory(callHistoryWithNewItem);
        db.callHistory.put(callHistoryWithNewItem);
      }
    }

    async onCallHistoryMissedCallsCount(count: number) {
      currentMissedCallsCount = count;
      const item = await db.callHistory.get(0);
      if (item !== undefined) {
        const missedCallsCountCallHistory: CallHistory = {
          id: 0,
          calls: item.calls,
          lastDeleted: item.lastDeleted,
          missedCallsCount: count,
          syncTimestamp: item.syncTimestamp,
          chatUserId: sdkConnector.profileInfo?.chatUserId,
        };

        setCallHistory(missedCallsCountCallHistory);
        db.callHistory.put(missedCallsCountCallHistory);
      }
    }

    initializeCallHistory() {
      db.callHistory.get(0).then((item) => {
        if (
          item !== undefined &&
          item.chatUserId === sdkConnector.profileInfo?.chatUserId
        ) {
          sdkConnector
            .fetchCallHistory(item.syncTimestamp)
            .then((callHistory: CallHistory) => {
              saveCallHistoryToDb(item, callHistory);
            });
        } else {
          sdkConnector.fetchCallHistory(0).then((result) => {
            const callHistory = result as CallHistory;
            callHistory.id = 0;
            callHistory.chatUserId = sdkConnector.profileInfo?.chatUserId;
            setCallHistory(callHistory);
            db.callHistory.put(callHistory);
          });
        }
      });
    }

    onDashboardUpdated(dashboard: Dashboard) {
      setDashboard(dashboard);
    }

    onParkingLotsUpdated(pLots: ParkingLot[]) {
      setParkingLots(pLots);
    }

    onConfigItemsUpdated(configItems: PwpConfigItem[]) {
      setConfigItems(configItems);
    }

    onAdditionalOptionsUpdated(additionalOptions: AdditionalOptions) {
      setAdditionalOptions(additionalOptions);
    }

    onSipConfigUpdated(sipConfig: SipConfig) {
      setSipConfig(sipConfig);
    }

    onGlocomSipProxyUpdated(glocomSipProxy: string) {
      setGlocomSipProxy(glocomSipProxy);
    }

    onDepartmentsUpdated(departments: string[]) {
      setDepartments(departments);
    }

    onUsersPresenceUpdated(usersPresence: UserPresence[]) {
      setUsersPresence(usersPresence);
    }

    onUsersUpdated(users: User[]) {
      setUsers(users);
    }

    onUsersWithPresenceUpdated(usersWithPresence: UserWithPresence[]) {
      setUsersWithPresence(usersWithPresence);
    }

    onArchivedUsersUpdated(archivedUsers: User[]) {
      setArchivedUsers(archivedUsers);
    }

    onAvailablePresenceStatusesUpdated(
      availablePresenceStatuses: AvailablePresenceStatus[]
    ) {
      setAvailablePresenceStatuses(availablePresenceStatuses);
    }

    onProfileInfoUpdated(profileInfo: ProfileInfo) {
      setProfileInfo(profileInfo);
    }

    onBlockCallerIdUpdated(blockCallerId: BlockCallerId) {
      setBlockCallerIdValue(blockCallerId);
    }

    onCallHistoryUpdated(callHistory: CallHistory) {
      setCallHistory(callHistory);
    }

    onSmsSessionsUpdated(smsSessions: SmsSession[]) {
      const sortedSessions = smsSessions.sort((s1, s2) => {
        const lastMessageTimestamp1 = s1.info.lastMessage
          ? s1.info.lastMessage.timestamp
          : 0;
        const lastMessageTimestamp2 = s2.info.lastMessage
          ? s2.info.lastMessage.timestamp
          : 0;
        if (lastMessageTimestamp1 > lastMessageTimestamp2) {
          return -1;
        } else if (lastMessageTimestamp1 === lastMessageTimestamp2) {
          return 0;
        } else {
          return 1;
        }
      });
      setSmsSessions(sortedSessions);
    }

    onSmsInitStateUpdated(state: SmsInitState) {
      switch (state) {
        case SmsInitState.INIT_DONE: {
          const toast: ToastMessageOptions = {
            severity: "info",
            summary: "Info",
            detail: "Sms initialized",
            life: 2000,
          };
          showToastMessage(toast);
          break;
        }
        case SmsInitState.INIT_FAILED: {
          const toast: ToastMessageOptions = {
            severity: "error",
            summary: "Error",
            detail: "Sms initialization failed",
            life: 2000,
          };
          showToastMessage(toast);
          break;
        }
        case SmsInitState.INIT_IN_PROGRESS: {
          const toast: ToastMessageOptions = {
            severity: "info",
            summary: "Info",
            detail: "Sms initializing",
            life: 2000,
          };
          showToastMessage(toast);
          break;
        }
      }
    }
  }

  sdkConnector.setListener(new Listener());

  return (
    <div id="app">
      <Header
        sipConnectionState={sipConnectionState}
        pwpConnectionState={pwpConnectionState}
        availablePresenceStatuses={availablePresenceStatuses}
        profileInfo={profileInfo}
        onSettingsIconClick={() => {
          setSideBarVisible(!sideBarVisible);
        }}
        downloadAvatar={downloadAvatar}
        setPresence={setPresence}
      />
      <Sidebar
        visible={sideBarVisible}
        onHide={() => setSideBarVisible(false)}
        position="right"
        header={<div className="sidebar-title">Settings</div>}
      >
        <SidebarContent
          connect={connect}
          connectSkipSIP={connectSkipSIP}
          disconnect={disconnect}
          allowDisconnect={allowDisconnect}
          togglePhoneDnd={togglePhoneDnd}
          isDndEnabledInEnhancedServices={sdkConnector.isDndEnabledInEnhancedServices()}
          phoneDndChecked={phoneDndChecked}
          isBlockCallerEnabledInEnhancedServices={sdkConnector.isServiceEnabled(
            EnhancedService.CALLER_ID
          )}
          blockCallerId={blockCallerId}
          setBlockCallerId={setBlockCallerId}
        />
      </Sidebar>
      <div className="content">
        <MainContent
          sdkConnector={sdkConnector}
          activeCalls={activeCalls}
          staticConferences={staticConferences}
          dynamicConferences={dynamicConferences}
          voicemailList={voicemailList}
          callRecordingEnabled={callRecordingEnabled}
          showToastMessage={showToastMessage}
          makeCall={makeCall}
          answerCall={answerCall}
          parkedCalls={parkedCalls}
          takeCall={takeCall}
          mobilePhones={mobilePhones}
          isNotConnectedError={isNotConnectedError}
          showErrorToast={showErrorToast}
          checkIfErrorHasMessage={checkIfErrorHasMessage}
          parkingLots={parkingLots}
          configItems={configItems}
          sipConfig={sipConfig}
          additionalOptions={additionalOptions}
          glocomSipProxy={glocomSipProxy}
          departments={departments}
          usersWithPresence={usersWithPresence}
          archivedUsers={archivedUsers}
          callMonitor={callMonitor}
          callMonitorEnabled={callMonitorEnabled}
          callHistory={callHistory}
          fetchCallHistory={fetchCallHistory}
          clearCallHistory={clearCallHistory}
          seenCallHistory={seenCallHistory}
          isCallHistoryEnabled={isCallHistoryEnabled}
          dashboard={dashboard}
          smsSessions={smsSessions}
        />
      </div>
      <Toast position="bottom-right" ref={toast} />
      <audio ref={audioElement} />
    </div>
  );
}

export default App;
