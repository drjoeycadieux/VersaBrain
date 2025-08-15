import { useEffect, useRef } from 'react';
import { Bot } from 'lucide-react';
import { Conversation } from '@/types/conversation';
import { MessageBubble } from './MessageBubble';

interface ConversationContainerProps {
  conversation: Conversation;
  onCopyMessage: (messageId: string) => void;
  onRegenerateMessage?: (messageId: string) => void;
}

export function ConversationContainer({ 
  conversation, 
  onCopyMessage, 
  onRegenerateMessage 
}: ConversationContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll to bottom when new messages are added
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [conversation.messages]);

  return (
    <main className="max-w-4xl mx-auto px-6 py-6">
      <div className="space-y-6 pb-32" ref={containerRef} data-testid="conversation-container">
        
        {/* Welcome Message */}
        <div className="flex items-start space-x-4">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
            <Bot className="text-white w-4 h-4" />
          </div>
          <div className="flex-1">
            <div className="bg-white rounded-2xl rounded-tl-sm p-5 shadow-sm border border-gray-100">
              <p className="text-gray-700 leading-relaxed">
                Welcome to VersaLLM! I'm your browser-based language model powered by TensorFlow.js. 
                I can help you with writing, coding, analysis, and creative tasks. All processing happens 
                locally in your browser for privacy and speed.
              </p>
              <div className="mt-4 p-4 bg-gray-50 rounded-xl">
                <h4 className="font-medium text-sm text-gray-800 mb-2">Try asking me:</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <div>• "Write a Python function to sort a list"</div>
                  <div>• "Explain quantum computing in simple terms"</div>
                  <div>• "Create a haiku about technology"</div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-2 text-xs text-gray-500">
              <span>Model: VersaLLM-7B</span>
              <span>•</span>
              <span>Just now</span>
            </div>
          </div>
        </div>

        {/* Conversation Messages */}
        {conversation.messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            onCopy={onCopyMessage}
            onRegenerate={onRegenerateMessage}
          />
        ))}
      </div>
    </main>
  );
}
