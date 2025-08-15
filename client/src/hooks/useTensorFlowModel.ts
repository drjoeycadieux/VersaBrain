import { useState, useEffect } from 'react';
import { textGenerator } from '@/services/textGeneration';
import { ModelStatus } from '@/types/conversation';

export function useTensorFlowModel() {
  const [modelStatus, setModelStatus] = useState<ModelStatus>({
    status: 'loading',
    progress: 0,
    memoryUsage: '0MB',
    tokenCount: 0,
    maxTokens: 2048,
    modelName: 'GPT-2 (124M)'
  });

  useEffect(() => {
    const loadModel = async () => {
      try {
        setModelStatus(prev => ({ ...prev, status: 'loading', progress: 0 }));
        
        await textGenerator.loadModel((progress) => {
          setModelStatus(prev => ({ ...prev, progress }));
        });

        setModelStatus(prev => ({
          ...prev,
          status: 'ready',
          progress: 100,
          memoryUsage: textGenerator.getMemoryUsage(),
          modelName: `GPT-2 (124M) - ${textGenerator.getBackendInfo()}`
        }));
      } catch (error) {
        console.error('Failed to load model:', error);
        setModelStatus(prev => ({ ...prev, status: 'error' }));
      }
    };

    loadModel();
  }, []);

  const updateTokenCount = (count: number) => {
    setModelStatus(prev => ({ ...prev, tokenCount: count }));
  };

  return {
    modelStatus,
    updateTokenCount,
    isReady: modelStatus.status === 'ready'
  };
}
