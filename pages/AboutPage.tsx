// pages/AboutPage.tsx
import React from 'react';
import { AI_AGENTS } from '../constants';
import AIAgentCard from '../components/AIAgentCard';

const AboutPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 transition-colors duration-300">
      <h1 className="text-4xl md:text-5xl font-extrabold text-text text-center mb-8">
        About WorldClass AI
      </h1>
      <p className="text-lg md:text-xl text-text-secondary text-center max-w-4xl mx-auto mb-16">
        At WorldClass AI, we're dedicated to empowering marketers, developers, and businesses with the most advanced,
        AI-driven tools for digital excellence. Our platform is a hub where intelligent agents collaborate to solve
        complex SEO, content, and automation challenges.
      </p>

      {/* Our Mission */}
      <section className="mb-16 md:mb-24 bg-secondary p-8 rounded-xl shadow-lg border border-secondary">
        <h2 className="text-3xl md:text-4xl font-bold text-text mb-6 text-center">Our Mission</h2>
        <p className="text-lg text-text-secondary leading-relaxed max-w-3xl mx-auto">
          Our mission is to democratize cutting-edge AI technology, making it accessible and actionable for every business striving for online success. We believe that with the right AI tools, anyone can achieve world-class digital performance, save time, reduce costs, and unlock unprecedented growth. We aim to be the go-to platform for dynamic AI solutions that adapt to your unique needs.
        </p>
      </section>

      {/* The AI Engine */}
      <section className="mb-16 md:mb-24">
        <h2 className="text-3xl md:text-4xl font-bold text-text mb-10 text-center">The Power Behind WorldClass AI</h2>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img
              src="https://picsum.photos/800/600?random=5"
              alt="AI Engine"
              className="rounded-xl shadow-lg border border-secondary"
            />
          </div>
          <div className="md:w-1/2 text-left">
            <h3 className="text-2xl font-bold text-text mb-4">Our Advanced AI Engine</h3>
            <p className="text-text-secondary leading-relaxed mb-6">
              WorldClass AI is built on a sophisticated, multi-agent AI architecture, leveraging the latest advancements in large language models and machine learning. Each agent is specialized for a particular domain, allowing for deep expertise and efficient execution of tasks.
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-3">
              <li>Utilizes state-of-the-art Generative AI models for robust content and insights.</li>
              <li>Modular agent design for scalability and rapid feature deployment.</li>
              <li>Continuous learning algorithms to adapt to evolving digital trends.</li>
              <li>Focus on explainable AI to provide transparent and actionable recommendations.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Our Core AI Agents */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-text mb-10 text-center">Meet Our Core AI Agents</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {AI_AGENTS.map((agent) => (
            <AIAgentCard key={agent.id} agent={agent} showCta={false} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;