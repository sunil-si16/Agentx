// components/ToolPreviewSection.tsx
import React from 'react';
import Card from './Card';
import Button from './Button';
import { BuiltInTool, GeneratedTool } from '../types';
import { useNavigate } from 'react-router-dom';

interface ToolPreviewSectionProps {
  title: string;
  description: string;
  tools: (BuiltInTool | GeneratedTool)[];
  ctaText?: string;
  ctaLink?: string;
}

const ToolPreviewSection: React.FC<ToolPreviewSectionProps> = ({
  title,
  description,
  tools,
  ctaText = 'View All Tools',
  ctaLink = '/tools',
}) => {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-24 bg-secondary transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold text-text mb-4">
          {title}
        </h2>
        <p className="text-lg md:text-xl text-text-secondary max-w-4xl mx-auto mb-12">
          {description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.slice(0, 6).map((tool) => (
            <Card key={tool.id} className="p-6 text-left flex flex-col justify-between" hoverable onClick={() => navigate(`/tools/${tool.id}`)}>
              <div>
                {'icon' in tool && tool.icon && <div className="mb-4 text-primary">{tool.icon}</div>}
                <h3 className="text-xl font-semibold text-text mb-3">{tool.name}</h3>
                <p className="text-text-secondary text-sm">{tool.description}</p>
              </div>
              <Button variant="ghost" size="sm" className="mt-6 self-start">
                Use Tool &rarr;
              </Button>
            </Card>
          ))}
        </div>

        {ctaLink && (
          <div className="mt-16">
            <Button size="lg" onClick={() => navigate(ctaLink)}>
              {ctaText}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ToolPreviewSection;