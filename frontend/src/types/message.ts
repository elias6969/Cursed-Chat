export type Sender = "me" | "them";

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  sentAt: number;
}
