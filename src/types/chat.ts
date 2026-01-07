export type Sender = "user" | "bot";

export interface ChatMessage {
  from: Sender;
  text: string;
}
