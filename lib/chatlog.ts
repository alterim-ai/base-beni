import { getConnection } from "./database";
import crypto from "crypto";
import { MemoryCore } from "./memorycore";

export interface ChatLogData {
  id?: number;
  memorycore?: MemoryCore;
  message: string;
  speaker: "user" | "ai";
  created_at?: Date;
  updated_at?: Date;
}

export class ChatLog {
  id?: number;
  memorycore: MemoryCore;
  message: string;
  speaker: "user" | "ai";
  created_at?: Date;
  updated_at?: Date;

  constructor(data: ChatLogData) {
    this.id = data.id;
    this.memorycore = data.memorycore!;
    this.message = data.message;
    this.speaker = data.speaker;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
  }

  static async createNew(
    memorycoreid: number,
    message: string,
    speaker: "user" | "ai"
  ): Promise<ChatLog> {
    try {
      const db = getConnection();
      const [result] = (await db.execute(
        "INSERT INTO chat_log (memorycore, message, speaker, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())",
        [memorycoreid, message, speaker]
      )) as any[];

      return new ChatLog({
        id: result.insertId,
        message,
        speaker,
        created_at: new Date(),
        updated_at: new Date(),
      });
    } catch (error) {
      console.error("Error creating new chat log:", error);
      throw error;
    }
  }
}
