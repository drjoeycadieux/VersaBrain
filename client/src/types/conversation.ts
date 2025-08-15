export interface Message {
  id: string;
  content: string;
  timestamp: Date;
  type: 'user' | 'assistant';
  isStreaming?: boolean;
  tokensGenerated?: number;
}

export interface Conversation {
  id: string;
  messages: Message[];
  createdAt: Date;
}

export interface ModelConfig {
  temperature: number;
  maxTokens: number;
}

export interface ModelStatus {
  status: 'loading' | 'ready' | 'error';
  progress?: number;
  memoryUsage?: string;
  tokenCount?: number;
  maxTokens?: number;
  modelName?: string;
}
