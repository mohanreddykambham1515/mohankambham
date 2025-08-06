import { useState, useCallback } from 'react';
import { CommandResult, CommandStep } from '../../../server/voice-command-processor';

export function useBrowserAutomation() {
  const [isExecuting, setIsExecuting] = useState(false);
  const [currentStep, setCurrentStep] = useState<string>('');
  const [executedSteps, setExecutedSteps] = useState<string[]>([]);

  const executeAutomation = useCallback(async (result: CommandResult) => {
    if (!result.success) {
      console.error('Command failed:', result.message);
      setCurrentStep(`Automation failed: ${result.message}`);
      return;
    }

    setIsExecuting(true);
    setExecutedSteps([]);

    try {
      const url = result.steps?.[0]?.target || result.url;
      if (url) {
        window.open(url, '_blank');
        
        if (result.steps && result.steps.length > 0) {
          const stepDescriptions = result.steps.map(step => step.description);
          setExecutedSteps(stepDescriptions);
          setCurrentStep('Browser automation complete - follow the instructions in the new window');
        } else {
          setCurrentStep('Website opened successfully.');
        }
      } else {
        setCurrentStep('Failed to open URL.');
      }
    } catch (error) {
      console.error('Automation error:', error);
      setCurrentStep('Automation failed - an unexpected error occurred.');
    } finally {
      setIsExecuting(false);
    }
  }, []);

  const executeStepsWithInstructions = useCallback(async (steps: CommandStep[]) => {
    if (!steps || steps.length === 0) return;

    setIsExecuting(true);
    setExecutedSteps([]);

    const instructions = steps.map(step => {
      switch (step.type) {
        case 'navigate':
          return `1. Navigate to ${step.target}`;
        case 'search':
          return `2. Find the search box and type: "${step.value}"`;
        case 'click':
          return `3. Click the search or submit button`;
        case 'wait':
          return `4. Wait for the page to load`;
        case 'type':
          return `5. Type: "${step.value}"`;
        default:
          return step.description;
      }
    });

    setExecutedSteps(instructions);
    setCurrentStep('Instructions ready - check the steps below');
    setIsExecuting(false);
  }, []);

  const reset = useCallback(() => {
    setIsExecuting(false);
    setCurrentStep('');
    setExecutedSteps([]);
  }, []);

  return {
    isExecuting,
    currentStep,
    executedSteps,
    executeAutomation,
    executeStepsWithInstructions,
    reset
  };
}