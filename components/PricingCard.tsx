// components/PricingCard.tsx
import React from 'react';
import Card from './Card';
import Button from './Button';
import { CheckIcon } from '@heroicons/react/24/solid';

interface PricingPlan {
  name: string;
  price: string;
  frequency?: string;
  description: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}

interface PricingCardProps {
  plan: PricingPlan;
  className?: string;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, className = '' }) => {
  return (
    <Card className={`p-8 flex flex-col justify-between ${plan.highlight ? 'border-primary border-2 shadow-xl' : ''} ${className}`}>
      <div>
        <h3 className="text-2xl font-bold text-text mb-2">{plan.name}</h3>
        <p className="text-text-secondary mb-4">{plan.description}</p>
        <div className="flex items-baseline mb-6">
          <span className="text-5xl font-extrabold text-primary">{plan.price}</span>
          {plan.frequency && <span className="text-xl text-text-secondary ml-1">{plan.frequency}</span>}
        </div>
        <ul className="space-y-3 mb-8">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-center text-text-secondary">
              <CheckIcon className="h-5 w-5 text-accent mr-2 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      <Button className="w-full" variant={plan.highlight ? 'primary' : 'secondary'}>
        {plan.cta}
      </Button>
    </Card>
  );
};

export default PricingCard;