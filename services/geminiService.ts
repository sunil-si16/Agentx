// services/geminiService.ts
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { AIPrompt, AIPart, GeneratedTool, GeneratedToolInput, GeneratedToolOutput } from '../types';

// Helper to initialize GoogleGenAI safely (prevents creating new instance too often)
let aiInstance: GoogleGenAI | null = null;
const getGeminiClient = (): GoogleGenAI => {
  // Always create a new instance to ensure it uses the latest process.env.API_KEY
  // in case the user changes it via window.aistudio.openSelectKey()
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const geminiService = {
  /**
   * Generates content using the Gemini API.
   * @param promptConfig Configuration for the Gemini prompt.
   * @param parts Array of content parts (text, image data, etc.).
   * @param responseSchema Optional schema for JSON response.
   * @returns A Promise resolving to the generated content response.
   */
  generateContent: async (
    promptConfig: AIPrompt,
    parts: AIPart[],
    responseSchema?: object,
    tools?: any[],
  ): Promise<GenerateContentResponse> => {
    // Check for API key availability, especially for paid models or tools
    if (typeof window !== 'undefined' && (window as any).aistudio && (window as any).aistudio.hasSelectedApiKey) {
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        console.warn('API key not selected. Opening key selection dialog.');
        // Assuming openSelectKey() will eventually lead to a key being available
        // The GoogleGenAI instance will be recreated with the new key on the next call
        (window as any).aistudio.openSelectKey();
        throw new Error("API key not selected. Please select your API key.");
      }
    }
    const ai = getGeminiClient();

    try {
      const config: any = {
        temperature: promptConfig.temperature ?? 0.9,
        topP: promptConfig.topP ?? 0.95,
        topK: promptConfig.topK ?? 64,
      };

      if (responseSchema) {
        config.responseMimeType = "application/json";
        config.responseSchema = responseSchema;
      }
      if (tools && tools.length > 0) {
        config.tools = tools;
      }

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: promptConfig.model,
        contents: [{ parts: parts }],
        config: config,
      });

      // Simple error handling for empty responses
      if (!response || !response.text) {
        throw new Error("Empty or malformed response from Gemini API.");
      }

      return response;
    } catch (error: any) {
      console.error('Error generating content:', error);
      // Specific handling for API key not found error (common in AISTudio)
      if (error.message && error.message.includes("Requested entity was not found.")) {
        console.warn("API key might be invalid or not selected for the model. Prompting user to select key.");
        if (typeof window !== 'undefined' && (window as any).aistudio && (window as any).aistudio.openSelectKey) {
          (window as any).aistudio.openSelectKey();
        }
        throw new Error("API key error: Please ensure you have selected a valid API key from a paid GCP project.");
      }
      throw new Error(`Failed to generate content: ${error.message || 'Unknown error'}`);
    }
  },

  /**
   * Mocks the generation of a custom tool based on a user prompt.
   * In a real application, this would involve a complex prompt to the AI
   * asking it to define the structure (inputs, outputs) of a tool,
   * potentially generating code snippets for its logic.
   * For this example, it tries to parse a JSON output from the AI.
   * @param toolPrompt The user's prompt describing the desired tool.
   * @returns A Promise resolving to a GeneratedTool object.
   */
  generateTool: async (toolPrompt: string): Promise<GeneratedTool> => {
    // Define a schema for the AI to follow when generating the tool structure
    const toolSchema = {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING, description: 'Unique ID for the tool (e.g., "my-custom-tool").' },
        name: { type: Type.STRING, description: 'User-friendly name of the tool.' },
        description: { type: Type.STRING, description: 'Brief description of what the tool does.' },
        inputs: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: 'Unique ID for the input field.' },
              label: { type: Type.STRING, description: 'Label for the input field.' },
              type: { type: Type.STRING, description: 'Type of input (text, textarea, number, file, select).' },
              placeholder: { type: Type.STRING, description: 'Placeholder text for the input field.' },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'For select type: list of options.',
              },
            },
            required: ['id', 'label', 'type'],
          },
        },
        outputs: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: 'Unique ID for the output display.' },
              label: { type: Type.STRING, description: 'Label for the output display.' },
              displayType: { type: Type.STRING, description: 'How to display the output (text, code, image, list, html).' },
            },
            required: ['id', 'label', 'displayType'],
          },
        },
        agentPromptTemplate: {
          type: Type.STRING,
          description: 'A template string for the AI agent to use when running this tool. Use {{input-id}} placeholders for user inputs.',
        },
      },
      required: ['id', 'name', 'description', 'inputs', 'outputs', 'agentPromptTemplate'],
      propertyOrdering: ['id', 'name', 'description', 'inputs', 'outputs', 'agentPromptTemplate'],
    };

    const generationPrompt: AIPrompt = {
      model: 'gemini-3-pro-preview', // Use a more capable model for tool generation
      prompt: `Based on the following request, define a custom SEO utility tool. Provide its ID, name, description, an array of input fields (id, label, type, placeholder, optional options for select), an array of output displays (id, label, displayType), and an 'agentPromptTemplate' for the AI to use when running the tool, incorporating placeholders for inputs like {{input-id}}.

      User Request: "${toolPrompt}"

      Example of an 'agentPromptTemplate' for a keyword density tool: "Analyze the text '{{text-content}}' for keyword density of '{{target-keyword}}' and return results in JSON.`,
      temperature: 0.7,
    };

    try {
      const response = await geminiService.generateContent(
        generationPrompt,
        [{ text: generationPrompt.prompt }],
        toolSchema
      );

      const jsonStr = response.text?.trim();
      if (!jsonStr) {
        throw new Error("AI did not return a valid tool structure.");
      }

      const generatedTool: GeneratedTool = JSON.parse(jsonStr);
      // Basic validation
      if (!generatedTool.id || !generatedTool.name || !generatedTool.inputs || !generatedTool.outputs || !generatedTool.agentPromptTemplate) {
        throw new Error("Generated tool JSON is missing required fields.");
      }
      generatedTool.id = generatedTool.id.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''); // Sanitize ID

      return generatedTool;
    } catch (error: any) {
      console.error('Error generating tool:', error);
      throw new Error(`Could not generate tool: ${error.message || 'Please try again with a more specific description.'}`);
    }
  },

  /**
   * Mocks running a dynamically generated tool using the AI.
   * This takes the tool definition and user-provided input values,
   * constructs a prompt using the agentPromptTemplate, and calls Gemini.
   * @param tool The GeneratedTool definition.
   * @param inputValues An object containing user input values keyed by input.id.
   * @returns A Promise resolving to the AI's response text.
   */
  runGeneratedTool: async (tool: GeneratedTool, inputValues: Record<string, any>): Promise<string> => {
    let populatedPrompt = tool.agentPromptTemplate;
    for (const input of tool.inputs) {
      const value = inputValues[input.id] || '';
      populatedPrompt = populatedPrompt.replace(new RegExp(`\\{\\{${input.id}\\}\\}`, 'g'), String(value));
    }

    const runPrompt: AIPrompt = {
      model: 'gemini-2.5-flash', // Use a lighter model for running general tools
      prompt: populatedPrompt,
      temperature: 0.5, // Lower temperature for more factual/direct responses
    };

    try {
      const response = await geminiService.generateContent(
        runPrompt,
        [{ text: populatedPrompt }]
      );
      return response.text ?? 'No specific output from the tool agent.';
    } catch (error: any) {
      console.error('Error running generated tool:', error);
      throw new Error(`Failed to run tool: ${error.message || 'Unknown error'}`);
    }
  },
};
