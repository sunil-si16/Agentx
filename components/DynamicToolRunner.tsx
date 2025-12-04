// components/DynamicToolRunner.tsx
import React, { useState, useCallback } from 'react';
import { GeneratedTool, AIPart, GeneratedToolInput, GeneratedToolOutput } from '../types';
import Button from './Button';
import Input from './Input';
import Textarea from './Textarea';
import Label from './Label';
import Alert from './Alert';
import LoadingSpinner from './LoadingSpinner';
import { geminiService } from '../services/geminiService';
import { blobToBase64 } from '../utils/base64';

interface DynamicToolRunnerProps {
  tool: GeneratedTool;
  className?: string;
}

const DynamicToolRunner: React.FC<DynamicToolRunnerProps> = ({ tool, className = '' }) => {
  const [inputValues, setInputValues] = useState<Record<string, any>>(() =>
    tool.inputs.reduce((acc, input) => ({ ...acc, [input.id]: '' }), {})
  );
  const [outputResults, setOutputResults] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setInputValues((prev) => ({ ...prev, [id]: value }));
  }, []);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>, inputId: string) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const base64 = await blobToBase64(file);
        setInputValues((prev) => ({ ...prev, [inputId]: base64 }));
        // Optionally store mime type if needed for Gemini's AIPart
        // setInputValues((prev) => ({ ...prev, [`${inputId}MimeType`]: file.type }));
      } catch (err) {
        setError(`Failed to read file: ${(err as Error).message}`);
        setInputValues((prev) => ({ ...prev, [inputId]: '' }));
      }
    } else {
      setInputValues((prev) => ({ ...prev, [inputId]: '' }));
    }
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setOutputResults({});

    try {
      const responseText = await geminiService.runGeneratedTool(tool, inputValues);
      
      let parsedOutput: Record<string, any> = {};
      try {
        parsedOutput = JSON.parse(responseText);
      } catch (jsonError) {
        // If it's not JSON, treat the whole response as a single output
        parsedOutput = { defaultOutput: responseText };
        if (tool.outputs.length === 1 && tool.outputs[0].id === 'defaultOutput') {
          // If the tool explicitly expects a single default output, map it.
        } else {
          // If the tool expects structured output but got plain text, log warning and set it
          console.warn("AI returned plain text but structured JSON output was expected. Displaying raw text.");
          // Create a fallback output for cases where JSON parsing fails but there's a single text output expected
          if (tool.outputs.length > 0) {
            parsedOutput[tool.outputs[0].id] = responseText;
          } else {
            // No specific outputs defined, just show raw response
            setOutputResults({ rawResponse: responseText });
            return;
          }
        }
      }

      const resultsToDisplay: Record<string, any> = {};
      tool.outputs.forEach(outputDef => {
        if (outputDef.id === 'defaultOutput' && parsedOutput['defaultOutput']) {
          resultsToDisplay[outputDef.id] = parsedOutput['defaultOutput'];
        } else if (parsedOutput[outputDef.id] !== undefined) {
          resultsToDisplay[outputDef.id] = parsedOutput[outputDef.id];
        } else {
          // Fallback if the expected output ID is not found in parsed JSON
          // Attempt to map a single, unstructured response if only one output is defined
          if (tool.outputs.length === 1 && typeof parsedOutput === 'string') {
             resultsToDisplay[outputDef.id] = parsedOutput;
          } else {
            resultsToDisplay[outputDef.id] = `Output for "${outputDef.label}" not found or malformed.`;
          }
        }
      });
      setOutputResults(resultsToDisplay);

    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred while running the tool.');
    } finally {
      setLoading(false);
    }
  }, [tool, inputValues]);


  const renderInput = useCallback((input: GeneratedToolInput) => {
    const commonProps = {
      id: input.id,
      label: input.label,
      placeholder: input.placeholder,
      value: inputValues[input.id],
      onChange: handleInputChange,
      disabled: loading,
    };

    switch (input.type) {
      case 'textarea':
        return <Textarea {...commonProps} rows={5} key={input.id} />;
      case 'file':
        return (
          <div key={input.id} className="mb-4">
            <Label htmlFor={input.id}>{input.label}</Label>
            <input
              type="file"
              id={input.id}
              className="block w-full text-text-secondary text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary/90"
              onChange={(e) => handleFileChange(e, input.id)}
              disabled={loading}
            />
          </div>
        );
      case 'select':
        return (
          <div key={input.id} className="mb-4">
            <Label htmlFor={input.id}>{input.label}</Label>
            <select
              {...commonProps}
              className="block w-full px-4 py-2 bg-background border border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200"
            >
              {input.options?.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        );
      case 'text':
      case 'number':
      default:
        return <Input {...commonProps} type={input.type} key={input.id} />;
    }
  }, [inputValues, loading, handleInputChange, handleFileChange]);

  const renderOutput = useCallback((output: GeneratedToolOutput, value: any) => {
    if (value === undefined || value === null || value === '') {
      return <p className="text-text-secondary italic">No output generated for "{output.label}".</p>;
    }
    switch (output.displayType) {
      case 'code':
        return (
          <pre className="bg-secondary p-4 rounded-lg overflow-x-auto text-sm">
            <code className="text-text-secondary">{typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value)}</code>
          </pre>
        );
      case 'image':
        // Assuming value is a base64 string
        return (
          <img
            src={`data:image/png;base64,${value}`}
            alt={output.label}
            className="max-w-full h-auto rounded-lg shadow-md"
          />
        );
      case 'list':
        // Assuming value is an array or comma-separated string
        const listItems = Array.isArray(value) ? value : String(value).split(',').map(item => item.trim());
        return (
          <ul className="list-disc list-inside text-text-secondary text-sm space-y-1">
            {listItems.map((item: string, index: number) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        );
      case 'html':
        return <div className="prose dark:prose-invert" dangerouslySetInnerHTML={{ __html: value }} />;
      case 'text':
      default:
        return <p className="text-text-secondary">{String(value)}</p>;
    }
  }, []);

  return (
    <div className={`p-8 bg-secondary rounded-xl shadow-lg border border-secondary ${className}`}>
      <h2 className="text-3xl font-bold text-text mb-4">{tool.name}</h2>
      <p className="text-text-secondary mb-8">{tool.description}</p>

      <form onSubmit={handleSubmit} className="space-y-6 mb-8">
        <h3 className="text-xl font-semibold text-text border-b border-secondary pb-2 mb-4">Inputs</h3>
        {tool.inputs.map(renderInput)}
        <Button type="submit" className="w-full" loading={loading} disabled={loading}>
          {loading ? 'Running Tool...' : 'Run Tool'}
        </Button>
      </form>

      {error && <Alert type="error" message={error} onClose={() => setError(null)} className="mb-8" />}

      {loading && (
        <div className="flex flex-col items-center justify-center p-8">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-text-secondary">AI Agent is processing...</p>
        </div>
      )}

      {!loading && Object.keys(outputResults).length > 0 && (
        <div className="mt-8 space-y-6">
          <h3 className="text-xl font-semibold text-text border-b border-secondary pb-2 mb-4">Output</h3>
          {tool.outputs.map((outputDef) => (
            <div key={outputDef.id}>
              <h4 className="text-lg font-medium text-text mb-2">{outputDef.label}</h4>
              {renderOutput(outputDef, outputResults[outputDef.id])}
            </div>
          ))}
        </div>
      )}

      {!loading && Object.keys(outputResults).length === 0 && !error && (
        <p className="text-text-secondary text-center mt-8 italic">Run the tool to see results.</p>
      )}
    </div>
  );
};

export default DynamicToolRunner;