
export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
}

export interface GroundingMetadata {
  groundingChunks?: Array<{
    web?: {
      uri: string;
      title: string;
    };
  }>;
}
