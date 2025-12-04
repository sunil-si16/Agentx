// pages/PricingPage.tsx
import React from 'react';
import PricingCard from '../components/PricingCard';
import { PRICING_PLANS } from '../constants';

const PricingPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 transition-colors duration-300">
      <h1 className="text-4xl md:text-5xl font-extrabold text-text text-center mb-8">
        Flexible Pricing for Every Need
      </h1>
      <p className="text-lg md:text-xl text-text-secondary text-center max-w-3xl mx-auto mb-16">
        Choose the plan that's right for you and unlock the full potential of AI-driven SEO and automation.
        Scale your operations with our powerful AI agents.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {PRICING_PLANS.map((plan, index) => (
          <PricingCard key={plan.name} plan={{ ...plan, highlight: index === 1 }} />
        ))}
      </div>

      <section className="mt-20 text-center bg-secondary p-10 rounded-xl shadow-lg border border-secondary max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-text mb-4">
          Need a Custom Solution?
        </h2>
        <p className="text-lg text-text-secondary mb-6">
          For large enterprises or unique requirements, our team can tailor a custom plan
          to perfectly fit your business goals and integrate seamlessly with your existing infrastructure.
        </p>
        <a href="#/contact" className="text-primary hover:underline font-semibold text-lg">
          Contact Sales Today &rarr;
        </a>
      </section>
    </div>
  );
};

export default PricingPage;