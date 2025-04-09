import { Call } from "@bicomsystems/bicom-sdk";
import { Conference } from "@bicomsystems/bicom-sdk";

export type CallModel = {
  call: Call;
  conference: Conference | undefined;
};
