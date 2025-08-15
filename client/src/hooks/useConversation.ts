import { useState, useCallback } from 'react';
import { Message, Conversation, ModelConfig } from '@/types/conversation';
import { textGenerator } from '@/services/textGeneration';

export function useConversation() {
  const [conversation, setConversation] = useState<Conversation>({
    id: 'default',
    messages: [],
    createdAt: new Date()
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [currentResponse, setCurrentResponse] = useState('');

  const addMessage = useCallback((content: string, type: 'user' | 'assistant') => {
    const message: Message = {
      id: `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      content,
      timestamp: new Date(),
      type
    };

    setConversation(prev => ({
      ...prev,
      messages: [...prev.messages, message]
    }));

    return message.id;
  }, []);

  const updateMessage = useCallback((messageId: string, content: string) => {
    setConversation(prev => ({
      ...prev,
      messages: prev.messages.map(msg =>
        msg.id === messageId ? { ...msg, content } : msg
      )
    }));
  }, []);

  const generateResponse = useCallback(async (prompt: string, config: ModelConfig) => {
    if (!textGenerator.isModelReady()) {
      throw new Error('Model not ready');
    }

    setIsGenerating(true);
    setCurrentResponse('');

    // Add user message
    addMessage(prompt, 'user');

    // Add assistant message placeholder
    const assistantMessageId = addMessage('', 'assistant');

    try {
      let fullResponse = '';
      let tokenCount = 0;

      for await (const chunk of textGenerator.generateText(prompt, config)) {
        fullResponse += chunk;
        tokenCount += chunk.split(/\s+/).length;
        setCurrentResponse(fullResponse);
        updateMessage(assistantMessageId, fullResponse);

        // Update token count in message
        setConversation(prev => ({
          ...prev,
          messages: prev.messages.map(msg =>
            msg.id === assistantMessageId 
              ? { ...msg, tokensGenerated: tokenCount, isStreaming: true }
              : msg
          )
        }));
      }

      // Mark streaming as complete
      setConversation(prev => ({
        ...prev,
        messages: prev.messages.map(msg =>
          msg.id === assistantMessageId 
            ? { ...msg, isStreaming: false }
            : msg
        )
      }));

    } catch (error) {
      console.error('Generation error:', error);
      updateMessage(assistantMessageId, 'Sorry, I encountered an error while generating the response.');
    } finally {
      setIsGenerating(false);
      setCurrentResponse('');
    }
  }, [addMessage, updateMessage]);

  const clearConversation = useCallback(() => {
    setConversation({
      id: Date.now().toString(),
      messages: [],
      createdAt: new Date()
    });
    setCurrentResponse('');
    setIsGenerating(false);
  }, []);

  const copyMessage = useCallback((messageId: string) => {
    const message = conversation.messages.find(msg => msg.id === messageId);
    if (message && navigator.clipboard) {
      navigator.clipboard.writeText(message.content);
    }
  }, [conversation.messages]);

  return {
    conversation,
    isGenerating,
    currentResponse,
    generateResponse,
    clearConversation,
    copyMessage
  };
}
