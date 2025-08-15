import { AppHeader } from '@/components/AppHeader';
import { ModelStatusBar } from '@/components/ModelStatusBar';
import { ConversationContainer } from '@/components/ConversationContainer';
import { InputInterface } from '@/components/InputInterface';
import { LoadingOverlay } from '@/components/LoadingOverlay';
import { useTensorFlowModel } from '@/hooks/useTensorFlowModel';
import { useConversation } from '@/hooks/useConversation';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const { modelStatus, updateTokenCount, isReady } = useTensorFlowModel();
  const { conversation, isGenerating, generateResponse, clearConversation, copyMessage } = useConversation();
  const { toast } = useToast();

  const handleSubmit = async (prompt: string, config: { temperature: number; maxTokens: number }) => {
    try {
      await generateResponse(prompt, config);
      updateTokenCount(conversation.messages.length * 50); // Rough estimate
    } catch (error) {
      console.error('Error generating response:', error);
      toast({
        title: "Error",
        description: "Failed to generate response. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleCopyMessage = (messageId: string) => {
    copyMessage(messageId);
    toast({
      title: "Copied!",
      description: "Message copied to clipboard.",
    });
  };

  const handleClearConversation = () => {
    clearConversation();
    toast({
      title: "Conversation cleared",
      description: "Started a new conversation.",
    });
  };

  return (
    <div className="min-h-screen bg-light-grey">
      <AppHeader 
        modelStatus={modelStatus}
        onClearConversation={handleClearConversation}
      />
      <ModelStatusBar modelStatus={modelStatus} />
      <ConversationContainer 
        conversation={conversation}
        onCopyMessage={handleCopyMessage}
      />
      <InputInterface 
        onSubmit={handleSubmit}
        isGenerating={isGenerating}
        isModelReady={isReady}
      />
      <LoadingOverlay 
        modelStatus={modelStatus}
        isVisible={modelStatus.status === 'loading'}
      />
    </div>
  );
}
