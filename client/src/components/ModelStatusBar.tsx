import { Cpu } from 'lucide-react';
import { ModelStatus } from '@/types/conversation';

interface ModelStatusBarProps {
  modelStatus: ModelStatus;
}

export function ModelStatusBar({ modelStatus }: ModelStatusBarProps) {
  return (
    <div className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-primary/20">
      <div className="max-w-4xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Cpu className="text-primary w-4 h-4" />
              <span className="text-sm font-medium">TensorFlow.js Model:</span>
              <span className="text-sm text-gray-600" data-testid="text-model-name">
                {modelStatus.modelName}
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-sm">
            <span>
              Memory: <span className="font-mono text-code" data-testid="text-memory-usage">
                {modelStatus.memoryUsage}
              </span>
            </span>
            <span>
              Tokens: <span className="font-mono text-code" data-testid="text-token-count">
                {modelStatus.tokenCount}/{modelStatus.maxTokens}
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
