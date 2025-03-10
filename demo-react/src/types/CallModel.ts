import { Call } from "bicom-sdk";
import { Conference } from "../../../sdk/src/types/Conference";

export type CallModel = {
  call: Call;
  conference: Conference | undefined;
};
