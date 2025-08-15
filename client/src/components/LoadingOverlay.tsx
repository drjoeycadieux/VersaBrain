import { ModelStatus } from '@/types/conversation';

interface LoadingOverlayProps {
  modelStatus: ModelStatus;
  isVisible: boolean;
}

export function LoadingOverlay({ modelStatus, isVisible }: LoadingOverlayProps) {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50">
      <div className="flex items-center justify-center h-full">
        <div className="bg-white rounded-2xl p-8 max-w-sm mx-4 text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" />
          </div>
          <h3 className="text-lg font-semibold text-dark-grey mb-2">Loading Model</h3>
          <p className="text-gray-600 text-sm mb-4">Initializing TensorFlow.js model...</p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${modelStatus.progress || 0}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2" data-testid="text-loading-progress">
            Loading weights... {modelStatus.progress || 0}%
          </p>
        </div>
      </div>
    </div>
  );
}
