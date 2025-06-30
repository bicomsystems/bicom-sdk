import { FssFile, SmsSession } from "@bicomsystems/bicom-sdk";
import SmsSessionsList from "./SmsSessionsList";
import "./SmsTab.css";
import SmsSessionComponent from "./SmsSession";
import { useState } from "react";
import { Divider } from "primereact/divider";

export interface SmsTestingTabProps {
  smsSessions: SmsSession[];
  getSmsSession: (number: string) => Promise<SmsSession>;
  uploadFile: (file: File) => Promise<FssFile>;
  downloadFile: (fssFile: FssFile) => Promise<Blob>;
}

function SmsTestingTab(props: SmsTestingTabProps) {
  const [selectedSmsSession, setSelectedSmsSession] = useState<
    SmsSession | undefined
  >(undefined);

  return (
    <div className="sms-tab">
      <SmsSessionsList
        smsSessions={props.smsSessions}
        getSmsSession={props.getSmsSession}
        showSmsSession={(smsSession) => {
          setSelectedSmsSession(smsSession);
        }}
      />
      <Divider layout="vertical" />
      {selectedSmsSession && (
        <SmsSessionComponent
          smsSession={selectedSmsSession!}
          uploadFile={props.uploadFile}
          downloadFile={props.downloadFile}
        />
      )}
    </div>
  );
}

export default SmsTestingTab;
