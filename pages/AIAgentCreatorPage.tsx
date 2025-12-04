// pages/AIAgentCreatorPage.tsx
import React, { useState, useCallback } from 'react';
import Textarea from '../components/Textarea';
import Button from '../components/Button';
import Alert from '../components/Alert';
import { geminiService } from '../services/geminiService';
import { useAgent } from '../context/AgentContext';
import { GeneratedTool } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';

const AIAgentCreatorPage: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const { addGeneratedTool } = useAgent();

  const handleCreateTool = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please provide a description for your custom SEO tool.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const newTool: GeneratedTool = await geminiService.generateTool(prompt);
      addGeneratedTool(newTool);
      setSuccessMessage(`Tool "${newTool.name}" created successfully! You can find it on the AI Tools page.`);
      setPrompt(''); // Clear prompt after successful creation
    } catch (err: any) {
      setError(err.message || 'Failed to create tool. Please try again with a more detailed prompt.');
    } finally {
      setLoading(false);
    }
  }, [prompt, addGeneratedTool]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 transition-colors duration-300">
      <h1 className="text-4xl md:text-5xl font-extrabold text-text text-center mb-8">
        AI Agent Creator
      </h1>
      <p className="text-lg md:text-xl text-text-secondary text-center max-w-3xl mx-auto mb-12">
        Describe your ideal SEO utility or AI agent in natural language, and our AI Tool Builder Agent will dynamically create it for you. From simple meta tag generators to complex content analyzers, the possibilities are endless.
      </p>

      <div className="max-w-3xl mx-auto bg-secondary p-8 rounded-xl shadow-lg border border-secondary">
        <h2 className="text-2xl font-bold text-text mb-6">Describe Your Custom AI Tool</h2>
        <Textarea
          id="tool-prompt"
          label="Tool Description"
          placeholder="e.g., 'Create a keyword difficulty checker that takes a keyword as input and tells me its difficulty score on a scale of 1-100.' or 'Build a content topic generator that provides 5 unique blog post ideas related to a given industry.'"
          rows={8}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={loading}
        />

        {error && <Alert type="error" message={error} onClose={() => setError(null)} className="mb-4" />}
        {successMessage && <Alert type="success" message={successMessage} onClose={() => setSuccessMessage(null)} className="mb-4" />}

        <Button
          onClick={handleCreateTool}
          className="w-full mt-4"
          loading={loading}
          disabled={loading || !prompt.trim()}
        >
          {loading ? 'Generating Tool...' : 'Generate Custom AI Tool'}
        </Button>

        {loading && (
          <div className="mt-6 flex flex-col items-center justify-center">
            <LoadingSpinner size="md" />
            <p className="text-text-secondary mt-2 text-center">
              Our AI Agent is building your tool. This might take a moment.
              Please ensure you have a valid API key selected if prompted.
            </p>
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline mt-2 text-sm">
              Billing Information
            </a>
          </div>
        )}

      </div>

      <div className="mt-16 text-center text-text-secondary max-w-2xl mx-auto">
        <h3 className="text-xl font-semibold text-text mb-4">How it Works:</h3>
        <p className="mb-4">
          Our AI Tool Builder Agent interprets your natural language description to understand the tool's purpose, required inputs, and expected outputs. It then designs a functional blueprint, including an `agentPromptTemplate` that our other AI agents will use to execute the tool's logic.
        </p>
        <p className="mb-4">
          The generated tool's interface will automatically appear on your <a href="#/tools" className="text-primary hover:underline">AI Tools page</a>, ready for use. You can manage your custom tools from the <a href="#/dashboard/tools" className="text-primary hover:underline">Dashboard</a>.
        </p>
      </div>
    </div>
  );
};

export default AIAgentCreatorPage;