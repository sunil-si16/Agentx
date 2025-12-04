// components/FeatureSection.tsx
import React from 'react';
import Card from './Card';
import { AIAgent } from '../types';

interface FeatureSectionProps {
  title: string;
  description: string;
  agents: AIAgent[];
}

const FeatureSection: React.FC<FeatureSectionProps> = ({ title, description, agents }) => {
  return (
    <section className="py-16 md:py-24 bg-background transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold text-text mb-4">
          {title}
        </h2>
        <p className="text-lg md:text-xl text-text-secondary max-w-4xl mx-auto mb-12">
          {description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {agents.map((agent) => (
            <Card key={agent.id} className="p-6 text-left" hoverable>
              <div className="mb-4 text-primary">{agent.icon}</div>
              <h3 className="text-xl font-semibold text-text mb-3">{agent.name}</h3>
              <p className="text-text-secondary mb-4">{agent.description}</p>
              <ul className="list-disc list-inside text-text-secondary text-sm space-y-1">
                {agent.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;