# Bicom SDK

## Modules

| Module                            | Description        |
| --------------------------------- | ------------------ |
| [enums](#enumsmd)                 | Enumerations       |
| [BicomSDK](#interfacesbicomsdkmd) | BicomSDK interface |
| [types](#typesmd)                 | Types              |

## Enumerations

### AsyncRequestState

Defined in: enums/pwproxy/AsyncRequestState.ts:4

Represents states of async request

#### Enumeration Members

| Enumeration Member                 | Value | Description                    | Defined in                            |
| ---------------------------------- | ----- | ------------------------------ | ------------------------------------- |
| <a id="calling"></a> `CALLING`     | `1`   | Initial state.                 | enums/pwproxy/AsyncRequestState.ts:8  |
| <a id="completed"></a> `COMPLETED` | `4`   | Action completed successfully. | enums/pwproxy/AsyncRequestState.ts:23 |
| <a id="connected"></a> `CONNECTED` | `3`   | Remote is connected.           | enums/pwproxy/AsyncRequestState.ts:18 |
| <a id="failed"></a> `FAILED`       | `5`   | Action failed.                 | enums/pwproxy/AsyncRequestState.ts:28 |
| <a id="ringing"></a> `RINGING`     | `2`   | Remote is ringing.             | enums/pwproxy/AsyncRequestState.ts:13 |

---

### BlockCallerId

Defined in: enums/pwproxy/BlockCallerId.ts:4

Represents states of block caller id.

#### Enumeration Members

| Enumeration Member                                         | Value | Description                                 | Defined in                        |
| ---------------------------------------------------------- | ----- | ------------------------------------------- | --------------------------------- |
| <a id="disable"></a> `DISABLE`                             | `0`   | Block caller id disabled.                   | enums/pwproxy/BlockCallerId.ts:8  |
| <a id="enable"></a> `ENABLE`                               | `1`   | Block caller id enabled.                    | enums/pwproxy/BlockCallerId.ts:13 |
| <a id="enable_next_call_only"></a> `ENABLE_NEXT_CALL_ONLY` | `2`   | Block caller id enabled only for next call. | enums/pwproxy/BlockCallerId.ts:18 |

---

### CallRecordingState

Defined in: enums/CallRecordingState.ts:4

Represents the current state of the call recording process.

#### Enumeration Members

| Enumeration Member                               | Value | Description                                             | Defined in                     |
| ------------------------------------------------ | ----- | ------------------------------------------------------- | ------------------------------ |
| <a id="not_recording"></a> `NOT_RECORDING`       | `0`   | No recording is currently in progress.                  | enums/CallRecordingState.ts:8  |
| <a id="recording"></a> `RECORDING`               | `1`   | A call is actively being recorded.                      | enums/CallRecordingState.ts:13 |
| <a id="recording_paused"></a> `RECORDING_PAUSED` | `2`   | The recording is temporarily paused and can be resumed. | enums/CallRecordingState.ts:18 |

---

### DesktopAway

Defined in: enums/pwproxy/DesktopAway.ts:5

Represents users desktop away state which indicates whether a user is online or away from desktop.

#### Enumeration Members

| Enumeration Member           | Value | Description             | Defined in                      |
| ---------------------------- | ----- | ----------------------- | ------------------------------- |
| <a id="away"></a> `AWAY`     | `0`   | User away from desktop. | enums/pwproxy/DesktopAway.ts:9  |
| <a id="online"></a> `ONLINE` | `1`   | User online on desktop. | enums/pwproxy/DesktopAway.ts:14 |

---

### Device

Defined in: enums/pwproxy/Devices.ts:6

Represents device that is being used for making a call.
When client sends a request to initiate a call from a specific device type, PBX will call all of our SIP endpoints of the specified device type.
Devices will start to ring and when user answers the call on one of them, he will be connected to destination.

#### Enumeration Members

| Enumeration Member                 | Value | Description                                    | Defined in                  |
| ---------------------------------- | ----- | ---------------------------------------------- | --------------------------- |
| <a id="all"></a> `ALL`             | `-1`  | All SIP endpoints.                             | enums/pwproxy/Devices.ts:10 |
| <a id="android"></a> `ANDROID`     | `3`   | Android devices.                               | enums/pwproxy/Devices.ts:30 |
| <a id="deskphone"></a> `DESKPHONE` | `1`   | SIP endpoints except gloCOM/Communicator apps. | enums/pwproxy/Devices.ts:20 |
| <a id="glocom_go"></a> `GLOCOM_GO` | `4`   | All gloCOM GO apps.                            | enums/pwproxy/Devices.ts:35 |
| <a id="ios"></a> `IOS`             | `2`   | iOS devices.                                   | enums/pwproxy/Devices.ts:25 |
| <a id="softphone"></a> `SOFTPHONE` | `0`   | Desktop apps.                                  | enums/pwproxy/Devices.ts:15 |

---

### Direction

Defined in: enums/Direction.ts:4

Represents call direction.

#### Enumeration Members

| Enumeration Member               | Value | Description    | Defined in            |
| -------------------------------- | ----- | -------------- | --------------------- |
| <a id="incoming"></a> `INCOMING` | `0`   | Incoming call. | enums/Direction.ts:8  |
| <a id="missed"></a> `MISSED`     | `1`   | Missed call.   | enums/Direction.ts:13 |
| <a id="outgoing"></a> `OUTGOING` | `2`   | Outgoing call. | enums/Direction.ts:18 |

---

### DndState

Defined in: enums/DndState.ts:4

Represents do not disturb states.

#### Enumeration Members

| Enumeration Member     | Value | Description | Defined in           |
| ---------------------- | ----- | ----------- | -------------------- |
| <a id="off"></a> `OFF` | `0`   | DND off.    | enums/DndState.ts:8  |
| <a id="on"></a> `ON`   | `1`   | DND on.     | enums/DndState.ts:13 |

---

### EnhancedService

Defined in: enums/pwproxy/EnhancedServices.ts:4

Represents enhanced services that are available for currently logged in user.

#### Enumeration Members

| Enumeration Member                                       | Value            | Description                     | Defined in                           |
| -------------------------------------------------------- | ---------------- | ------------------------------- | ------------------------------------ |
| <a id="call_forward"></a> `CALL_FORWARD`                 | `"call_forward"` | User can use call forwarding.   | enums/pwproxy/EnhancedServices.ts:18 |
| <a id="call_monitor"></a> `CALL_MONITOR`                 | `"call_monitor"` | User can perform call monitor.  | enums/pwproxy/EnhancedServices.ts:43 |
| <a id="call_pickup"></a> `CALL_PICKUP`                   | `"call_pickup"`  | User can perform call pickup.   | enums/pwproxy/EnhancedServices.ts:13 |
| <a id="caller_id"></a> `CALLER_ID`                       | `"callerid"`     | User can set caller id.         | enums/pwproxy/EnhancedServices.ts:48 |
| <a id="dnd"></a> `DND`                                   | `"dnd"`          | User can switch do not disturb. | enums/pwproxy/EnhancedServices.ts:8  |
| <a id="follow_me"></a> `FOLLOW_ME`                       | `"follow_me"`    | User can use follow me.         | enums/pwproxy/EnhancedServices.ts:23 |
| <a id="group_hunt"></a> `GROUP_HUNT`                     | `"group_hunt"`   | User can use group hunt.        | enums/pwproxy/EnhancedServices.ts:28 |
| <a id="pause_call_recording"></a> `PAUSE_CALL_RECORDING` | `"pause_rec"`    | User can pause call recording.  | enums/pwproxy/EnhancedServices.ts:38 |
| <a id="start_call_recording"></a> `START_CALL_RECORDING` | `"inst_rec"`     | User can start call recording.  | enums/pwproxy/EnhancedServices.ts:33 |

---

### ErrorCode

Defined in: enums/fss/ErrorCode.ts:4

Represents Fss error codes

#### Enumeration Members

| Enumeration Member                               | Value | Description         | Defined in                |
| ------------------------------------------------ | ----- | ------------------- | ------------------------- |
| <a id="aborted"></a> `ABORTED`                   | `3`   | Upload aborted.     | enums/fss/ErrorCode.ts:18 |
| <a id="connection_error"></a> `CONNECTION_ERROR` | `1`   | Connection error.   | enums/fss/ErrorCode.ts:8  |
| <a id="read_error"></a> `READ_ERROR`             | `2`   | Reading file error. | enums/fss/ErrorCode.ts:13 |

---

### FssFileType

Defined in: enums/fss/FileType.ts:4

Represents fss file type.

#### Enumeration Members

| Enumeration Member         | Value     | Description      | Defined in               |
| -------------------------- | --------- | ---------------- | ------------------------ |
| <a id="audio"></a> `AUDIO` | `"audio"` | Audio file type. | enums/fss/FileType.ts:13 |
| <a id="gif"></a> `GIF`     | `"gif"`   | GIF file type.   | enums/fss/FileType.ts:23 |
| <a id="image"></a> `IMAGE` | `"image"` | Image file type. | enums/fss/FileType.ts:8  |
| <a id="other"></a> `OTHER` | `"other"` | Other file type. | enums/fss/FileType.ts:38 |
| <a id="pdf"></a> `PDF`     | `"pdf"`   | PDF file type.   | enums/fss/FileType.ts:28 |
| <a id="text"></a> `TEXT`   | `"text"`  | Text file type.  | enums/fss/FileType.ts:33 |
| <a id="video"></a> `VIDEO` | `"video"` | Video file type. | enums/fss/FileType.ts:18 |

---

### MuteAction

Defined in: enums/pwproxy/MuteAction.ts:4

Represent states of call mute action.

#### Enumeration Members

| Enumeration Member           | Value | Description  | Defined in                     |
| ---------------------------- | ----- | ------------ | ------------------------------ |
| <a id="mute"></a> `MUTE`     | `1`   | Unmute call. | enums/pwproxy/MuteAction.ts:13 |
| <a id="unmute"></a> `UNMUTE` | `0`   | Mute call.   | enums/pwproxy/MuteAction.ts:8  |

---

### PhoneCallType

Defined in: enums/PhoneCallType.ts:4

Represents call types.

#### Enumeration Members

| Enumeration Member                       | Value | Description         | Defined in                |
| ---------------------------------------- | ----- | ------------------- | ------------------------- |
| <a id="dynamic_conf"></a> `DYNAMIC_CONF` | `2`   | Dynamic conference. | enums/PhoneCallType.ts:18 |
| <a id="regular"></a> `REGULAR`           | `0`   | Regular call.       | enums/PhoneCallType.ts:8  |
| <a id="static_conf"></a> `STATIC_CONF`   | `1`   | Static conference.  | enums/PhoneCallType.ts:13 |

---

### PwpConnectionState

Defined in: enums/pwproxy/ConnectionState.ts:4

Represents pwproxy connection state.

#### Enumeration Members

| Enumeration Member                       | Value | Description                      | Defined in                          |
| ---------------------------------------- | ----- | -------------------------------- | ----------------------------------- |
| <a id="connected-1"></a> `CONNECTED`     | `2`   | Pwproxy connection connected.    | enums/pwproxy/ConnectionState.ts:18 |
| <a id="connecting"></a> `CONNECTING`     | `1`   | Pwproxy connection connecting.   | enums/pwproxy/ConnectionState.ts:13 |
| <a id="disconnected"></a> `DISCONNECTED` | `0`   | Pwproxy connection disconnected. | enums/pwproxy/ConnectionState.ts:8  |

---

### SipConnectionState

Defined in: enums/sip/SipConnectionState.ts:4

Represents SIP connection state.

#### Enumeration Members

| Enumeration Member                         | Value | Description                  | Defined in                         |
| ------------------------------------------ | ----- | ---------------------------- | ---------------------------------- |
| <a id="connected-2"></a> `CONNECTED`       | `2`   | SIP connection connected.    | enums/sip/SipConnectionState.ts:18 |
| <a id="connecting-1"></a> `CONNECTING`     | `1`   | SIP connection connecting.   | enums/sip/SipConnectionState.ts:13 |
| <a id="disconnected-1"></a> `DISCONNECTED` | `0`   | SIP connection disconnected. | enums/sip/SipConnectionState.ts:8  |

---

### SmsInitState

Defined in: enums/sms/InitState.ts:4

Represent sms initialization state

#### Enumeration Members

| Enumeration Member                               | Value | Description                    | Defined in                |
| ------------------------------------------------ | ----- | ------------------------------ | ------------------------- |
| <a id="init_done"></a> `INIT_DONE`               | `0`   | Initialization completed.      | enums/sms/InitState.ts:8  |
| <a id="init_failed"></a> `INIT_FAILED`           | `3`   | Initialization failed.         | enums/sms/InitState.ts:23 |
| <a id="init_in_progress"></a> `INIT_IN_PROGRESS` | `2`   | Initialization is in progress. | enums/sms/InitState.ts:18 |
| <a id="not_initialized"></a> `NOT_INITIALIZED`   | `1`   | Sms isn't initialized.         | enums/sms/InitState.ts:13 |

---

### SmsMessagesSyncDirection

Defined in: enums/sms/MessageSyncDirection.ts:4

Represents sms messages sync direction.

#### Enumeration Members

| Enumeration Member       | Value    | Description                     | Defined in                           |
| ------------------------ | -------- | ------------------------------- | ------------------------------------ |
| <a id="down"></a> `DOWN` | `"down"` | Syncing down (newer messages).  | enums/sms/MessageSyncDirection.ts:13 |
| <a id="up"></a> `UP`     | `"up"`   | Syncing up (previous messages). | enums/sms/MessageSyncDirection.ts:8  |

---

### SmsMessageStatus

Defined in: enums/sms/MessageStatus.ts:4

Represents sms message status.

#### Enumeration Members

| Enumeration Member                 | Value | Description             | Defined in                    |
| ---------------------------------- | ----- | ----------------------- | ----------------------------- |
| <a id="delivered"></a> `DELIVERED` | `2`   | Message delivered.      | enums/sms/MessageStatus.ts:18 |
| <a id="failed-1"></a> `FAILED`     | `0`   | Message sending failed. | enums/sms/MessageStatus.ts:8  |
| <a id="seen"></a> `SEEN`           | `3`   | Message seen.           | enums/sms/MessageStatus.ts:23 |
| <a id="sent"></a> `SENT`           | `1`   | Message sent.           | enums/sms/MessageStatus.ts:13 |

---

### SmsMessageType

Defined in: enums/sms/MessageType.ts:4

Represents sms message type.

#### Enumeration Members

| Enumeration Member     | Value   | Description | Defined in                  |
| ---------------------- | ------- | ----------- | --------------------------- |
| <a id="mms"></a> `MMS` | `"MMS"` | MMS type.   | enums/sms/MessageType.ts:13 |
| <a id="sms"></a> `SMS` | `"SMS"` | SMS type.   | enums/sms/MessageType.ts:8  |

---

### SmsPermission

Defined in: enums/sms/Permissions.ts:4

Represents sms permissions

#### Enumeration Members

| Enumeration Member                                 | Value | Description                      | Defined in                  |
| -------------------------------------------------- | ----- | -------------------------------- | --------------------------- |
| <a id="disabled"></a> `DISABLED`                   | `0`   | Sms is completely disabled.      | enums/sms/Permissions.ts:8  |
| <a id="enabled"></a> `ENABLED`                     | `2`   | Complete sms enabled.            | enums/sms/Permissions.ts:18 |
| <a id="enabled_read_only"></a> `ENABLED_READ_ONLY` | `1`   | User can only read sms messages. | enums/sms/Permissions.ts:13 |

---

### StatusCode

Defined in: enums/pwproxy/Presence.ts:4

Represents users status codes.

#### Enumeration Members

| Enumeration Member                 | Value | Description                        | Defined in                   |
| ---------------------------------- | ----- | ---------------------------------- | ---------------------------- |
| <a id="available"></a> `AVAILABLE` | `0`   | User is available.                 | enums/pwproxy/Presence.ts:8  |
| <a id="away-1"></a> `AWAY`         | `3`   | User is away.                      | enums/pwproxy/Presence.ts:23 |
| <a id="busy"></a> `BUSY`           | `1`   | User is busy.                      | enums/pwproxy/Presence.ts:13 |
| <a id="dnd-1"></a> `DND`           | `2`   | User has do not disturb turned on. | enums/pwproxy/Presence.ts:18 |

---

### StatusIcon

Defined in: enums/pwproxy/Presence.ts:29

Represents users status icons.

#### Enumeration Members

| Enumeration Member                   | Value | Description                         | Defined in                   |
| ------------------------------------ | ----- | ----------------------------------- | ---------------------------- |
| <a id="available-1"></a> `AVAILABLE` | `0`   | User available staus icon.          | enums/pwproxy/Presence.ts:33 |
| <a id="away-2"></a> `AWAY`           | `3`   | User away staus icon.               | enums/pwproxy/Presence.ts:48 |
| <a id="busy-1"></a> `BUSY`           | `1`   | User busy staus icon.               | enums/pwproxy/Presence.ts:38 |
| <a id="dnd-2"></a> `DND`             | `2`   | User has do not disturb staus icon. | enums/pwproxy/Presence.ts:43 |
| <a id="offline"></a> `OFFLINE`       | `4`   | User offline staus icon.            | enums/pwproxy/Presence.ts:53 |
| <a id="on_call"></a> `ON_CALL`       | `5`   | User on call staus icon.            | enums/pwproxy/Presence.ts:58 |

---

### SystemFeature

Defined in: enums/SystemFeature.ts:4

Represents available system features.

#### Enumeration Members

| Enumeration Member                                                       | Value                     | Description                                                                        | Defined in                |
| ------------------------------------------------------------------------ | ------------------------- | ---------------------------------------------------------------------------------- | ------------------------- |
| <a id="allow_setting_mobile_numbers"></a> `ALLOW_SETTING_MOBILE_NUMBERS` | `"MN_ALLOW_E164"`         | Support for allowing '+' when setting mobile numbers via BicomSDK.setMobilePhones. | enums/SystemFeature.ts:23 |
| <a id="block_caller_id"></a> `BLOCK_CALLER_ID`                           | `"AC_BLOCK_CID"`          | Block caller id support. Users can make anonymous callls.                          | enums/SystemFeature.ts:8  |
| <a id="call_forwarding"></a> `CALL_FORWARDING`                           | `"AC_CF"`                 | Call forwarding support.                                                           | enums/SystemFeature.ts:13 |
| <a id="call_history_sync"></a> `CALL_HISTORY_SYNC`                       | `"PWP_CALL_HISTORY_SYNC"` | Support for call history syncing.                                                  | enums/SystemFeature.ts:33 |
| <a id="fax_callerid_support"></a> `FAX_CALLERID_SUPPORT`                 | `"CMD_FAX_CALLERIDS_V2"`  | Suppport for new fax caller ids.                                                   | enums/SystemFeature.ts:43 |
| <a id="fax_history"></a> `FAX_HISTORY`                                   | `"FAX_REPORT"`            | Fax history support.                                                               | enums/SystemFeature.ts:18 |
| <a id="mms_support"></a> `MMS_SUPPORT`                                   | `"PWP_MMS"`               | Support for sending MMS.                                                           | enums/SystemFeature.ts:38 |
| <a id="set_specific_device_support"></a> `SET_SPECIFIC_DEVICE_SUPPORT`   | `"GLOCOM_DEVICE_SWITCH"`  | Support for setting specific device when using switch device.                      | enums/SystemFeature.ts:28 |

---

### VoicemailFolder

Defined in: enums/pwproxy/Voicemail.ts:4

Represents voicemail folder.

#### Enumeration Members

| Enumeration Member     | Value   | Description | Defined in                    |
| ---------------------- | ------- | ----------- | ----------------------------- |
| <a id="new"></a> `NEW` | `"new"` | New folder. | enums/pwproxy/Voicemail.ts:8  |
| <a id="old"></a> `OLD` | `"old"` | Old folder. | enums/pwproxy/Voicemail.ts:13 |

## Variables

### SdkConnectionsEvents

```ts
const SdkConnectionsEvents: {
  PWP_SERVICE_CONNECTION_STATE_CHANGED: string;
  SIP_SERVICE_CONNECTION_STATE_CHANGED: string;
  SMS_INIT_STATE_CHANGED: string;
};
```

Defined in: enums/SdkEvents.ts:102

SDK events related to connection state changes for various services.

#### Type declaration

| Name                                                                                     | Type     | Default value                           | Description                                           | Defined in             |
| ---------------------------------------------------------------------------------------- | -------- | --------------------------------------- | ----------------------------------------------------- | ---------------------- |
| <a id="pwp_service_connection_state_changed"></a> `PWP_SERVICE_CONNECTION_STATE_CHANGED` | `string` | `'pwp-service-conection-state-changed'` | Emitted when the PWP service connection state changes | enums/SdkEvents.ts:104 |
| <a id="sip_service_connection_state_changed"></a> `SIP_SERVICE_CONNECTION_STATE_CHANGED` | `string` | `'sip-service-conection-state-changed'` | Emitted when the SIP service connection state changes | enums/SdkEvents.ts:107 |
| <a id="sms_init_state_changed"></a> `SMS_INIT_STATE_CHANGED`                             | `string` | `'sms-init-state-changed'`              | Emmited when sms initialization state changes         | enums/SdkEvents.ts:110 |

---

### SdkDataUpdatedEvents

```ts
const SdkDataUpdatedEvents: {
  ADDITIONAL_OPTIONS_UPDATED: string;
  ARCHIVED_USERS_UPDATED: string;
  ASYNC_REQUESTS_EVENT: string;
  AUTO_ANSWER_CALL: string;
  AVAILABLE_PRESENCE_STATUSES_UPDATED: string;
  BLOCK_CALLER_ID_UPDATED: string;
  CALL_HISTORY_CLEARED: string;
  CALL_HISTORY_MISSED_CALLS_COUNT: string;
  CALL_HISTORY_NEW_ITEM: string;
  CALL_LIST_UPDATED: string;
  CONFERENCES_LIST_UPDATED: string;
  CONFIG_ITEMS_UPDATED: string;
  CURRENT_USER_PRESENCE_EXPIRY_UPDATED: string;
  DASHBOARD_UPDATED: string;
  DEPARTMENTS_UPDATED: string;
  GLOCOM_SIP_PROXY_UPDATED: string;
  MOBILE_PHONES_LIST_UPDATED: string;
  PARKED_CALLS_LIST_UPDATED: string;
  PARKING_LOTS_UPDATED: string;
  PHONE_DND_UPDATED: string;
  PROFILE_INFO_UPDATED: string;
  SIP_CONFIG_UPDATED: string;
  SMS_MESSAGES_DELETED: string;
  SMS_MESSAGES_UPDATED: string;
  SMS_SESSIONS_DELETED: string;
  SMS_SESSIONS_UPDATED: string;
  STATIC_CONFERENCES_LIST_UPDATED: string;
  USERS_PRESENCE_UPDATED: string;
  USERS_UPDATED: string;
  USERS_WITH_PRESENCE_UPDATED: string;
  VOICEMAIL_LIST_UPDATED: string;
};
```

Defined in: enums/SdkEvents.ts:4

SDK events related to data updates within the application.

#### Type declaration

| Name                                                                                     | Type     | Default value                            | Description                                                         | Defined in            |
| ---------------------------------------------------------------------------------------- | -------- | ---------------------------------------- | ------------------------------------------------------------------- | --------------------- |
| <a id="additional_options_updated"></a> `ADDITIONAL_OPTIONS_UPDATED`                     | `string` | `'additional-options-updated'`           | Emitted when additional call or UI options are updated              | enums/SdkEvents.ts:42 |
| <a id="archived_users_updated"></a> `ARCHIVED_USERS_UPDATED`                             | `string` | `'archived-users-updated'`               | Emitted when the list of archived users is updated                  | enums/SdkEvents.ts:66 |
| <a id="async_requests_event"></a> `ASYNC_REQUESTS_EVENT`                                 | `string` | `'async-request-event'`                  | Emitted when an asynchronous request event occurs                   | enums/SdkEvents.ts:27 |
| <a id="auto_answer_call"></a> `AUTO_ANSWER_CALL`                                         | `string` | `'auto-answer-call'`                     | Emitted to trigger auto-answering of an incoming call               | enums/SdkEvents.ts:15 |
| <a id="available_presence_statuses_updated"></a> `AVAILABLE_PRESENCE_STATUSES_UPDATED`   | `string` | `'available-presence-statuses-updated'`  | Emitted when the list of available presence statuses changes        | enums/SdkEvents.ts:57 |
| <a id="block_caller_id_updated"></a> `BLOCK_CALLER_ID_UPDATED`                           | `string` | `'block-caller-id-updated'`              | Emitted when the block caller ID setting is updated                 | enums/SdkEvents.ts:72 |
| <a id="call_history_cleared"></a> `CALL_HISTORY_CLEARED`                                 | `string` | `'call-history-cleared'`                 | Emitted when the call history is cleared                            | enums/SdkEvents.ts:75 |
| <a id="call_history_missed_calls_count"></a> `CALL_HISTORY_MISSED_CALLS_COUNT`           | `string` | `'call-history-missed-calls-count'`      | Emitted when the count of missed calls in history changes           | enums/SdkEvents.ts:81 |
| <a id="call_history_new_item"></a> `CALL_HISTORY_NEW_ITEM`                               | `string` | `'call-history-new-item'`                | Emitted when a new item is added to the call history                | enums/SdkEvents.ts:78 |
| <a id="call_list_updated"></a> `CALL_LIST_UPDATED`                                       | `string` | `'call-list-updated'`                    | Emitted when the call list has been updated                         | enums/SdkEvents.ts:6  |
| <a id="conferences_list_updated"></a> `CONFERENCES_LIST_UPDATED`                         | `string` | `'conferences-list-updated'`             | Emitted when the conferences list has been updated                  | enums/SdkEvents.ts:9  |
| <a id="config_items_updated"></a> `CONFIG_ITEMS_UPDATED`                                 | `string` | `'config-items-updated'`                 | Emitted when configuration items are updated                        | enums/SdkEvents.ts:33 |
| <a id="current_user_presence_expiry_updated"></a> `CURRENT_USER_PRESENCE_EXPIRY_UPDATED` | `string` | `'current-user-presence-expiry-updated'` | Emitted when the expiry time of the current user’s presence changes | enums/SdkEvents.ts:60 |
| <a id="dashboard_updated"></a> `DASHBOARD_UPDATED`                                       | `string` | `'dashboard_updated'`                    | -                                                                   | enums/SdkEvents.ts:84 |
| <a id="departments_updated"></a> `DEPARTMENTS_UPDATED`                                   | `string` | `'departments-updated'`                  | Emitted when department-related data is updated                     | enums/SdkEvents.ts:51 |
| <a id="glocom_sip_proxy_updated"></a> `GLOCOM_SIP_PROXY_UPDATED`                         | `string` | `'glocom-sip-proxy-updated'`             | Emitted when Glocom SIP proxy settings are updated                  | enums/SdkEvents.ts:45 |
| <a id="mobile_phones_list_updated"></a> `MOBILE_PHONES_LIST_UPDATED`                     | `string` | `'mobile-phones-list-updated'`           | Emitted when the list of mobile phones is updated                   | enums/SdkEvents.ts:24 |
| <a id="parked_calls_list_updated"></a> `PARKED_CALLS_LIST_UPDATED`                       | `string` | `'parked-calls-list-updated'`            | Emitted when the list of parked calls is updated                    | enums/SdkEvents.ts:21 |
| <a id="parking_lots_updated"></a> `PARKING_LOTS_UPDATED`                                 | `string` | `'parking-lots-updated'`                 | Emitted when parking lot information is updated                     | enums/SdkEvents.ts:36 |
| <a id="phone_dnd_updated"></a> `PHONE_DND_UPDATED`                                       | `string` | `'phone-dnd-updated'`                    | Emitted when the phone's Do Not Disturb (DND) setting changes       | enums/SdkEvents.ts:30 |
| <a id="profile_info_updated"></a> `PROFILE_INFO_UPDATED`                                 | `string` | `'profile-info-updated'`                 | Emitted when the user profile information is updated                | enums/SdkEvents.ts:48 |
| <a id="sip_config_updated"></a> `SIP_CONFIG_UPDATED`                                     | `string` | `'sip-config-updated'`                   | Emitted when SIP configuration changes are detected                 | enums/SdkEvents.ts:39 |
| <a id="sms_messages_deleted"></a> `SMS_MESSAGES_DELETED`                                 | `string` | `'sms-messages-deleted'`                 | Emmited when sms messages are deleted                               | enums/SdkEvents.ts:93 |
| <a id="sms_messages_updated"></a> `SMS_MESSAGES_UPDATED`                                 | `string` | `'sms-messages-updated'`                 | Emmited when sms messages are updated                               | enums/SdkEvents.ts:96 |
| <a id="sms_sessions_deleted"></a> `SMS_SESSIONS_DELETED`                                 | `string` | `'sms-sessions-deleted'`                 | Emmited when sms sessions are deleted                               | enums/SdkEvents.ts:87 |
| <a id="sms_sessions_updated"></a> `SMS_SESSIONS_UPDATED`                                 | `string` | `'sms-sessions-updated'`                 | Emmited when sms sessions are updated                               | enums/SdkEvents.ts:90 |
| <a id="static_conferences_list_updated"></a> `STATIC_CONFERENCES_LIST_UPDATED`           | `string` | `'static-conferences-list-updated'`      | Emitted when the list of static conferences is updated              | enums/SdkEvents.ts:12 |
| <a id="users_presence_updated"></a> `USERS_PRESENCE_UPDATED`                             | `string` | `'presence-updated'`                     | Emitted when the presence of extensions is updated                  | enums/SdkEvents.ts:54 |
| <a id="users_updated"></a> `USERS_UPDATED`                                               | `string` | `'users-updated'`                        | Emitted when the list of users is updated                           | enums/SdkEvents.ts:63 |
| <a id="users_with_presence_updated"></a> `USERS_WITH_PRESENCE_UPDATED`                   | `string` | `'users-with-presence-updated'`          | Emitted when extensions along with their presence info are updated  | enums/SdkEvents.ts:69 |
| <a id="voicemail_list_updated"></a> `VOICEMAIL_LIST_UPDATED`                             | `string` | `'voicemail-list-updated'`               | Emitted when the voicemail list has been updated                    | enums/SdkEvents.ts:18 |

---

### SIPSessionState

```ts
const SIPSessionState: {
  Constructed: string;
  Established: string;
  Establishing: string;
  Initial: string;
  NotPresentOnDevice: string;
  Terminated: string;
  Terminating: string;
};
```

Defined in: enums/sip/SIPSessionState.ts:4

Represents the various states of a SIP session lifecycle.

#### Type declaration

| Name                                                 | Type     | Default value          | Description                                                                             | Defined in                      |
| ---------------------------------------------------- | -------- | ---------------------- | --------------------------------------------------------------------------------------- | ------------------------------- |
| <a id="constructed"></a> `Constructed`               | `string` | `'Constructed'`        | Session object has been created but not yet initialized                                 | enums/sip/SIPSessionState.ts:6  |
| <a id="established"></a> `Established`               | `string` | `'Established'`        | The session is fully established and active                                             | enums/sip/SIPSessionState.ts:15 |
| <a id="establishing"></a> `Establishing`             | `string` | `'Establishing'`       | Session is being established                                                            | enums/sip/SIPSessionState.ts:12 |
| <a id="initial"></a> `Initial`                       | `string` | `'Initial'`            | Session has been initialized but not established                                        | enums/sip/SIPSessionState.ts:9  |
| <a id="notpresentondevice"></a> `NotPresentOnDevice` | `string` | `'NotPresentOnDevice'` | The session is not present on the current device (e.g., transferred or ended elsewhere) | enums/sip/SIPSessionState.ts:24 |
| <a id="terminated"></a> `Terminated`                 | `string` | `'Terminated'`         | The session has been terminated and is no longer active                                 | enums/sip/SIPSessionState.ts:21 |
| <a id="terminating"></a> `Terminating`               | `string` | `'Terminating'`        | The session is in the process of being terminated                                       | enums/sip/SIPSessionState.ts:18 |

---

### SmsEvents

```ts
const SmsEvents: {
  SMS_MESSAGE_SENT: string;
  SMS_MESSAGE_STATUS_CHANGED: string;
  SMS_MESSAGES_UPDATED: string;
};
```

Defined in: enums/SdkEvents.ts:116

SMS releated events.

#### Type declaration

| Name                                                                 | Type     | Default value                  | Description                                  | Defined in             |
| -------------------------------------------------------------------- | -------- | ------------------------------ | -------------------------------------------- | ---------------------- |
| <a id="sms_message_sent"></a> `SMS_MESSAGE_SENT`                     | `string` | `'sms-message-sent'`           | Emmited when session has new message sent    | enums/SdkEvents.ts:118 |
| <a id="sms_message_status_changed"></a> `SMS_MESSAGE_STATUS_CHANGED` | `string` | `'sms-message-status-changed'` | Emmited when session messages status changes | enums/SdkEvents.ts:122 |
| <a id="sms_messages_updated-1"></a> `SMS_MESSAGES_UPDATED`           | `string` | `'sms-messages-updated'`       | Emmited when session has updated messages    | enums/SdkEvents.ts:120 |

# Interfaces

<a name="interfacesbicomsdkmd"></a>

[**@bicomsystems/bicom-sdk**](#readmemd)

---

[@bicomsystems/bicom-sdk](#readmemd) / interfaces/BicomSDK

### Interfaces

#### BicomSDK

Defined in: interfaces/BicomSDK.ts:27

##### Accessors

###### emitter

####### Get Signature

```ts
get emitter(): EventEmitter;
```

Defined in: interfaces/BicomSDK.ts:179

Returns an event emitter instance for this Bicom SDK, providing access to its connection events and other relevant signals.

####### Returns

`EventEmitter`

###### profileInfo

####### Get Signature

```ts
get profileInfo(): ProfileInfo;
```

Defined in: interfaces/BicomSDK.ts:274

Returns profile info created from login response

####### Returns

[`ProfileInfo`](#profileinfo)

###### pwpServiceConnectionState

####### Get Signature

```ts
get pwpServiceConnectionState(): PwpServiceConnectionState;
```

Defined in: interfaces/BicomSDK.ts:167

Gets the current sdk service component connection state of the Bicom SDK.

####### Returns

[`PwpServiceConnectionState`](#pwpserviceconnectionstate)

The current sdk service component connection state of the Bicom SDK.

###### sipServiceConnectionState

####### Get Signature

```ts
get sipServiceConnectionState(): SipServiceConnectionState;
```

Defined in: interfaces/BicomSDK.ts:174

Gets the current sip service component connection state of the Bicom SDK.

####### Returns

[`SipServiceConnectionState`](#sipserviceconnectionstate)

The current sip service component connection state of the Bicom SDK.

##### Methods

###### addIntoCall()

```ts
addIntoCall(
   callId,
   calls,
   numbers): void;
```

Defined in: interfaces/BicomSDK.ts:269

Adds calls and numbers into call

####### Parameters

| Parameter | Type       | Description         |
| --------- | ---------- | ------------------- |
| `callId`  | `string`   | desired call callId |
| `calls`   | `string`[] |                     |
| `numbers` | `string`[] |                     |

####### Returns

`void`

###### cancelSupervisedTransfer()

```ts
cancelSupervisedTransfer(callId): void;
```

Defined in: interfaces/BicomSDK.ts:132

Cancels supervised transfer for call

####### Parameters

| Parameter | Type     | Description                          |
| --------- | -------- | ------------------------------------ |
| `callId`  | `string` | The ID of the call to send transfer. |

####### Returns

`void`

####### Throws

If the callId or digit is not provided.

####### Throws

If the SDK is not connected before attempting to send DTMF.

####### Throws

If call to transfer is not found

###### changePresenceStatus()

```ts
changePresenceStatus(
   statusCode,
   expiration?,
statusMessage?): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:402

Change presence status of currently logged in user

####### Parameters

| Parameter        | Type                        | Description                                                                                                           |
| ---------------- | --------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `statusCode`     | [`StatusCode`](#statuscode) | status code to change status to                                                                                       |
| `expiration?`    | `number`                    | optional status expiration in minutes (by default status expiration is set to 0 which effectively means indefinitely) |
| `statusMessage?` | `string`                    | optional status message                                                                                               |

####### Returns

`Promise`\<`void`\>

###### clearCallHistory()

```ts
clearCallHistory(): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:444

Clears call history

####### Returns

`Promise`\<`void`\>

###### completeSupervisedTransfer()

```ts
completeSupervisedTransfer(callId): void;
```

Defined in: interfaces/BicomSDK.ts:123

Completes supervised transfer for call

####### Parameters

| Parameter | Type     | Description                          |
| --------- | -------- | ------------------------------------ |
| `callId`  | `string` | The ID of the call to send transfer. |

####### Returns

`void`

####### Throws

If the callId or digit is not provided.

####### Throws

If the SDK is not connected before attempting to send DTMF.

####### Throws

If call to transfer is not found

###### connect()

```ts
connect(
   email,
   password,
   host,
   deviceUid?): void;
```

Defined in: interfaces/BicomSDK.ts:37

Establishes a connection to the PBX server using the provided authentication data.

####### Parameters

| Parameter    | Type     | Description                               |
| ------------ | -------- | ----------------------------------------- |
| `email`      | `string` | {string} The username for authentication. |
| `password`   | `string` | {string} The password for authentication. |
| `host`       | `string` | {string} The URL of the PBX server.       |
| `deviceUid?` | `string` | -                                         |

####### Returns

`void`

####### Throws

If authentication data is not provided.

####### Throws

If authentication data has not been set before attempting to connect.

###### connectSkipSIP()

```ts
connectSkipSIP(
   email,
   password,
   host,
   deviceUid?): void;
```

Defined in: interfaces/BicomSDK.ts:48

Only establishes a connection to the PBX server using the provided authentication data, and skips connect to sip service.

####### Parameters

| Parameter    | Type     | Description                               |
| ------------ | -------- | ----------------------------------------- |
| `email`      | `string` | {string} The username for authentication. |
| `password`   | `string` | {string} The password for authentication. |
| `host`       | `string` | {string} The URL of the PBX server.       |
| `deviceUid?` | `string` | -                                         |

####### Returns

`void`

####### Throws

If authentication data is not provided.

####### Throws

If authentication data has not been set before attempting to connect.

###### deleteVoicemail()

```ts
deleteVoicemail(voicemailFileNames, location): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:289

Deletes voicemails

####### Parameters

| Parameter            | Type                                  | Description                    |
| -------------------- | ------------------------------------- | ------------------------------ |
| `voicemailFileNames` | `string`[]                            | voicemail file names to delete |
| `location`           | [`VoicemailFolder`](#voicemailfolder) | location folder                |

####### Returns

`Promise`\<`void`\>

###### disconnect()

```ts
disconnect(): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:56

Disconnects the SDK from the PBX server.

####### Returns

`Promise`\<`void`\>

A promise that resolves when the disconnection is complete.

####### Throws

If already disconnected.

###### downloadAvatar()

```ts
downloadAvatar(avatar): Promise<string>;
```

Defined in: interfaces/BicomSDK.ts:393

Download avatar for given avatar file name.
Returns URL of downloaded avatar.

####### Parameters

| Parameter | Type     | Description      |
| --------- | -------- | ---------------- |
| `avatar`  | `string` | avatar file name |

####### Returns

`Promise`\<`string`\>

###### downloadVoicemail()

```ts
downloadVoicemail(voicemailFileName, location): Promise<VoicemailDownload>;
```

Defined in: interfaces/BicomSDK.ts:297

Returns base64 voicemail file content

####### Parameters

| Parameter           | Type                                  | Description         |
| ------------------- | ------------------------------------- | ------------------- |
| `voicemailFileName` | `string`                              | voicemail file name |
| `location`          | [`VoicemailFolder`](#voicemailfolder) | voicemail location  |

####### Returns

`Promise`\<[`VoicemailDownload`](#voicemaildownload)\>

###### fetchCallHistory()

```ts
fetchCallHistory(lastFetchedTimestamp, callHistoryLimit?): Promise<CallHistory>;
```

Defined in: interfaces/BicomSDK.ts:439

Fetches call history items.

####### Parameters

| Parameter              | Type     | Description                                                                                                                                                                                                        |
| ---------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `lastFetchedTimestamp` | `number` | timestamp of last fetched call history item. If we provide 0 all call history items will be fetched. It is advised to store call history and avoid providing 0 as timestamp since it will hit service performance. |
| `callHistoryLimit?`    | `number` | number of call history items to be fetched. If we don't provide this parameter it will use the default value.                                                                                                      |

####### Returns

`Promise`\<[`CallHistory`](#callhistory)\>

###### fetchSmsSessionsWithMessageViaSnapshot()

```ts
fetchSmsSessionsWithMessageViaSnapshot(): Promise<SmsSyncConversationsAndMessages>;
```

Defined in: interfaces/BicomSDK.ts:472

Syncing messages via file.
Using this action when app hasn't been synced for more than 7 days will reduce load on sms service since it will retrieve all sessions and messages via snapshot that is disk cached every 7 days.

####### Returns

`Promise`\<[`SmsSyncConversationsAndMessages`](#smssyncconversationsandmessages)\>

###### getActiveCalls()

```ts
getActiveCalls(): {
  key: string;
  value: SipCallManager;
}[];
```

Defined in: interfaces/BicomSDK.ts:185

Get array of active calls

####### Returns

\{
`key`: `string`;
`value`: `SipCallManager`;
\}[]

###### getAdditionalOptions()

```ts
getAdditionalOptions(): AdditionalOptions;
```

Defined in: interfaces/BicomSDK.ts:365

Returns additional options

####### Returns

[`AdditionalOptions`](#additionaloptions)

###### getArchivedUsers()

```ts
getArchivedUsers(): User[];
```

Defined in: interfaces/BicomSDK.ts:385

Returns list of archived users

####### Returns

[`User`](#user)[]

###### getAvailablePresenceStatuses()

```ts
getAvailablePresenceStatuses(): AvailablePresenceStatus[];
```

Defined in: interfaces/BicomSDK.ts:414

Returns all available presence statuses

####### Returns

[`AvailablePresenceStatus`](#availablepresencestatus)[]

###### getBlockCallerId()

```ts
getBlockCallerId(): BlockCallerId;
```

Defined in: interfaces/BicomSDK.ts:419

Returns block caller id status for currently logged in user

####### Returns

[`BlockCallerId`](#blockcallerid)

###### getCallMonitoringPrefixNumber()

```ts
getCallMonitoringPrefixNumber(): string;
```

Defined in: interfaces/BicomSDK.ts:431

Returns call monitoring prefix number

####### Returns

`string`

###### getConferences()

```ts
getConferences(): Conference[];
```

Defined in: interfaces/BicomSDK.ts:202

Returns list of current dynamic conferences

####### Returns

[`Conference`](#conference-1)[]

###### getDepartments()

```ts
getDepartments(): string[];
```

Defined in: interfaces/BicomSDK.ts:370

Returns list of departments

####### Returns

`string`[]

###### getEnabledServices()

```ts
getEnabledServices(): string[];
```

Defined in: interfaces/BicomSDK.ts:190

Returns array of enabled enhanced services

####### Returns

`string`[]

###### getFileSharing()

```ts
getFileSharing(): FileSharing;
```

Defined in: interfaces/BicomSDK.ts:457

Returns file sharing instance. Used for uploading and downloading files.

####### Returns

`FileSharing`

###### getMobilePhones()

```ts
getMobilePhones(): MobilePhone[];
```

Defined in: interfaces/BicomSDK.ts:311

####### Returns

[`MobilePhone`](#mobilephone)[]

Returns list of mobile phones for logged in user

###### getParkingLot()

```ts
getParkingLot(ext): ParkingLot;
```

Defined in: interfaces/BicomSDK.ts:355

Returns parking lot for given ext

####### Parameters

| Parameter | Type     | Description        |
| --------- | -------- | ------------------ |
| `ext`     | `string` | ext of parking lot |

####### Returns

[`ParkingLot`](#parkinglot)

###### getParkingLots()

```ts
getParkingLots(): ParkingLot[];
```

Defined in: interfaces/BicomSDK.ts:349

Returns list of parking lots

####### Returns

[`ParkingLot`](#parkinglot)[]

###### getPwpConfigItem()

```ts
getPwpConfigItem(name): PwpConfigItem;
```

Defined in: interfaces/BicomSDK.ts:344

Returns config item for given config item name

####### Parameters

| Parameter | Type     | Description      |
| --------- | -------- | ---------------- |
| `name`    | `string` | config item name |

####### Returns

[`PwpConfigItem`](#pwpconfigitem)

###### getPwpConfigItems()

```ts
getPwpConfigItems(): PwpConfigItem[];
```

Defined in: interfaces/BicomSDK.ts:338

Returns list of config items

####### Returns

[`PwpConfigItem`](#pwpconfigitem)[]

###### getSipConfig()

```ts
getSipConfig(): SipConfig;
```

Defined in: interfaces/BicomSDK.ts:360

Returns sip config

####### Returns

[`SipConfig`](#sipconfig-1)

###### getStaticConferences()

```ts
getStaticConferences(): StaticConferenceInfo[];
```

Defined in: interfaces/BicomSDK.ts:207

Returns list of static conferences synced last time sdk connected

####### Returns

[`StaticConferenceInfo`](#staticconferenceinfo)[]

###### getUsers()

```ts
getUsers(): User[];
```

Defined in: interfaces/BicomSDK.ts:375

Returns list of users

####### Returns

[`User`](#user)[]

###### getUsersWithPresence()

```ts
getUsersWithPresence(): UserWithPresence[];
```

Defined in: interfaces/BicomSDK.ts:380

Returns list of users with presence

####### Returns

[`UserWithPresence`](#userwithpresence)[]

###### hangup()

```ts
hangup(callId): void;
```

Defined in: interfaces/BicomSDK.ts:139

Hangs up the specified call.

####### Parameters

| Parameter | Type     | Description                    |
| --------- | -------- | ------------------------------ |
| `callId`  | `string` | The ID of the call to hang up. |

####### Returns

`void`

###### initializeSms()

```ts
initializeSms(
   storedSessions,
   storedMessages,
   syncTimestamp): any;
```

Defined in: interfaces/BicomSDK.ts:466

Initialize sms

####### Parameters

| Parameter        | Type                                  | Description                         |
| ---------------- | ------------------------------------- | ----------------------------------- |
| `storedSessions` | [`SmsSessionInfo`](#smssessioninfo)[] | stored sessinos.                    |
| `storedMessages` | [`SmsMessage`](#smsmessage)[]         | stored messages.                    |
| `syncTimestamp`  | `number`                              | timestamp when sms was last synced. |

####### Returns

`any`

###### isServiceEnabled()

```ts
isServiceEnabled(service): boolean;
```

Defined in: interfaces/BicomSDK.ts:197

Returns true if given service is enabled, false otherwise

####### Parameters

| Parameter | Type                                  | Description |
| --------- | ------------------------------------- | ----------- |
| `service` | [`EnhancedService`](#enhancedservice) |             |

####### Returns

`boolean`

###### joinDynamicConference()

```ts
joinDynamicConference(
   conferenceId,
   fromNumber,
   device,
numbers): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:236

Joins dynamic conference

####### Parameters

| Parameter      | Type                | Description                                      |
| -------------- | ------------------- | ------------------------------------------------ |
| `conferenceId` | `string`            | Conference id to join.                           |
| `fromNumber`   | `string`            | Set if starting conference from mobile phone     |
| `device`       | [`Device`](#device) | Device from which we want to join the conference |
| `numbers`      | `string`[]          | List of numbers to invite into the conference    |

####### Returns

`Promise`\<`void`\>

###### kickParticipantFromConference()

```ts
kickParticipantFromConference(conferenceId, participantUid): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:244

Kicks participant from conference

####### Parameters

| Parameter        | Type     | Description |
| ---------------- | -------- | ----------- |
| `conferenceId`   | `string` |             |
| `participantUid` | `string` |             |

####### Returns

`Promise`\<`void`\>

###### makeCall()

```ts
makeCall(number, audioElement?): void;
```

Defined in: interfaces/BicomSDK.ts:66

Establishes a call to the specified number using the connected PBX server.

####### Parameters

| Parameter       | Type               | Description                                                                                                    |
| --------------- | ------------------ | -------------------------------------------------------------------------------------------------------------- |
| `number`        | `string`           | The phone number of the destination party.                                                                     |
| `audioElement?` | `HTMLAudioElement` | An optional HTMLAudioElement to play during the call. If provided, the SDK will use this element for playback. |

####### Returns

`void`

####### Throws

If the SDK is not connected before attempting to make a call.

###### makeCallWithCallback()

```ts
makeCallWithCallback(fromNumber, destinationNumber): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:326

Makes a call to destination number using from number as callback number

####### Parameters

| Parameter           | Type     | Description              |
| ------------------- | -------- | ------------------------ |
| `fromNumber`        | `string` | number used for callback |
| `destinationNumber` | `string` | number to call           |

####### Returns

`Promise`\<`void`\>

###### moveVoicemail()

```ts
moveVoicemail(
   voicemailFileNames,
   location,
destination): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:282

Moves voicemails from location folder to destination folder

####### Parameters

| Parameter            | Type                                  | Description                   |
| -------------------- | ------------------------------------- | ----------------------------- |
| `voicemailFileNames` | `string`[]                            | voiceimail file names to move |
| `location`           | [`VoicemailFolder`](#voicemailfolder) | location folder               |
| `destination`        | [`VoicemailFolder`](#voicemailfolder) | destinatino folder            |

####### Returns

`Promise`\<`void`\>

###### muteCall()

```ts
muteCall(callId): void;
```

Defined in: interfaces/BicomSDK.ts:75

Mutes the specified call.

####### Parameters

| Parameter | Type     | Description                 |
| --------- | -------- | --------------------------- |
| `callId`  | `string` | The ID of the call to mute. |

####### Returns

`void`

####### Throws

If the SDK is not connected before attempting to mute a call.

####### Throws

If the callId is not provided.

###### muteConferenceParticipant()

```ts
muteConferenceParticipant(conferenceId, participantUid): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:252

Mutes particpiant in conference

####### Parameters

| Parameter        | Type     | Description |
| ---------------- | -------- | ----------- |
| `conferenceId`   | `string` |             |
| `participantUid` | `string` |             |

####### Returns

`Promise`\<`void`\>

###### parkCall()

```ts
parkCall(
   callId,
   parkinglot?,
   tenantCode?): void;
```

Defined in: interfaces/BicomSDK.ts:306

Parks call at given parking lot

####### Parameters

| Parameter     | Type     | Description                                                                   |
| ------------- | -------- | ----------------------------------------------------------------------------- |
| `callId`      | `string` | callId of a call to park                                                      |
| `parkinglot?` | `string` | parking lot number for a call to park. Leave empty to use default parking lot |
| `tenantCode?` | `string` | tenant code of parking lot. Leave empty if system is single tenant            |

####### Returns

`void`

###### pauseCallRecording()

```ts
pauseCallRecording(callId): void;
```

Defined in: interfaces/BicomSDK.ts:160

Pauses call recording for call with given callId

####### Parameters

| Parameter | Type     | Description |
| --------- | -------- | ----------- |
| `callId`  | `string` |             |

####### Returns

`void`

###### sendDTMF()

```ts
sendDTMF(callId, digit): void;
```

Defined in: interfaces/BicomSDK.ts:94

Sends DTMF (Dual-Tone Multi-Frequency) tones during a call.

####### Parameters

| Parameter | Type     | Description                                                                                                                 |
| --------- | -------- | --------------------------------------------------------------------------------------------------------------------------- |
| `callId`  | `string` | The ID of the call to send DTMF.                                                                                            |
| `digit`   | `string` | The DTMF tone to send. Supported tones are '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '\*', '#', 'A', 'B', 'C', 'D'. |

####### Returns

`void`

####### Throws

If the callId or digit is not provided.

####### Throws

If the SDK is not connected before attempting to send DTMF.

####### Throws

If call to send dtmf to is not found

###### setBlockCallerId()

```ts
setBlockCallerId(blockCallerId): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:426

Sets block caller id state for currently logged in user

####### Parameters

| Parameter       | Type                              | Description           |
| --------------- | --------------------------------- | --------------------- |
| `blockCallerId` | [`BlockCallerId`](#blockcallerid) | block caller id state |

####### Returns

`Promise`\<`void`\>

###### setDesktopAwayStatus()

```ts
setDesktopAwayStatus(desktopAway): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:409

Set desktop away status

####### Parameters

| Parameter     | Type                          | Description |
| ------------- | ----------------------------- | ----------- |
| `desktopAway` | [`DesktopAway`](#desktopaway) |             |

####### Returns

`Promise`\<`void`\>

###### setMobilePhones()

```ts
setMobilePhones(mobilePhones): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:318

Sets mobile phones

####### Parameters

| Parameter      | Type                            | Description               |
| -------------- | ------------------------------- | ------------------------- |
| `mobilePhones` | [`MobilePhone`](#mobilephone)[] | list of all mobile phones |

####### Returns

`Promise`\<`void`\>

###### setPhoneDnd()

```ts
setPhoneDnd(phoneDnd): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:333

Enable/disable phone DND for current logged in user.

####### Parameters

| Parameter  | Type                    | Description                               |
| ---------- | ----------------------- | ----------------------------------------- |
| `phoneDnd` | [`DndState`](#dndstate) | Dnd state to switch to for logged in user |

####### Returns

`Promise`\<`void`\>

###### smsSession()

```ts
smsSession(number): Promise<DefaultSmsSessionWrapper>;
```

Defined in: interfaces/BicomSDK.ts:451

Acquires sms session. If session is already created existing session will be returned, otherwise new session will be created.

####### Parameters

| Parameter | Type     | Description         |
| --------- | -------- | ------------------- |
| `number`  | `string` | destination number. |

####### Returns

`Promise`\<`DefaultSmsSessionWrapper`\>

###### startCallRecording()

```ts
startCallRecording(callId): void;
```

Defined in: interfaces/BicomSDK.ts:146

Starts call recording for call with given callId

####### Parameters

| Parameter | Type     | Description |
| --------- | -------- | ----------- |
| `callId`  | `string` |             |

####### Returns

`void`

###### startDynamicConference()

```ts
startDynamicConference(
   conferenceNumber,
   fromNumber,
   device,
numbers): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:226

Starts dynamic conference

####### Parameters

| Parameter          | Type                | Description                                        |
| ------------------ | ------------------- | -------------------------------------------------- |
| `conferenceNumber` | `string`            | Access number (extension) of the static conference |
| `fromNumber`       | `string`            | Set if starting conference from mobile phone       |
| `device`           | [`Device`](#device) | Device from which we want to join the conference   |
| `numbers`          | `string`[]          | List of numbers to invite into the conference      |

####### Returns

`Promise`\<`void`\>

###### startStaticConference()

```ts
startStaticConference(
   conferenceNumber,
   device,
numbers): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:216

Starts static conference

####### Parameters

| Parameter          | Type                | Description                                        |
| ------------------ | ------------------- | -------------------------------------------------- |
| `conferenceNumber` | `string`            | Access number (extension) of the static conference |
| `device`           | [`Device`](#device) | Device from which we want to join the conference   |
| `numbers`          | `string`[]          | List of numbers to invite into the conference      |

####### Returns

`Promise`\<`void`\>

###### stopCallRecording()

```ts
stopCallRecording(callId): void;
```

Defined in: interfaces/BicomSDK.ts:153

Stops call recording for call with given callId

####### Parameters

| Parameter | Type     | Description |
| --------- | -------- | ----------- |
| `callId`  | `string` |             |

####### Returns

`void`

###### transferCall()

```ts
transferCall(callId, number): void;
```

Defined in: interfaces/BicomSDK.ts:104

Transfers call to destination number.

####### Parameters

| Parameter | Type     | Description                                      |
| --------- | -------- | ------------------------------------------------ |
| `callId`  | `string` | The ID of the call to send transfer.             |
| `number`  | `string` | Destination number that call should transfer to. |

####### Returns

`void`

####### Throws

If the callId or digit is not provided.

####### Throws

If the SDK is not connected before attempting to send DTMF.

####### Throws

If call to transfer is not found

###### transferCallSupervised()

```ts
transferCallSupervised(callId, number): void;
```

Defined in: interfaces/BicomSDK.ts:114

Performs supervised call transfer to destination number.

####### Parameters

| Parameter | Type     | Description                                      |
| --------- | -------- | ------------------------------------------------ |
| `callId`  | `string` | The ID of the call to send transfer.             |
| `number`  | `string` | Destination number that call should transfer to. |

####### Returns

`void`

####### Throws

If the callId or digit is not provided.

####### Throws

If the SDK is not connected before attempting to send DTMF.

####### Throws

If call to transfer is not found

###### unmuteCall()

```ts
unmuteCall(callId): void;
```

Defined in: interfaces/BicomSDK.ts:84

Unmutes the specified call.

####### Parameters

| Parameter | Type     | Description                   |
| --------- | -------- | ----------------------------- |
| `callId`  | `string` | The ID of the call to unmute. |

####### Returns

`void`

####### Throws

If the SDK is not connected before attempting to unmute a call.

####### Throws

If the callId is not provided.

###### unmuteConferenceParticipant()

```ts
unmuteConferenceParticipant(conferenceId, participantUid): Promise<void>;
```

Defined in: interfaces/BicomSDK.ts:260

Unmutes particpiant in conference

####### Parameters

| Parameter        | Type     | Description |
| ---------------- | -------- | ----------- |
| `conferenceId`   | `string` |             |
| `participantUid` | `string` |             |

####### Returns

`Promise`\<`void`\>

<a name="typesmd"></a>

[**@bicomsystems/bicom-sdk**](#readmemd)

---

[@bicomsystems/bicom-sdk](#readmemd) / types

## Enumerations

### CallType

Defined in: types/Call.ts:67

Enum representing the type of a call.

#### Enumeration Members

| Enumeration Member                   | Value | Description                          | Defined in       |
| ------------------------------------ | ----- | ------------------------------------ | ---------------- |
| <a id="call"></a> `CALL`             | `1`   | A one-on-one regular phone call.     | types/Call.ts:71 |
| <a id="conference"></a> `CONFERENCE` | `2`   | A call that is part of a conference. | types/Call.ts:76 |

## Classes

### ContactItem

Defined in: types/Dashboard.ts:78

#### Constructors

##### Constructor

```ts
new ContactItem(): ContactItem;
```

###### Returns

[`ContactItem`](#contactitem)

#### Properties

##### contact

```ts
contact: string;
```

Defined in: types/Dashboard.ts:82

Contact information.

##### ip

```ts
ip: string;
```

Defined in: types/Dashboard.ts:87

IP of the current contact.

##### isoCode

```ts
isoCode: string;
```

Defined in: types/Dashboard.ts:92

ISO code of the current contact.

##### online

```ts
online: boolean;
```

Defined in: types/Dashboard.ts:97

Online status of the contact.

##### port

```ts
port: number;
```

Defined in: types/Dashboard.ts:101

Port number of the current contact.

##### ua

```ts
ua: string;
```

Defined in: types/Dashboard.ts:105

User agent of the current contact.

---

### ExtensionInfoItem

Defined in: types/Dashboard.ts:61

#### Constructors

##### Constructor

```ts
new ExtensionInfoItem(): ExtensionInfoItem;
```

###### Returns

[`ExtensionInfoItem`](#extensioninfoitem)

#### Properties

##### contacts

```ts
contacts: ContactItem[];
```

Defined in: types/Dashboard.ts:75

List of contact information.

##### online

```ts
online: boolean;
```

Defined in: types/Dashboard.ts:65

Online status.

##### protocol

```ts
protocol: string;
```

Defined in: types/Dashboard.ts:70

Type of protocol being used.

## Type Aliases

### AdditionalOptions

```ts
type AdditionalOptions = {
  disableCallback?: string;
  enableFailover?: string;
  ipv6?: string;
};
```

Defined in: types/PwpConfig.ts:109

Represents additional options which are configured on system.

#### Properties

##### disableCallback?

```ts
optional disableCallback: string;
```

Defined in: types/PwpConfig.ts:123

Callback disabled.

##### enableFailover?

```ts
optional enableFailover: string;
```

Defined in: types/PwpConfig.ts:118

Failover enabled.

##### ipv6?

```ts
optional ipv6: string;
```

Defined in: types/PwpConfig.ts:113

Ipv6 enabled.

---

### AsyncRequestEvent

```ts
type AsyncRequestEvent = {
  actionName: string;
  state: AsyncRequestState;
  stateText: string;
};
```

Defined in: types/pwproxy/events/AsyncRequest.ts:6

Represents event which indicates progress of async request.

#### Properties

##### actionName

```ts
actionName: string;
```

Defined in: types/pwproxy/events/AsyncRequest.ts:10

Async request action name.

##### state

```ts
state: AsyncRequestState;
```

Defined in: types/pwproxy/events/AsyncRequest.ts:20

Async request state.

##### stateText

```ts
stateText: string;
```

Defined in: types/pwproxy/events/AsyncRequest.ts:15

Async request state text.

---

### AvailablePresenceStatus

```ts
type AvailablePresenceStatus = {
  statusCode: StatusCode;
  statusMessage?: string;
};
```

Defined in: types/pwproxy/Presence.ts:86

Represents available presence status.

#### Properties

##### statusCode

```ts
statusCode: StatusCode;
```

Defined in: types/pwproxy/Presence.ts:90

Status code.

##### statusMessage?

```ts
optional statusMessage: string;
```

Defined in: types/pwproxy/Presence.ts:95

Status message.

---

### Call

```ts
type Call = {
  callType: CallType;
  confId: string | undefined;
  connectedName: string;
  connectedNumber: string;
  id: string;
  muted: boolean;
  onHold: boolean;
  outgoing: boolean;
  recordingState: CallRecordingState;
  state: string;
  supervisedTransferInProgress: boolean;
};
```

Defined in: types/Call.ts:6

Represents a call.

#### Properties

##### callType

```ts
callType: CallType;
```

Defined in: types/Call.ts:55

The type of the call (regular call or conference).

##### confId

```ts
confId: string | undefined;
```

Defined in: types/Call.ts:61

Identifier of the associated conference, if applicable.
Will be `undefined` if the call is not part of a conference.

##### connectedName

```ts
connectedName: string;
```

Defined in: types/Call.ts:20

The name associated with the connected number.

##### connectedNumber

```ts
connectedNumber: string;
```

Defined in: types/Call.ts:15

The number currently connected in the call.

##### id

```ts
id: string;
```

Defined in: types/Call.ts:10

Unique identifier of the call.

##### muted

```ts
muted: boolean;
```

Defined in: types/Call.ts:40

Indicates whether the call is currently muted.

##### onHold

```ts
onHold: boolean;
```

Defined in: types/Call.ts:35

Indicates whether the call is currently on hold.

##### outgoing

```ts
outgoing: boolean;
```

Defined in: types/Call.ts:30

Indicates whether the call is outgoing.

##### recordingState

```ts
recordingState: CallRecordingState;
```

Defined in: types/Call.ts:45

The current recording state of the call.

##### state

```ts
state: string;
```

Defined in: types/Call.ts:25

The current state of the call.

##### supervisedTransferInProgress

```ts
supervisedTransferInProgress: boolean;
```

Defined in: types/Call.ts:50

Indicates whether a supervised transfer is currently in progress.

---

### CallHistory

```ts
type CallHistory = {
  calls: CallHistoryItem[];
  chatUserId: string | undefined;
  id: number;
  lastDeleted: number;
  missedCallsCount: number;
  syncTimestamp: number;
};
```

Defined in: types/CallHistory.ts:6

Represents call history.

#### Properties

##### calls

```ts
calls: CallHistoryItem[];
```

Defined in: types/CallHistory.ts:15

List of call history items.

##### chatUserId

```ts
chatUserId: string | undefined;
```

Defined in: types/CallHistory.ts:35

Unique identifier of the user who is owner of this call history.

##### id

```ts
id: number;
```

Defined in: types/CallHistory.ts:10

Item id.

##### lastDeleted

```ts
lastDeleted: number;
```

Defined in: types/CallHistory.ts:20

Timestamp of when was call history last time deleted.

##### missedCallsCount

```ts
missedCallsCount: number;
```

Defined in: types/CallHistory.ts:25

Missed calls count.

##### syncTimestamp

```ts
syncTimestamp: number;
```

Defined in: types/CallHistory.ts:30

Timestamp of from when should next call history sync be performed.

---

### CallHistoryItem

```ts
type CallHistoryItem = {
  direction: Direction;
  duration: number;
  id: number;
  remoteName: string;
  remoteNumber: string;
  timestamp: number;
  type: PhoneCallType;
};
```

Defined in: types/CallHistory.ts:41

Represents call history item.

#### Properties

##### direction

```ts
direction: Direction;
```

Defined in: types/CallHistory.ts:70

Call direction. (INCOMING, MISSED, OUTGOING).

##### duration

```ts
duration: number;
```

Defined in: types/CallHistory.ts:60

Call duration in seconds.

##### id

```ts
id: number;
```

Defined in: types/CallHistory.ts:45

Call history item id.

##### remoteName

```ts
remoteName: string;
```

Defined in: types/CallHistory.ts:55

Remote party name.

##### remoteNumber

```ts
remoteNumber: string;
```

Defined in: types/CallHistory.ts:50

Remote party number.

##### timestamp

```ts
timestamp: number;
```

Defined in: types/CallHistory.ts:65

Timestamp of when the call was started.

##### type

```ts
type: PhoneCallType;
```

Defined in: types/CallHistory.ts:75

Call type. (REGULAR, STATIC CONFERENCE, DYNAMIC CONFERENCE).

---

### Conference

```ts
type Conference = {
  isDynamic: boolean;
  name: string;
  number: string;
  participants: Map<string, ConferenceParticipant>;
  uid: string;
};
```

Defined in: types/Conference.ts:4

Represents a conference call.

#### Properties

##### isDynamic

```ts
isDynamic: boolean;
```

Defined in: types/Conference.ts:23

Indicates wheter the conference is dynamic.

##### name

```ts
name: string;
```

Defined in: types/Conference.ts:13

Conference name.

##### number

```ts
number: string;
```

Defined in: types/Conference.ts:18

Conference number.

##### participants

```ts
participants: Map<string, ConferenceParticipant>;
```

Defined in: types/Conference.ts:28

Conference participants.

##### uid

```ts
uid: string;
```

Defined in: types/Conference.ts:8

Unique identifier of conference call.

---

### ConferenceParticipant

```ts
type ConferenceParticipant = {
  conferenceUid: string;
  muted: boolean;
  name: string;
  number: string;
  talking: boolean;
  uid: string;
};
```

Defined in: types/Conference.ts:34

Represents confernece participant.

#### Properties

##### conferenceUid

```ts
conferenceUid: string;
```

Defined in: types/Conference.ts:43

Unique identifier of conference that participant is a part of.

##### muted

```ts
muted: boolean;
```

Defined in: types/Conference.ts:63

Indicates whether participatn is currenlty muted.

##### name

```ts
name: string;
```

Defined in: types/Conference.ts:53

Name of the partcipant.

##### number

```ts
number: string;
```

Defined in: types/Conference.ts:48

Number of the participant.

##### talking

```ts
talking: boolean;
```

Defined in: types/Conference.ts:58

Indicates whether participant is currently talking.

##### uid

```ts
uid: string;
```

Defined in: types/Conference.ts:38

Unique identifier of conference participant.

---

### Dashboard

```ts
type Dashboard = {
  answeredCalls: string;
  billing: string;
  callerIdBlocked: string;
  callForwarding: string;
  callForwardingNumber: string;
  dnd: string;
  extInfo: ExtensionInfoItem;
  timeOnCall: string;
  totalBill: string;
  totalCalls: string;
  voicemail: string;
};
```

Defined in: types/Dashboard.ts:4

Represents dashboard information

#### Properties

##### answeredCalls

```ts
answeredCalls: string;
```

Defined in: types/Dashboard.ts:8

Number of answered calls (for the current day only).

##### billing

```ts
billing: string;
```

Defined in: types/Dashboard.ts:13

Whether the billing is enabled or not.

##### callerIdBlocked

```ts
callerIdBlocked: string;
```

Defined in: types/Dashboard.ts:53

Indicating whether the caller ID is set to “anonymous<anonymous>”, or “anonymous” only.

##### callForwarding

```ts
callForwarding: string;
```

Defined in: types/Dashboard.ts:18

Indicating whether the unconditional call forwading is enabled.

##### callForwardingNumber

```ts
callForwardingNumber: string;
```

Defined in: types/Dashboard.ts:23

Contains the first number set for unconditional call forwarding, or an empty string, if the number is not set.

##### dnd

```ts
dnd: string;
```

Defined in: types/Dashboard.ts:28

Status of the DND enhanced service.

##### extInfo

```ts
extInfo: ExtensionInfoItem;
```

Defined in: types/Dashboard.ts:58

Information about all of our currently registered devices.

##### timeOnCall

```ts
timeOnCall: string;
```

Defined in: types/Dashboard.ts:33

Total talk time for a user (for the current day only) in seconds.

##### totalBill

```ts
totalBill: string;
```

Defined in: types/Dashboard.ts:38

Total amount spent on calls (for the current day only).

##### totalCalls

```ts
totalCalls: string;
```

Defined in: types/Dashboard.ts:43

Number of all calls (for the current day only).

##### voicemail

```ts
voicemail: string;
```

Defined in: types/Dashboard.ts:48

Number of unread voicemail messages.

---

### FssFile

```ts
type FssFile = {
  dimensions: string;
  duration: string;
  id: string;
  name: string;
  size: number;
  thumbnail: string;
  thumbnailDimensions: string;
  thumbnailSize: number;
  type: FssFileType;
};
```

Defined in: types/fss/File.ts:6

Represents file from file sharing service.

#### Properties

##### dimensions

```ts
dimensions: string;
```

Defined in: types/fss/File.ts:30

File dimensions.

##### duration

```ts
duration: string;
```

Defined in: types/fss/File.ts:50

File duration.

##### id

```ts
id: string;
```

Defined in: types/fss/File.ts:10

File id.

##### name

```ts
name: string;
```

Defined in: types/fss/File.ts:15

File name.

##### size

```ts
size: number;
```

Defined in: types/fss/File.ts:20

File size.

##### thumbnail

```ts
thumbnail: string;
```

Defined in: types/fss/File.ts:35

File thumbnail.

##### thumbnailDimensions

```ts
thumbnailDimensions: string;
```

Defined in: types/fss/File.ts:45

File thumbnail dimensions.

##### thumbnailSize

```ts
thumbnailSize: number;
```

Defined in: types/fss/File.ts:40

File thumbnail size.

##### type

```ts
type: FssFileType;
```

Defined in: types/fss/File.ts:25

File type.

---

### MobilePhone

```ts
type MobilePhone = {
  name: string;
  number: string;
};
```

Defined in: types/MobilePhone.ts:4

Represents users mobile phone.

#### Properties

##### name

```ts
name: string;
```

Defined in: types/MobilePhone.ts:8

Mobile phone name (title).

##### number

```ts
number: string;
```

Defined in: types/MobilePhone.ts:13

Mobile phone number.

---

### ParkedCall

```ts
type ParkedCall = {
  parkeeName: string;
  parkeeNumber: string;
  parkerName: string;
  parkerNumber: string;
  slot: string;
  uid: string;
};
```

Defined in: types/ParkedCalls.ts:4

Represents parked call.

#### Properties

##### parkeeName

```ts
parkeeName: string;
```

Defined in: types/ParkedCalls.ts:8

Name of the user that was parked.

##### parkeeNumber

```ts
parkeeNumber: string;
```

Defined in: types/ParkedCalls.ts:13

Number of the user that was parked.

##### parkerName

```ts
parkerName: string;
```

Defined in: types/ParkedCalls.ts:18

Name of the user that parked the call.

##### parkerNumber

```ts
parkerNumber: string;
```

Defined in: types/ParkedCalls.ts:23

Number of the user that parked the call.

##### slot

```ts
slot: string;
```

Defined in: types/ParkedCalls.ts:28

Number of the parking slot on which call is parked.

##### uid

```ts
uid: string;
```

Defined in: types/ParkedCalls.ts:33

Unique id of parked call.

---

### ParkingLot

```ts
type ParkingLot = {
  end: number;
  ext: string;
  name: string;
  start: number;
};
```

Defined in: types/PwpConfig.ts:49

Represents parking lot for calls.

#### Properties

##### end

```ts
end: number;
```

Defined in: types/PwpConfig.ts:53

Parking lot end parking position.

##### ext

```ts
ext: string;
```

Defined in: types/PwpConfig.ts:58

Parking lot extension.

##### name

```ts
name: string;
```

Defined in: types/PwpConfig.ts:63

Parking lot name.

##### start

```ts
start: number;
```

Defined in: types/PwpConfig.ts:68

Parking lot start parking position.

---

### Presence

```ts
type Presence = {
  currentUserPresenceExpiry: number;
  customPresenceStatuses: AvailablePresenceStatus[];
  userPresence: UserPresence[];
};
```

Defined in: types/pwproxy/Presence.ts:6

Represents users presence.

#### Properties

##### currentUserPresenceExpiry

```ts
currentUserPresenceExpiry: number;
```

Defined in: types/pwproxy/Presence.ts:20

Current logged in user timestamp of presence expiry.

##### customPresenceStatuses

```ts
customPresenceStatuses: AvailablePresenceStatus[];
```

Defined in: types/pwproxy/Presence.ts:15

Custom presence statuses that can be used.

##### userPresence

```ts
userPresence: UserPresence[];
```

Defined in: types/pwproxy/Presence.ts:10

List of users presence.

---

### PresenceStatus

```ts
type PresenceStatus = {
  connected: boolean;
  lastActivityTimestamp?: number;
};
```

Defined in: types/pwproxy/Presence.ts:71

Represents presence status.

#### Properties

##### connected

```ts
connected: boolean;
```

Defined in: types/pwproxy/Presence.ts:75

Indicates whether user is connected.

##### lastActivityTimestamp?

```ts
optional lastActivityTimestamp: number;
```

Defined in: types/pwproxy/Presence.ts:80

Timestamp of when user was last active.

---

### ProfileInfo

```ts
type ProfileInfo = {
  apiToken?: string;
  avatar?: string;
  chatUserId: string;
  deviceUid?: string;
  extension: string;
  name: string;
  phoneDnd: DndState;
  presence?: UserPresence;
  presenceExpiryTimestamp: number;
  smsNumber: string;
  smsPermission: SmsPermission;
  tenantCode?: string;
};
```

Defined in: types/pwproxy/ProfileInfo.ts:7

Represents profile info of currently logged in user.

#### Properties

##### apiToken?

```ts
optional apiToken: string;
```

Defined in: types/pwproxy/ProfileInfo.ts:31

Api token. This is optional since not all versions of systems support api token.

##### avatar?

```ts
optional avatar: string;
```

Defined in: types/pwproxy/ProfileInfo.ts:11

User avatar file name.

##### chatUserId

```ts
chatUserId: string;
```

Defined in: types/pwproxy/ProfileInfo.ts:56

Id of the current logged in user.

##### deviceUid?

```ts
optional deviceUid: string;
```

Defined in: types/pwproxy/ProfileInfo.ts:36

Current device uid.

##### extension

```ts
extension: string;
```

Defined in: types/pwproxy/ProfileInfo.ts:21

User extension.

##### name

```ts
name: string;
```

Defined in: types/pwproxy/ProfileInfo.ts:16

User name.

##### phoneDnd

```ts
phoneDnd: DndState;
```

Defined in: types/pwproxy/ProfileInfo.ts:41

Phone do not disturb state.

##### presence?

```ts
optional presence: UserPresence;
```

Defined in: types/pwproxy/ProfileInfo.ts:46

User presence.

##### presenceExpiryTimestamp

```ts
presenceExpiryTimestamp: number;
```

Defined in: types/pwproxy/ProfileInfo.ts:51

Timestamp of presence expiry time.

##### smsNumber

```ts
smsNumber: string;
```

Defined in: types/pwproxy/ProfileInfo.ts:66

Sms number of the current logged in user.

##### smsPermission

```ts
smsPermission: SmsPermission;
```

Defined in: types/pwproxy/ProfileInfo.ts:61

Sms permissions of the current logged in user.

##### tenantCode?

```ts
optional tenantCode: string;
```

Defined in: types/pwproxy/ProfileInfo.ts:26

User tenant code. This is optional since there is no tenant code on single tenant systems.

---

### PwpConfig

```ts
type PwpConfig = {
  additionalOptions?: AdditionalOptions;
  configItems: PwpConfigItem[];
  glocomSipProxy: string;
  parkingLots: ParkingLot[];
  sipConfig: SipConfig;
};
```

Defined in: types/PwpConfig.ts:4

Represents pwp config.

#### Properties

##### additionalOptions?

```ts
optional additionalOptions: AdditionalOptions;
```

Defined in: types/PwpConfig.ts:23

Additional options.

##### configItems

```ts
configItems: PwpConfigItem[];
```

Defined in: types/PwpConfig.ts:8

List of config items.

##### glocomSipProxy

```ts
glocomSipProxy: string;
```

Defined in: types/PwpConfig.ts:28

Glocom sip proxy.

##### parkingLots

```ts
parkingLots: ParkingLot[];
```

Defined in: types/PwpConfig.ts:13

List of parking lots.

##### sipConfig

```ts
sipConfig: SipConfig;
```

Defined in: types/PwpConfig.ts:18

Sip config.

---

### PwpConfigItem

```ts
type PwpConfigItem = {
  name: string;
  value: string;
};
```

Defined in: types/PwpConfig.ts:34

Represents pwp config item.

#### Properties

##### name

```ts
name: string;
```

Defined in: types/PwpConfig.ts:38

Item name.

##### value

```ts
value: string;
```

Defined in: types/PwpConfig.ts:43

Item value.

---

### PwpServiceConnectionState

```ts
type PwpServiceConnectionState = {
  errorCode?: number;
  message?: string;
  state: PwpConnectionState;
};
```

Defined in: types/ServiceConnectionsStates.ts:7

Represents pw service connection state.

#### Properties

##### errorCode?

```ts
optional errorCode: number;
```

Defined in: types/ServiceConnectionsStates.ts:21

State error code. This is optional since only error states have error codes.

##### message?

```ts
optional message: string;
```

Defined in: types/ServiceConnectionsStates.ts:16

State message. This is optional since only error states have messages attached.

##### state

```ts
state: PwpConnectionState;
```

Defined in: types/ServiceConnectionsStates.ts:11

State of pw connection.

---

### SipConfig

```ts
type SipConfig = {
  external: boolean;
  server: string;
  srvDomain: string;
  tcpPort: number;
  tlsPort: number;
  udpPort: number;
};
```

Defined in: types/PwpConfig.ts:74

Represents sip config.

#### Properties

##### external

```ts
external: boolean;
```

Defined in: types/PwpConfig.ts:78

Indicates if sip endpoint location is in internal or external network.

##### server

```ts
server: string;
```

Defined in: types/PwpConfig.ts:83

Server address.

##### srvDomain

```ts
srvDomain: string;
```

Defined in: types/PwpConfig.ts:103

Srv domain.

##### tcpPort

```ts
tcpPort: number;
```

Defined in: types/PwpConfig.ts:88

TCP port.

##### tlsPort

```ts
tlsPort: number;
```

Defined in: types/PwpConfig.ts:93

TLS port.

##### udpPort

```ts
udpPort: number;
```

Defined in: types/PwpConfig.ts:98

Udp port.

---

### SipServiceConnectionState

```ts
type SipServiceConnectionState = {
  errorCode?: number;
  message?: string;
  state: SipConnectionState;
};
```

Defined in: types/ServiceConnectionsStates.ts:27

Represents sip service connection state.

#### Properties

##### errorCode?

```ts
optional errorCode: number;
```

Defined in: types/ServiceConnectionsStates.ts:41

State error code. This is optional since only error states have error codes.

##### message?

```ts
optional message: string;
```

Defined in: types/ServiceConnectionsStates.ts:36

State message. This is optional since only error states have messages attached.

##### state

```ts
state: SipConnectionState;
```

Defined in: types/ServiceConnectionsStates.ts:31

State of sip connection.

---

### SmsMessage

```ts
type SmsMessage = {
  deleted: boolean;
  files: FssFile[];
  inbound: boolean;
  message: string;
  messageUid: string;
  senderUserId: string;
  sessionId: string;
  status: SmsMessageStatus;
  timestamp: number;
  type: SmsMessageType;
};
```

Defined in: types/sms/Message.ts:8

Represents sms message

#### Properties

##### deleted

```ts
deleted: boolean;
```

Defined in: types/sms/Message.ts:40

Indicates whether message is deleted or not.

##### files

```ts
files: FssFile[];
```

Defined in: types/sms/Message.ts:36

List of fss files.

##### inbound

```ts
inbound: boolean;
```

Defined in: types/sms/Message.ts:44

Indicates whether message is inbound.

##### message

```ts
message: string;
```

Defined in: types/sms/Message.ts:32

Message text.

##### messageUid

```ts
messageUid: string;
```

Defined in: types/sms/Message.ts:12

Message uid.

##### senderUserId

```ts
senderUserId: string;
```

Defined in: types/sms/Message.ts:48

User id of message sender.

##### sessionId

```ts
sessionId: string;
```

Defined in: types/sms/Message.ts:16

Session id.

##### status

```ts
status: SmsMessageStatus;
```

Defined in: types/sms/Message.ts:24

Sms message status.

##### timestamp

```ts
timestamp: number;
```

Defined in: types/sms/Message.ts:20

Timestamp of when message was sent/recieved.

##### type

```ts
type: SmsMessageType;
```

Defined in: types/sms/Message.ts:28

Sms message type.

---

### SmsSessionInfo

```ts
type SmsSessionInfo = {
  deleted: boolean;
  lastMessage?: SmsMessage;
  lastMessageUid?: string;
  remoteNumber: string;
  sessionId: string;
  unreadCount: number;
};
```

Defined in: types/sms/Conversation.ts:6

Represents sms session info.

#### Properties

##### deleted

```ts
deleted: boolean;
```

Defined in: types/sms/Conversation.ts:30

Indicates whether session is deleted or not.

##### lastMessage?

```ts
optional lastMessage: SmsMessage;
```

Defined in: types/sms/Conversation.ts:22

Last message.

##### lastMessageUid?

```ts
optional lastMessageUid: string;
```

Defined in: types/sms/Conversation.ts:18

Last message uid.

##### remoteNumber

```ts
remoteNumber: string;
```

Defined in: types/sms/Conversation.ts:14

Number of remote party.

##### sessionId

```ts
sessionId: string;
```

Defined in: types/sms/Conversation.ts:10

Session id.

##### unreadCount

```ts
unreadCount: number;
```

Defined in: types/sms/Conversation.ts:26

Number of unread messages.

---

### SmsSyncConversationsAndMessages

```ts
type SmsSyncConversationsAndMessages = {
  conversationWithMessages: SmsConversationWithMessages[];
  syncTimestamp: number;
};
```

Defined in: types/sms/SyncConversationsAndMessages.ts:6

Represents sms sync response.

#### Properties

##### conversationWithMessages

```ts
conversationWithMessages: SmsConversationWithMessages[];
```

Defined in: types/sms/SyncConversationsAndMessages.ts:10

Conversations with messages.

##### syncTimestamp

```ts
syncTimestamp: number;
```

Defined in: types/sms/SyncConversationsAndMessages.ts:14

Sync timestamp.

---

### StaticConferenceInfo

```ts
type StaticConferenceInfo = {
  name: string;
  number: string;
};
```

Defined in: types/Conference.ts:69

Represents static conference.

#### Properties

##### name

```ts
name: string;
```

Defined in: types/Conference.ts:73

Conference name.

##### number

```ts
number: string;
```

Defined in: types/Conference.ts:78

Conference number.

---

### SyncSmsConversations

```ts
type SyncSmsConversations = {
  conversations: SmsSessionInfo[];
  deletedMessages: string[];
  timestamp: number;
};
```

Defined in: types/sms/SyncConversations.ts:3

#### Properties

##### conversations

```ts
conversations: SmsSessionInfo[];
```

Defined in: types/sms/SyncConversations.ts:4

##### deletedMessages

```ts
deletedMessages: string[];
```

Defined in: types/sms/SyncConversations.ts:5

##### timestamp

```ts
timestamp: number;
```

Defined in: types/sms/SyncConversations.ts:6

---

### User

```ts
type User = {
  avatar: string;
  departments: string[];
  description?: string;
  dnd: DndState;
  email: string;
  extension: string;
  location: string;
  mobilePhones: MobilePhone[];
  name: string;
  protocol: string;
  smsDid?: string;
  suspend: boolean;
  title: string;
  userId: string;
  videoSupported: boolean;
  voicemailEnabled: boolean;
};
```

Defined in: types/User.ts:7

Represents user info.

#### Properties

##### avatar

```ts
avatar: string;
```

Defined in: types/User.ts:11

Avatar file name.

##### departments

```ts
departments: string[];
```

Defined in: types/User.ts:16

Departments user is part of.

##### description?

```ts
optional description: string;
```

Defined in: types/User.ts:71

User description.

##### dnd

```ts
dnd: DndState;
```

Defined in: types/User.ts:21

User's do not disturb state.

##### email

```ts
email: string;
```

Defined in: types/User.ts:26

User's email.

##### extension

```ts
extension: string;
```

Defined in: types/User.ts:31

User extension number.

##### location

```ts
location: string;
```

Defined in: types/User.ts:36

User location.

##### mobilePhones

```ts
mobilePhones: MobilePhone[];
```

Defined in: types/User.ts:41

User mobile phones.

##### name

```ts
name: string;
```

Defined in: types/User.ts:46

User name.

##### protocol

```ts
protocol: string;
```

Defined in: types/User.ts:51

User protocol used for phone device. (SIP, IAX ...).

##### smsDid?

```ts
optional smsDid: string;
```

Defined in: types/User.ts:76

User sms did.

##### suspend

```ts
suspend: boolean;
```

Defined in: types/User.ts:81

Indicate whether user is suspended.

##### title

```ts
title: string;
```

Defined in: types/User.ts:56

User title. (Mr. Mrs. ...).

##### userId

```ts
userId: string;
```

Defined in: types/User.ts:86

Unique identifier.

##### videoSupported

```ts
videoSupported: boolean;
```

Defined in: types/User.ts:61

Indicates whether user has support on server side for video calls.

##### voicemailEnabled

```ts
voicemailEnabled: boolean;
```

Defined in: types/User.ts:66

Indicates whether user has voicemail enabled.

---

### UserPresence

```ts
type UserPresence = {
  desktopStatus: PresenceStatus;
  extension: string;
  mobileStatus: PresenceStatus;
  onlineStatus: PresenceStatus;
  statusCode: StatusCode;
  statusIcon: StatusIcon;
  statusMessage?: string;
  webStatus: PresenceStatus;
};
```

Defined in: types/pwproxy/Presence.ts:26

Represents user presence.

#### Properties

##### desktopStatus

```ts
desktopStatus: PresenceStatus;
```

Defined in: types/pwproxy/Presence.ts:50

User desktop status.

##### extension

```ts
extension: string;
```

Defined in: types/pwproxy/Presence.ts:30

User extension.

##### mobileStatus

```ts
mobileStatus: PresenceStatus;
```

Defined in: types/pwproxy/Presence.ts:55

User mobile status.

##### onlineStatus

```ts
onlineStatus: PresenceStatus;
```

Defined in: types/pwproxy/Presence.ts:45

User online status.

##### statusCode

```ts
statusCode: StatusCode;
```

Defined in: types/pwproxy/Presence.ts:35

User presence status code.

##### statusIcon

```ts
statusIcon: StatusIcon;
```

Defined in: types/pwproxy/Presence.ts:65

User status icon.

##### statusMessage?

```ts
optional statusMessage: string;
```

Defined in: types/pwproxy/Presence.ts:40

User presence status message.

##### webStatus

```ts
webStatus: PresenceStatus;
```

Defined in: types/pwproxy/Presence.ts:60

User web status.

---

### Users

```ts
type Users = {
  activeUsers: User[];
  archivedUsers: User[];
};
```

Defined in: types/pwproxy/Users.ts:6

Represents system users.

#### Properties

##### activeUsers

```ts
activeUsers: User[];
```

Defined in: types/pwproxy/Users.ts:15

Active users.

##### archivedUsers

```ts
archivedUsers: User[];
```

Defined in: types/pwproxy/Users.ts:10

Archived users.

---

### UserWithPresence

```ts
type UserWithPresence = {
  presence?: UserPresence;
  user: User;
};
```

Defined in: types/pwproxy/UserWithPresence.ts:7

Represents union of user and presence.

#### Properties

##### presence?

```ts
optional presence: UserPresence;
```

Defined in: types/pwproxy/UserWithPresence.ts:16

User's presence.

##### user

```ts
user: User;
```

Defined in: types/pwproxy/UserWithPresence.ts:11

User.

---

### Voicemail

```ts
type Voicemail = {
  callerId: string;
  duration: number;
  fileName: string;
  location: VoicemailFolder;
  timestamp: number;
};
```

Defined in: types/Voicemail.ts:21

Represents voicemail.

#### Properties

##### callerId

```ts
callerId: string;
```

Defined in: types/Voicemail.ts:25

Caller id of user that left voicemail.

##### duration

```ts
duration: number;
```

Defined in: types/Voicemail.ts:30

Voicemail duration in seconds.

##### fileName

```ts
fileName: string;
```

Defined in: types/Voicemail.ts:35

Voicemail file name.

##### location

```ts
location: VoicemailFolder;
```

Defined in: types/Voicemail.ts:45

Voicemail folder location. (NEW, OLD).

##### timestamp

```ts
timestamp: number;
```

Defined in: types/Voicemail.ts:40

Timestamp of when voicemail was left.

---

### VoicemailDownload

```ts
type VoicemailDownload = {
  fileBase64Content: string;
  fileName: string;
};
```

Defined in: types/Voicemail.ts:51

Represents downloaded voicemail.

#### Properties

##### fileBase64Content

```ts
fileBase64Content: string;
```

Defined in: types/Voicemail.ts:60

Base64 encoded voicemail file.

##### fileName

```ts
fileName: string;
```

Defined in: types/Voicemail.ts:55

Voicemail file name.

---

### VoicemailList

```ts
type VoicemailList = {
  new: Voicemail[];
  old: Voicemail[];
};
```

Defined in: types/Voicemail.ts:6

Represents voicemail list.

#### Properties

##### new

```ts
new: Voicemail[];
```

Defined in: types/Voicemail.ts:10

New voicemails.

##### old

```ts
old: Voicemail[];
```

Defined in: types/Voicemail.ts:15

Archived (old) voicemails.
