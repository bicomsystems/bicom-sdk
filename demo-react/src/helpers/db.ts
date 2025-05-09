import { CallHistory } from "@bicomsystems/bicom-sdk";
import Dexie, { Table } from "dexie";

class MyAppDb extends Dexie {
  callHistory!: Table<CallHistory, number>;

  constructor() {
    super("MyAppDB");
    this.version(1).stores({
      callHistory:
        "id, calls, lastDeleted, missedCallsCount, syncTimestamp, extension",
    });
  }
}

export const db = new MyAppDb();
