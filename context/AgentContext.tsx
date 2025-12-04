// context/AgentContext.tsx
import React, { createContext, useState, useContext, ReactNode, useEffect, useCallback } from 'react';
import { AIAgent, GeneratedTool, BuiltInTool } from '../types';
import { AI_AGENTS, BUILT_IN_TOOLS, EXAMPLE_GENERATED_TOOL } from '../constants';

interface AgentContextType {
  aiAgents: AIAgent[];
  builtInTools: BuiltInTool[];
  generatedTools: GeneratedTool[];
  addGeneratedTool: (tool: GeneratedTool) => void;
  updateGeneratedTool: (tool: GeneratedTool) => void;
  deleteGeneratedTool: (id: string) => void;
  getAgentById: (id: string) => AIAgent | undefined;
  getToolById: (id: string) => BuiltInTool | GeneratedTool | undefined;
}

const AgentContext = createContext<AgentContextType | undefined>(undefined);

interface AgentProviderProps {
  children: ReactNode;
}

export const AgentProvider: React.FC<AgentProviderProps> = ({ children }) => {
  const [aiAgents, setAiAgents] = useState<AIAgent[]>(AI_AGENTS);
  const [builtInTools, setBuiltInTools] = useState<BuiltInTool[]>(BUILT_IN_TOOLS);
  const [generatedTools, setGeneratedTools] = useState<GeneratedTool[]>(() => {
    if (typeof window !== 'undefined') {
      const savedTools = localStorage.getItem('generatedTools');
      return savedTools ? JSON.parse(savedTools) : [EXAMPLE_GENERATED_TOOL];
    }
    return [EXAMPLE_GENERATED_TOOL];
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('generatedTools', JSON.stringify(generatedTools));
    }
  }, [generatedTools]);

  const addGeneratedTool = useCallback((tool: GeneratedTool) => {
    setGeneratedTools((prevTools) => [...prevTools, tool]);
  }, []);

  const updateGeneratedTool = useCallback((updatedTool: GeneratedTool) => {
    setGeneratedTools((prevTools) =>
      prevTools.map((tool) => (tool.id === updatedTool.id ? updatedTool : tool))
    );
  }, []);

  const deleteGeneratedTool = useCallback((id: string) => {
    setGeneratedTools((prevTools) => prevTools.filter((tool) => tool.id !== id));
  }, []);

  const getAgentById = useCallback((id: string) => {
    return aiAgents.find((agent) => agent.id === id);
  }, [aiAgents]);

  const getToolById = useCallback((id: string) => {
    const builtIn = builtInTools.find((tool) => tool.id === id);
    if (builtIn) return builtIn;
    return generatedTools.find((tool) => tool.id === id);
  }, [builtInTools, generatedTools]);

  return (
    <AgentContext.Provider
      value={{
        aiAgents,
        builtInTools,
        generatedTools,
        addGeneratedTool,
        updateGeneratedTool,
        deleteGeneratedTool,
        getAgentById,
        getToolById,
      }}
    >
      {children}
    </AgentContext.Provider>
  );
};

export const useAgent = () => {
  const context = useContext(AgentContext);
  if (context === undefined) {
    throw new Error('useAgent must be used within an AgentProvider');
  }
  return context;
};
