<template>
  <div class="sms-session">
    <Toast position="bottom-right" />
    <div>{{ props.smsSession.info.remoteNumber }}</div>
    <InputText v-model="message" class="input-box" autocomplete="off" placeholder="Input message" />
    <FileUpload
      ref="fileUploadRef"
      :multiple="true"
      :max-file-size="5000000"
      upload-label="Send as mms"
      :auto="true"
      :show-upload-button="false"
    >
      <template #empty>
        <span>Drag and drop files to here to upload.</span>
      </template>
    </FileUpload>
    <Button label="Send" @click="sendMessage" />
    <VirtualScroller
      v-if="sessionMessages.length > 0"
      :items="sessionMessages"
      :item-size="150"
      class="sms-messages-list"
      lazy
      @lazy-load="lazyLoadMoreMessages"
    >
      <template #item="{ item }">
        <div>
          <div class="sms-message-item">
            <div>
              <div>Sender:{{ ' ' }} {{ item.senderUserId ? item.senderUserId : props.smsSession.info.remoteNumber }}</div>
              <div>Message: {{ item.message }}</div>
              <div>Timestamp: {{ item.timestamp }}</div>
              <div>Status: {{ item.status }}</div>
              <div>Inbound: {{ item.inbound ? 'true' : 'false' }}</div>
            </div>
            <div class="sms-message-buttons">
              <Button
                v-if="item.type === SmsMessageType.MMS"
                class="sms-message-download-button"
                label="Download files"
                @click="downloadFiles(item)"
              />
              <Button label="Delete" class="sms-message-delete-button" @click="deleteMessage(item)" />
            </div>
          </div>
          <Divider />
        </div>
      </template>
    </VirtualScroller>
  </div>
</template>

<script setup lang="ts">
import { FssFile, SmsEvents, SmsMessage, SmsMessageStatus, SmsMessageType, SmsSession } from '@bicomsystems/bicom-sdk';
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { FileUpload, Toast, useToast, VirtualScrollerLazyEvent } from 'primevue';
import { useSdkStore } from '../../stores/connection';

const props = defineProps<{
  smsSession: SmsSession;
}>();
const store = useSdkStore();
const toast = useToast();
const message = ref('');
const fileUploadRef = ref<InstanceType<typeof FileUpload> | null>(null);
const sessionMessages = ref<SmsMessage[]>([]);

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
  sessionMessages.value = sortedMessages;
};

const messageStatusChangedHandler = () => {};

const messageSentHandler = () => {};

onMounted(() => {
  const messages = props.smsSession.getMessages();
  if (messages.length === 0) {
    props.smsSession.loadMoreMessages(undefined);
  } else {
    messagesUpdatedHandler(messages);
  }

  props.smsSession.emitter.on(SmsEvents.SMS_MESSAGES_UPDATED, messagesUpdatedHandler);
  props.smsSession.emitter.on(SmsEvents.SMS_MESSAGE_STATUS_CHANGED, messageStatusChangedHandler);
  props.smsSession.emitter.on(SmsEvents.SMS_MESSAGE_SENT, messageSentHandler);
});

onUnmounted(() => {
  props.smsSession.emitter.removeListener(SmsEvents.SMS_MESSAGES_UPDATED, messagesUpdatedHandler);
  props.smsSession.emitter.removeListener(SmsEvents.SMS_MESSAGE_STATUS_CHANGED, messageStatusChangedHandler);
  props.smsSession.emitter.removeListener(SmsEvents.SMS_MESSAGE_SENT, messageSentHandler);
});

function sendMessage() {
  const fssUploadRequests: Promise<FssFile>[] = [];
  fileUploadRef?.value.files.forEach((uploadFile: File) => {
    const fileSharing = store.getSdkInstance.getFileSharing();
    const fileId = `${uploadFile.name}-${uploadFile.size}-${uploadFile.lastModified}`;
    fssUploadRequests.push(fileSharing.upload(uploadFile, fileId));
  });
  if (fssUploadRequests.length) {
    toast.add({ severity: 'info', summary: 'Info', detail: 'Uploading files', life: 2000 });
    Promise.all(fssUploadRequests)
      .then((fssFiles) => {
        sendSmsMessage(message.value, fssFiles);
        message.value = '';
      })
      .catch((err) => {
        toast.add({ severity: 'error', summary: 'Error', detail: err.message ? err.message : 'Uploading files failed', life: 2000 });
      });
  } else {
    sendSmsMessage(message.value);
    message.value = '';
  }
}
function downloadFiles(smsMessage: SmsMessage) {
  toast.add({ severity: 'info', summary: 'Info', detail: 'Downloading files', life: 2000 });
  const downloadRequests: Promise<unknown>[] = [];
  smsMessage.files.forEach((fssFile) => {
    const downloadFilePromise = new Promise((resolve, reject) => {
      store.getSdkInstance
        .getFileSharing()
        .download(fssFile)
        .then((file) => {
          const fileHref = URL.createObjectURL(file);
          const link = document.createElement('a');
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
      toast.add({ severity: 'info', summary: 'Info', detail: 'Downloaded files', life: 2000 });
    })
    .catch((err) => {
      toast.add({ severity: 'error', summary: 'Error', detail: err.message ? err.message : 'Downloading files failed', life: 2000 });
    });
}

function deleteMessage(smsMessage: SmsMessage) {
  props.smsSession.deleteMessages([smsMessage.messageUid]);
}

function sendSmsMessage(message: string, fssFiles?: FssFile[]) {
  fileUploadRef?.value.files.splice(0, fileUploadRef?.value.files.length);
  props.smsSession.sendMessage(message, fssFiles).catch((err) => {
    toast.add({ severity: 'error', summary: 'Error', detail: err.message ? err.message : 'Sending message failed', life: 2000 });
  });
}

function lazyLoadMoreMessages(event: VirtualScrollerLazyEvent) {
  const position = event.last as number;
  if (position === sessionMessages.value.length) {
    props.smsSession.loadMoreMessages(sessionMessages.value[position - 1]);
  }
}
</script>

<style lang="css">
.sms-session {
  display: flex;
  flex-direction: column;
  justify-content: start;
  gap: 15px;
  flex-grow: 0.6;
}

.sms-messages-list {
  width: 100%;
  height: 100vh;
}

.sms-message-item {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}

.sms-message-buttons {
  display: flex;
  gap: 15px;
}

.sms-message-delete-button {
  height: 40px;
}

.sms-message-download-button {
  height: 40px;
}
</style>
