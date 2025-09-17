import type { Message } from "./message";

export interface Conversation {
  id: string;
  title: string; // derived from first message content
  messages: Message[];
  systemMessage: string;
  createdAt: Date;
  updatedAt: Date;
}
