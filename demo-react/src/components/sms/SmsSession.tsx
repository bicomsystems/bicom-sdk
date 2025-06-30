import {
  FssFile,
  SmsEvents,
  SmsMessage,
  SmsMessageStatus,
  SmsMessageType,
  SmsSession,
} from "@bicomsystems/bicom-sdk";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { useEffect, useRef, useState } from "react";
import "./SmsSession.css";
import { VirtualScroller } from "primereact/virtualscroller";
import { Divider } from "primereact/divider";
import { FileUpload } from "primereact/fileupload";
import { Toast } from "primereact/toast";

export interface SmsSessionComponentProps {
  smsSession: SmsSession;
  uploadFile: (file: File) => Promise<FssFile>;
  downloadFile: (fssFile: FssFile) => Promise<Blob>;
}

function SmsSessionComponent(props: SmsSessionComponentProps) {
  const toast = useRef<Toast>(null);
  const fileUploadRef = useRef<FileUpload>(null);
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState<SmsMessage[]>([]);

  useEffect(() => {
    const markMessagesSeen = (messages: SmsMessage[]) => {
      const unSeenMessage = messages.find((message) => {
        return message.inbound && message.status !== SmsMessageStatus.SEEN;
      });
      if (unSeenMessage) {
        props.smsSession.markMessagesSeen(Date.now() * 1000000);
      }
    };

    const messagesUpdatedHandler = (messages: SmsMessage[]) => {
      const sortedMessages = messages.sort((a, b) => {
        if (a.timestamp > b.timestamp) {
          return -1;
        } else if (a.timestamp === b.timestamp) {
          return 0;
        } else {
          return 1;
        }
      });
      markMessagesSeen(messages);
      setMessages(sortedMessages);
    };

    const messageStatusChangedHandler = () => {};

    const messageSentHandler = () => {};

    const messages = props.smsSession.getMessages();
    if (messages.length === 0) {
      props.smsSession.loadMoreMessages(undefined);
    } else {
      messagesUpdatedHandler(messages);
    }

    props.smsSession.emitter.on(
      SmsEvents.SMS_MESSAGES_UPDATED,
      messagesUpdatedHandler
    );
    props.smsSession.emitter.on(
      SmsEvents.SMS_MESSAGE_STATUS_CHANGED,
      messageStatusChangedHandler
    );
    props.smsSession.emitter.on(SmsEvents.SMS_MESSAGE_SENT, messageSentHandler);

    return () => {
      props.smsSession.emitter.removeListener(
        SmsEvents.SMS_MESSAGES_UPDATED,
        messagesUpdatedHandler
      );
      props.smsSession.emitter.removeListener(
        SmsEvents.SMS_MESSAGE_STATUS_CHANGED,
        messageStatusChangedHandler
      );
      props.smsSession.emitter.removeListener(
        SmsEvents.SMS_MESSAGE_SENT,
        messageSentHandler
      );
    };
  }, [props.smsSession]);

  const sendSmsMessage = (message: string, fssFiles?: FssFile[]) => {
    setInputMessage("");
    fileUploadRef.current?.clear();
    props.smsSession.sendMessage(message, fssFiles).catch((err) => {
      toast.current?.show({
        severity: "error",
        summary: "Error",
        detail: err.message ? err.message : "Sending message failed",
      });
    });
  };

  const sendMessage = () => {
    const fssUploadRequests: Promise<FssFile>[] = [];
    fileUploadRef.current?.getFiles().forEach((uploadFile) => {
      fssUploadRequests.push(props.uploadFile(uploadFile));
    });
    if (fssUploadRequests.length) {
      toast.current?.show({
        severity: "info",
        summary: "Info",
        detail: "Uploading files",
      });
      Promise.all(fssUploadRequests)
        .then((fssFiles) => {
          sendSmsMessage(inputMessage, fssFiles);
        })
        .catch((err) => {
          toast.current?.show({
            severity: "error",
            summary: "Error",
            detail: err.message ? err.message : "Uploading files failed",
          });
        });
    } else {
      sendSmsMessage(inputMessage);
    }
  };

  const smsMessageItemTemplate = (item: SmsMessage) => (
    <div>
      <div className="sms-message-item">
        <div>
          <div>
            Sender:{" "}
            {item.senderUserId
              ? item.senderUserId
              : props.smsSession.info.remoteNumber}
          </div>
          <div>Message: {item.message}</div>
          <div>Timestamp: {item.timestamp}</div>
          <div>Status: {item.status}</div>
          <div>Inbound: {item.inbound ? "true" : "false"}</div>
        </div>
        <div>
          {item.type === SmsMessageType.MMS && (
            <Button
              label="Download files"
              className="sms-message-download-button"
              onClick={() => {
                toast.current?.show({
                  severity: "info",
                  summary: "Info",
                  detail: "Downloading files",
                });
                const downloadRequests: Promise<unknown>[] = [];
                item.files.forEach((fssFile) => {
                  const downloadFilePromise = new Promise((resolve, reject) => {
                    props
                      .downloadFile(fssFile)
                      .then((file) => {
                        const fileHref = URL.createObjectURL(file);
                        const link = document.createElement("a");
                        link.href = fileHref;
                        link.download = fssFile.name;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                        URL.revokeObjectURL(link.href);
                        resolve(null);
                      })
                      .catch((err) => {
                        reject(err);
                      });
                  });
                  downloadRequests.push(downloadFilePromise);
                });
                Promise.all(downloadRequests)
                  .then(() => {
                    toast.current?.show({
                      severity: "info",
                      summary: "Info",
                      detail: "Downloaded files",
                    });
                  })
                  .catch((err) => {
                    toast.current?.show({
                      severity: "error",
                      summary: "Error",
                      detail: err.message
                        ? err.message
                        : "Downloading files failed",
                    });
                  });
              }}
            />
          )}
          <Button
            label="Delete"
            className="sms-message-delete-button"
            onClick={() => {
              props.smsSession.deleteMessages([item.messageUid]);
            }}
          />
        </div>
      </div>
      <Divider />
    </div>
  );

  return (
    <div className="sms-session">
      <div>{props.smsSession.info.remoteNumber}</div>
      <InputText
        value={inputMessage}
        onChange={(e) => setInputMessage(e.target.value)}
        type="text"
        placeholder="Input message"
      />
      <FileUpload
        ref={fileUploadRef}
        multiple
        accept="file/*"
        maxFileSize={5000000}
        customUpload={true}
        uploadLabel="Send as mms"
        auto
        emptyTemplate={
          <p className="m-0">Drag and drop files to here to upload.</p>
        }
      />

      <Button label="Send" onClick={sendMessage} />
      {messages.length > 0 && (
        <VirtualScroller
          items={messages}
          itemSize={150}
          itemTemplate={smsMessageItemTemplate}
          className="sms-messages-list"
          lazy
          onLazyLoad={(event) => {
            const position = event.last as number;
            if (position === messages.length) {
              props.smsSession.loadMoreMessages(messages[position - 1]);
            }
          }}
        />
      )}
      <Toast position="bottom-right" ref={toast} />
    </div>
  );
}

export default SmsSessionComponent;
