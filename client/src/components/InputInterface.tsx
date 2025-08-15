import { useState, useRef, useEffect } from 'react';
import { Send, Shield } from 'lucide-react';
import { ModelConfig } from '@/types/conversation';

interface InputInterfaceProps {
  onSubmit: (prompt: string, config: ModelConfig) => void;
  isGenerating: boolean;
  isModelReady: boolean;
}

export function InputInterface({ onSubmit, isGenerating, isModelReady }: InputInterfaceProps) {
  const [input, setInput] = useState('');
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(500);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isGenerating || !isModelReady) return;

    onSubmit(input.trim(), { temperature, maxTokens });
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 128) + 'px';
    }
  }, [input]);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-light-grey border-t border-gray-200">
      <div className="max-w-4xl mx-auto px-6 py-4">
        <form className="relative" onSubmit={handleSubmit}>
          <div className="flex items-end space-x-4">
            <div className="flex-1">
              <div className="relative">
                <textarea 
                  ref={textareaRef}
                  placeholder="Ask VersaLLM anything..." 
                  className="w-full resize-none rounded-2xl border border-gray-300 px-4 py-3 pr-16 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200 min-h-[52px] max-h-32"
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isGenerating || !isModelReady}
                  data-testid="input-prompt"
                />
                <div className="absolute right-3 bottom-3 flex items-center space-x-2">
                  <span className="text-xs text-gray-400 font-mono" data-testid="text-character-count">
                    {input.length}/2000
                  </span>
                  <button 
                    type="submit" 
                    className="w-8 h-8 bg-primary hover:bg-primary/90 text-white rounded-xl flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!input.trim() || isGenerating || !isModelReady}
                    data-testid="button-submit"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Input Controls */}
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <label className="text-gray-600">Temperature:</label>
                <input 
                  type="range" 
                  min="0.1" 
                  max="1.0" 
                  step="0.1" 
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-20 accent-primary"
                  data-testid="input-temperature"
                />
                <span className="text-gray-500 font-mono w-8" data-testid="text-temperature-value">
                  {temperature}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <label className="text-gray-600">Max tokens:</label>
                <input 
                  type="number" 
                  min="50" 
                  max="2048" 
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                  className="w-20 px-2 py-1 text-sm border border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  data-testid="input-max-tokens"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-xs text-gray-500">
              <Shield className="w-4 h-4 text-secondary" />
              <span>Processing locally in browser</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
