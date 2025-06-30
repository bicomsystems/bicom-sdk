import {
  CallHistory,
  SmsMessage,
  SmsSessionInfo,
} from "@bicomsystems/bicom-sdk";
import Dexie, { EntityTable, Table } from "dexie";

class MyAppDb extends Dexie {
  callHistory!: Table<CallHistory, number>;
  smsSessions!: EntityTable<SmsSessionInfo, "sessionId">;
  smsMessages!: EntityTable<SmsMessage, "messageUid">;

  constructor() {
    super("MyAppDB");
    this.version(1).stores({
      callHistory:
        "id, calls, lastDeleted, missedCallsCount, syncTimestamp, extension",
      smsSessions: "sessionId, remoteNumber",
      smsMessages: "[messageUid+sessionId]",
    });
  }
}

export const db = new MyAppDb();
