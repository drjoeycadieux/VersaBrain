import { Bot, User, Copy, Share, RotateCcw } from 'lucide-react';
import { Message } from '@/types/conversation';

interface MessageBubbleProps {
  message: Message;
  onCopy: (messageId: string) => void;
  onRegenerate?: (messageId: string) => void;
}

export function MessageBubble({ message, onCopy, onRegenerate }: MessageBubbleProps) {
  const isUser = message.type === 'user';
  const isStreaming = message.isStreaming;

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
    return date.toLocaleTimeString();
  };

  const renderContent = (content: string) => {
    if (!content) return null;

    // Simple code block detection and syntax highlighting
    const parts = content.split(/(```[\s\S]*?```)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('```') && part.endsWith('```')) {
        const code = part.slice(3, -3);
        const lines = code.split('\n');
        const language = lines[0].trim();
        const codeContent = lines.slice(1).join('\n');
        
        return (
          <div key={`code-${message.id}-${index}`} className="bg-code rounded-xl p-4 font-mono text-sm text-white overflow-x-auto my-3">
            <pre className="text-green-400">
              <code>{codeContent}</code>
            </pre>
          </div>
        );
      }
      
      return (
        <span key={`text-${message.id}-${index}`} className="whitespace-pre-wrap">
          {part}
        </span>
      );
    });
  };

  if (isUser) {
    return (
      <div className="flex items-start space-x-4 justify-end">
        <div className="flex-1 max-w-3xl">
          <div className="bg-primary rounded-2xl rounded-tr-sm p-5 text-white">
            <p className="leading-relaxed" data-testid={`message-content-${message.id}`}>
              {message.content}
            </p>
          </div>
          <div className="flex items-center justify-end space-x-2 mt-2 text-xs text-gray-500">
            <span data-testid={`timestamp-${message.id}`}>
              {formatTimestamp(message.timestamp)}
            </span>
            <button 
              className="hover:text-primary transition-colors"
              onClick={() => onCopy(message.id)}
              data-testid={`button-copy-${message.id}`}
            >
              <Copy className="w-3 h-3" />
            </button>
          </div>
        </div>
        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
          <User className="text-gray-600 w-4 h-4" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start space-x-4">
      <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
        {isStreaming ? (
          <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          <Bot className="text-white w-4 h-4" />
        )}
      </div>
      <div className="flex-1">
        <div className="bg-white rounded-2xl rounded-tl-sm p-5 shadow-sm border border-gray-100">
          <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed">
            {renderContent(message.content)}
            {isStreaming && (
              <span className="inline-block w-2 h-5 bg-primary animate-pulse ml-1" />
            )}
          </div>
        </div>
        <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
          {isStreaming ? (
            <>
              <RotateCcw className="w-3 h-3 animate-spin text-primary" />
              <span>Generating response...</span>
              {message.tokensGenerated && (
                <span data-testid={`tokens-generated-${message.id}`}>
                  {message.tokensGenerated} tokens
                </span>
              )}
            </>
          ) : (
            <>
              <span data-testid={`timestamp-${message.id}`}>
                {formatTimestamp(message.timestamp)}
              </span>
              <div className="flex items-center space-x-2">
                <button 
                  className="hover:text-primary transition-colors"
                  onClick={() => onCopy(message.id)}
                  data-testid={`button-copy-${message.id}`}
                >
                  <Copy className="w-3 h-3" /> Copy
                </button>
                <button 
                  className="hover:text-secondary transition-colors"
                  data-testid={`button-share-${message.id}`}
                >
                  <Share className="w-3 h-3" /> Share
                </button>
                {onRegenerate && (
                  <button 
                    className="hover:text-accent transition-colors"
                    onClick={() => onRegenerate(message.id)}
                    data-testid={`button-regenerate-${message.id}`}
                  >
                    <RotateCcw className="w-3 h-3" /> Regenerate
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
