// components/AIAgentCard.tsx
import React from 'react';
import Card from './Card';
import { AIAgent } from '../types';
import Button from './Button';
import { useNavigate } from 'react-router-dom';

interface AIAgentCardProps {
  agent: AIAgent;
  showCta?: boolean;
}

const AIAgentCard: React.FC<AIAgentCardProps> = ({ agent, showCta = true }) => {
  const navigate = useNavigate();

  return (
    <Card className="p-6" hoverable>
      <div className="flex items-center mb-4">
        <div className="mr-4 text-primary">
          {agent.icon}
        </div>
        <h3 className="text-xl font-semibold text-text">{agent.name}</h3>
      </div>
      <p className="text-text-secondary mb-4">{agent.description}</p>
      <div className="mb-4">
        <h4 className="text-lg font-medium text-text mb-2">Key Features:</h4>
        <ul className="list-disc list-inside text-text-secondary text-sm space-y-1">
          {agent.features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
      </div>
      {showCta && (
        <Button onClick={() => navigate('/agent-creator')} className="mt-4">
          Learn More
        </Button>
      )}
    </Card>
  );
};

export default AIAgentCard;