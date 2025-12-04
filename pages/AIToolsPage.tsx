// pages/AIToolsPage.tsx
import React, { useState, useEffect } from 'react';
import { useAgent } from '../context/AgentContext';
import Card from '../components/Card';
import Button from '../components/Button';
import { Link, useParams } from 'react-router-dom';
import DynamicToolRunner from '../components/DynamicToolRunner';

const AIToolsPage: React.FC = () => {
  const { builtInTools, generatedTools } = useAgent();
  const { toolId } = useParams<{ toolId?: string }>();
  const [activeTool, setActiveTool] = useState<any | null>(null);

  useEffect(() => {
    if (toolId) {
      const allTools = [...builtInTools, ...generatedTools];
      const foundTool = allTools.find(tool => tool.id === toolId);
      setActiveTool(foundTool || null);
    } else {
      setActiveTool(null);
    }
  }, [toolId, builtInTools, generatedTools]);

  if (activeTool) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 transition-colors duration-300">
        <Button onClick={() => window.location.hash = '/tools'} variant="ghost" className="mb-8">
          &larr; Back to all tools
        </Button>
        <DynamicToolRunner tool={activeTool} />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 transition-colors duration-300">
      <h1 className="text-4xl md:text-5xl font-extrabold text-text text-center mb-8">
        Explore Our AI Tools
      </h1>
      <p className="text-lg md:text-xl text-text-secondary text-center max-w-3xl mx-auto mb-16">
        Access a powerful suite of built-in tools or dive into your custom-generated agents.
        Each tool is designed to provide intelligent insights and automation for your digital strategy.
      </p>

      {/* Built-in Tools */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-text mb-8 text-center md:text-left">Built-in AI Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {builtInTools.map((tool) => (
            <Link to={`/tools/${tool.id}`} key={tool.id} className="block">
              <Card className="p-6 h-full flex flex-col justify-between" hoverable>
                <div>
                  <div className="mb-4 text-primary">{tool.icon}</div>
                  <h3 className="text-xl font-semibold text-text mb-3">{tool.name}</h3>
                  <p className="text-text-secondary text-sm">{tool.description}</p>
                </div>
                <Button variant="ghost" size="sm" className="mt-6 self-start">
                  Use Tool &rarr;
                </Button>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Generated Tools */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-text mb-8 text-center md:text-left">Your Custom AI Tools</h2>
        {generatedTools.length === 0 ? (
          <div className="bg-secondary p-8 rounded-xl shadow-lg border border-secondary text-center text-text-secondary">
            <p className="mb-4">You haven't generated any custom tools yet.</p>
            <Button onClick={() => window.location.hash = '/agent-creator'}>Create Your First Tool</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {generatedTools.map((tool) => (
              <Link to={`/tools/${tool.id}`} key={tool.id} className="block">
                <Card className="p-6 h-full flex flex-col justify-between" hoverable>
                  <div>
                    <div className="mb-4 text-primary">
                      {/* Generic icon for generated tools */}
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.061.365.341.66.681.796 1.294.572 2.183 1.557 2.752 2.711.091.187.159.38.213.579.243.948.413 1.95.413 3.003V12c0 .213-.02.425-.06.635-.059.309-.158.61-.298.893C18.664 15.82 17.696 17 16.277 18c-.242.16-.407.36-.59.574l-.11.127c-.27.32-.61.58-.997.755l-.215.113c-.547.288-1.147.464-1.78.534l-.172.018a.952.952 0 0 1-.962-.892c-.08-.493.306-.92.835-.92h.007c.451 0 .855-.224 1.107-.603.37-.565.641-1.226.733-1.95.064-.537-.213-1.026-.737-1.026h-2.17c-.524 0-.796.489-.737 1.026.092.724.363 1.385.733 1.95.252.379.656.603 1.107.603h.007c.529 0 .915.427.835.92a.952.952 0 0 1-.962.892l-.172-.018c-.633-.07-1.233-.246-1.78-.534l-.215-.113c-.387-.174-.727-.435-.997-.755l-.11-.127c-.183-.214-.348-.414-.59-.574C6.304 17 5.336 15.82 4.605 14.363c-.14-.283-.239-.584-.298-.893a.95.95 0 0 1-.06-.635V12c0-1.053.17-2.055.413-3.003.054-.199.122-.392.213-.579 1.294-2.502 3.636-4.148 6.556-4.574l.213-1.281Z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-text mb-3">{tool.name}</h3>
                    <p className="text-text-secondary text-sm">{tool.description}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="mt-6 self-start">
                    Use Tool &rarr;
                  </Button>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default AIToolsPage;