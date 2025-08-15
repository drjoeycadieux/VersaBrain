import { Brain, Fan } from 'lucide-react';
import { ModelStatus } from '@/types/conversation';

interface AppHeaderProps {
  modelStatus: ModelStatus;
  onClearConversation: () => void;
}

export function AppHeader({ modelStatus, onClearConversation }: AppHeaderProps) {
  const getStatusColor = () => {
    switch (modelStatus.status) {
      case 'loading': return 'bg-yellow-500 animate-pulse';
      case 'ready': return 'bg-secondary';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-400';
    }
  };

  const getStatusText = () => {
    switch (modelStatus.status) {
      case 'loading': return 'Loading Model...';
      case 'ready': return 'Model Ready';
      case 'error': return 'Model Error';
      default: return 'Unknown Status';
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <Brain className="text-white w-4 h-4" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-dark-grey">VersaLLM</h1>
              <p className="text-xs text-gray-500">Browser-based Language Model</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${getStatusColor()}`} />
              <span className="text-sm text-gray-600" data-testid="model-status">
                {getStatusText()}
              </span>
            </div>
            <button 
              className="p-2 text-gray-500 hover:text-primary transition-colors"
              onClick={onClearConversation}
              data-testid="button-clear-conversation"
            >
              <Fan className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
