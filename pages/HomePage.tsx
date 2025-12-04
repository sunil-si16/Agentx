// pages/HomePage.tsx
import React from 'react';
import Hero from '../components/Hero';
import FeatureSection from '../components/FeatureSection';
import ToolPreviewSection from '../components/ToolPreviewSection';
import { AI_AGENTS, BUILT_IN_TOOLS, EXAMPLE_GENERATED_TOOL } from '../constants';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <FeatureSection
        title="Discover Our Intelligent AI Agents"
        description="Our multi-agent AI platform brings specialized intelligence to every aspect of your digital strategy. From SEO to content creation, these agents are designed for peak performance."
        agents={AI_AGENTS}
      />
      <ToolPreviewSection
        title="Ready-to-Use AI Tools"
        description="Access a suite of powerful, built-in AI tools designed to streamline your workflows and deliver instant results. No coding required!"
        tools={[...BUILT_IN_TOOLS, EXAMPLE_GENERATED_TOOL]}
        ctaText="View All Tools"
        ctaLink="/tools"
      />

      {/* CTA to Agent Creator */}
      <section className="bg-primary text-white py-16 md:py-20 text-center transition-colors duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
            Don't see the tool you need?
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 opacity-90">
            Unleash your creativity with our AI Agent Creator. Describe your ideal SEO utility, and watch our AI build it for you dynamically.
          </p>
          <Button variant="secondary" size="lg" onClick={() => window.location.hash = '/agent-creator'}>
            Build Your Custom AI Tool
          </Button>
        </div>
      </section>

      {/* Placeholder for SEO optimization example or quick demo */}
      <section className="py-16 md:py-24 bg-background transition-colors duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-text mb-4">
            See the Difference with AI-Powered SEO
          </h2>
          <p className="text-lg md:text-xl text-text-secondary max-w-4xl mx-auto mb-12">
            Our AI agents don't just provide data; they deliver actionable insights and automation that drive real results.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-12">
            <div className="md:w-1/2 text-left">
              <h3 className="text-2xl font-bold text-text mb-4">Automated Website Audit</h3>
              <p className="text-text-secondary mb-4">
                Let our AI SEO Agent scan your website for critical issues, provide detailed reports, and suggest
                instant improvements to boost your rankings and user experience.
              </p>
              <ul className="list-disc list-inside text-text-secondary space-y-2 mb-6">
                <li>Comprehensive technical SEO checks</li>
                <li>Content quality and relevance analysis</li>
                <li>Performance and speed optimization insights</li>
                <li>Mobile-friendliness assessment</li>
              </ul>
              <Button onClick={() => window.location.hash = '/tools/website-audit'}>Run a Free Audit</Button>
            </div>
            <div className="md:w-1/2">
              <img
                src="https://picsum.photos/800/600?random=4"
                alt="AI Website Audit"
                className="rounded-xl shadow-lg border border-secondary"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;