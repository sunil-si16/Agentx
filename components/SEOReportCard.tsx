// components/SEOReportCard.tsx
import React from 'react';
import Card from './Card';
import { CheckCircleIcon, ExclamationTriangleIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
// Import the Button component
import Button from './Button';

interface SEOReportItem {
  id: string;
  name: string;
  score: number; // 0-100
  status: 'good' | 'warning' | 'critical';
  recommendation: string;
}

interface SEOReportCardProps {
  reportTitle: string;
  overallScore: number;
  reportItems: SEOReportItem[];
  className?: string;
}

const getStatusIcon = (status: 'good' | 'warning' | 'critical') => {
  switch (status) {
    case 'good':
      return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
    case 'warning':
      return <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />;
    case 'critical':
      return <InformationCircleIcon className="h-5 w-5 text-red-500" />;
    default:
      return null;
  }
};

const SEOReportCard: React.FC<SEOReportCardProps> = ({ reportTitle, overallScore, reportItems, className = '' }) => {
  return (
    <Card className={`p-6 ${className}`}>
      <h2 className="text-2xl font-bold text-text mb-4">{reportTitle}</h2>
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-secondary">
        <span className="text-lg font-semibold text-text">Overall SEO Score:</span>
        <span className={`text-3xl font-bold ${overallScore >= 80 ? 'text-green-500' : overallScore >= 60 ? 'text-yellow-500' : 'text-red-500'}`}>
          {overallScore}%
        </span>
      </div>

      <div className="space-y-4">
        {reportItems.map((item) => (
          <div key={item.id} className="flex flex-col md:flex-row md:items-center justify-between bg-background p-4 rounded-lg shadow-sm">
            <div className="flex items-center mb-2 md:mb-0 md:w-1/3">
              <span className="mr-2">{getStatusIcon(item.status)}</span>
              <span className="font-semibold text-text">{item.name}</span>
            </div>
            <div className="text-text-secondary text-sm md:w-2/3">
              <p>{item.recommendation}</p>
              <span className="block text-xs mt-1">Score: {item.score}%</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Button>Generate Full Report</Button>
      </div>
    </Card>
  );
};

export default SEOReportCard;