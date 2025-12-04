// pages/dashboard/DashboardAnalytics.tsx
import React from 'react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import Card from '../../components/Card';
import TrafficChart from '../../components/charts/TrafficChart';
import SEOOverallScoreChart from '../../components/charts/SEOOverallScoreChart';
import ToolUsageChart from '../../components/charts/ToolUsageChart';
import { MOCK_ANALYTICS } from '../../constants';
import Button from '../../components/Button';

const DashboardAnalytics: React.FC = () => {
  return (
    <DashboardLayout>
      <h1 className="text-4xl font-extrabold text-text mb-8">Analytics & Reports</h1>

      <p className="text-lg text-text-secondary mb-8">
        Gain deep insights into your website's performance, SEO health, and AI tool usage.
        Track progress and make data-driven decisions to optimize your strategy.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-text mb-4">Website Traffic Over Time</h2>
          <TrafficChart data={MOCK_ANALYTICS.traffic} />
          <p className="text-sm text-text-secondary mt-4">
            Total unique visitors and page views to your site.
          </p>
        </Card>
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-text mb-4">Overall SEO Score</h2>
          <SEOOverallScoreChart data={MOCK_ANALYTICS.seoScore} />
          <p className="text-sm text-text-secondary mt-4">
            Your website's aggregated SEO health score based on various factors.
          </p>
        </Card>
      </div>

      <Card className="p-6 mb-6">
        <h2 className="text-xl font-semibold text-text mb-4">AI Tool Usage Distribution</h2>
        <ToolUsageChart data={MOCK_ANALYTICS.toolUsage} />
        <p className="text-sm text-text-secondary mt-4">
          Breakdown of which AI tools are being used most frequently.
        </p>
      </Card>

      <section className="mt-12 text-center bg-secondary p-8 rounded-xl shadow-lg border border-secondary">
        <h2 className="text-2xl font-bold text-text mb-4">Need More Detailed Reports?</h2>
        <p className="text-lg text-text-secondary mb-6">
          Our AI Automation Agent can generate custom, in-depth reports and perform scheduled site audits.
        </p>
        <Button size="lg">
          Request Custom Report
        </Button>
      </section>
    </DashboardLayout>
  );
};

export default DashboardAnalytics;