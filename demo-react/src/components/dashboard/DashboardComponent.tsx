import { Dashboard } from "@bicomsystems/bicom-sdk";
import { Divider } from "primereact/divider";

interface DashboardProps {
  dashboard: Dashboard | undefined;
}

function DashboardComponent(props: DashboardProps) {
  return (
    <div>
      {props.dashboard?.answeredCalls != null && (
        <div>
          Answered calls:
          {props.dashboard?.answeredCalls.length !== 0
            ? props.dashboard?.answeredCalls
            : " 0"}
          <Divider />
        </div>
      )}

      {props.dashboard?.billing != null && (
        <div>
          Billing:
          {props.dashboard?.billing.length !== 0
            ? props.dashboard?.billing
            : " 0"}
          <Divider />
        </div>
      )}

      {props.dashboard?.callForwarding != null && (
        <div>
          Call forwarding:
          {props.dashboard?.callForwarding.length !== 0
            ? props.dashboard?.callForwarding
            : " No call forwarding."}
          <Divider />
        </div>
      )}

      {props.dashboard?.callForwardingNumber != null && (
        <div>
          Call forwarding number:
          {props.dashboard?.callForwardingNumber.length !== 0
            ? props.dashboard?.callForwardingNumber
            : " No call forwarding number."}
          <Divider />
        </div>
      )}

      {props.dashboard?.callerIdBlocked != null && (
        <div>
          Caller ID blocked:
          {props.dashboard?.callerIdBlocked.length !== 0
            ? props.dashboard?.callerIdBlocked
            : " No caller ID blocked."}
          <Divider />
        </div>
      )}

      {props.dashboard?.dnd != null && (
        <div>
          DND:
          {props.dashboard?.dnd.length !== 0
            ? props.dashboard?.dnd
            : " No dnd."}
          <Divider />
        </div>
      )}

      {props.dashboard?.timeOnCall != null && (
        <div>
          Time on call:
          {props.dashboard?.timeOnCall.length !== 0
            ? props.dashboard?.timeOnCall
            : " 0"}
          <Divider />
        </div>
      )}

      {props.dashboard?.totalBill != null && (
        <div>
          Total bill:{" "}
          {props.dashboard?.totalBill.length !== 0
            ? props.dashboard?.totalBill
            : " 0"}
          <Divider />
        </div>
      )}

      {props.dashboard?.totalCalls != null && (
        <div>
          Total calls:{" "}
          {props.dashboard?.totalCalls.length !== 0
            ? props.dashboard?.totalCalls
            : " 0"}
          <Divider />
        </div>
      )}

      {props.dashboard?.voicemail != null && (
        <div>
          Voicemails:{" "}
          {props.dashboard?.voicemail.length !== 0
            ? props.dashboard?.voicemail
            : " 0"}
          <Divider />
        </div>
      )}

      {props.dashboard?.extInfo.online != null && (
        <div>
          Online: {props.dashboard?.extInfo.online}
          <Divider />
        </div>
      )}

      {props.dashboard?.extInfo.protocol != null && (
        <div>
          Protocol: {props.dashboard?.extInfo.protocol}
          <Divider />
        </div>
      )}

      <div>
        {props.dashboard?.extInfo.contacts.map((item) => (
          <div key={item.contact}>
            <div>Contact: {item.contact}</div>
            <div>IP: {item.ip}</div>
            <div>ISO Code: {item.isoCode}</div>
            <div>Online: {item.online}</div>
            <div>Port: {item.port}</div>
            <Divider />
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardComponent;
