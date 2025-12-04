// types.ts
import React from 'react';

export interface NavLink {
  name: string;
  path: string;
  requiresAuth?: boolean;
}

export interface AIPrompt {
  model: string;
  prompt: string;
  temperature?: number;
  topP?: number;
  topK?: number;
}

export interface BuiltInTool {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  path: string;
}

export interface AIPart {
  inlineData?: {
    mimeType: string;
    data: string;
  };
  text?: string;
  functionCall?: {
    name: string;
    args: Record<string, unknown>;
  };
}

export interface GeneratedToolInput {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'file' | 'select';
  placeholder?: string;
  options?: string[]; // For 'select' type
}

export interface GeneratedToolOutput {
  id: string;
  label: string;
  displayType: 'text' | 'code' | 'image' | 'list' | 'html'; // How to render the output
}

export interface GeneratedTool {
  id: string;
  name: string;
  description: string;
  inputs: GeneratedToolInput[];
  outputs: GeneratedToolOutput[];
  // This prompt will be used to invoke the AI agent for this tool's specific logic
  agentPromptTemplate: string;
}

export interface AIAgent {
  id: string;
  name: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  author: string;
  date: string;
  excerpt: string;
  imageUrl: string;
  content: string; // Markdown content
}

export interface AnalyticsData {
  traffic: { date: string; value: number }[];
  seoScore: { date: string; value: number }[];
  toolUsage: { name: string; count: number }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export enum ThemeColor {
  Primary = '--color-primary',
  Secondary = '--color-secondary',
  Accent = '--color-accent',
  Background = '--color-background',
  Text = '--color-text',
  TextSecondary = '--color-text-secondary',
}