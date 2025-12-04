// components/Hero.tsx
import React from 'react';
import Button from './Button';
import { useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative bg-gradient-to-br from-background via-secondary to-background py-20 md:py-32 overflow-hidden text-center transition-colors duration-300">
      {/* Background glowing elements */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob top-10 left-10"></div>
        <div className="absolute w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000 bottom-10 right-10"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold text-text leading-tight mb-6 animate-fade-in-up">
          WorldClass AI: Your Advanced <span className="text-primary">AI Agent Hub</span>
        </h1>
        <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-10 animate-fade-in-up animation-delay-300">
          Unleash the power of multi-agent AI for SEO, website analysis, content creation,
          and intelligent automation. Build custom tools, get instant insights, and dominate your niche.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up animation-delay-600">
          <Button size="lg" onClick={() => navigate('/tools')}>
            Explore AI Tools
          </Button>
          <Button size="lg" variant="outline" onClick={() => navigate('/agent-creator')}>
            Create Custom Agents
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;