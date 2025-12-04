// pages/DashboardPage.tsx
import React from 'react';
import DashboardLayout from '../components/dashboard/DashboardLayout';
import Card from '../components/Card';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';
import { useAgent } from '../context/AgentContext';
import { MOCK_ANALYTICS } from '../constants';
import TrafficChart from '../components/charts/TrafficChart';
import SEOOverallScoreChart from '../components/charts/SEOOverallScoreChart';
import ToolUsageChart from '../components/charts/ToolUsageChart';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { generatedTools } = useAgent();

  const latestSEOScore = MOCK_ANALYTICS.seoScore[MOCK_ANALYTICS.seoScore.length - 1]?.value || 0;
  const latestTraffic = MOCK_ANALYTICS.traffic[MOCK_ANALYTICS.traffic.length - 1]?.value || 0;

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-extrabold text-text mb-8">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-text-secondary mb-2">Overall SEO Score</h2>
          <p className="text-4xl font-bold text-primary">{latestSEOScore}%</p>
          <p className="text-sm text-text-secondary mt-2">Last updated: {MOCK_ANALYTICS.seoScore[MOCK_ANALYTICS.seoScore.length - 1]?.date}</p>
          <Button variant="ghost" className="mt-4" onClick={() => navigate('/dashboard/analytics')}>View Trends</Button>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold text-text-secondary mb-2">Total Website Traffic</h2>
          <p className="text-4xl font-bold text-accent">{latestTraffic}+</p>
          <p className="text-sm text-text-secondary mt-2">Visits in the last month</p>
          <Button variant="ghost" className="mt-4" onClick={() => navigate('/dashboard/analytics')}>Detailed Report</Button>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold text-text-secondary mb-2">Custom Tools Created</h2>
          <p className="text-4xl font-bold text-purple-400">{generatedTools.length}</p>
          <p className="text-sm text-text-secondary mt-2">Unleash your custom AI power</p>
          <Button variant="ghost" className="mt-4" onClick={() => navigate('/dashboard/tools')}>Manage Tools</Button>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-text mb-4">Website Traffic</h2>
          <TrafficChart data={MOCK_ANALYTICS.traffic} />
        </Card>
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-text mb-4">SEO Score Progression</h2>
          <SEOOverallScoreChart data={MOCK_ANALYTICS.seoScore} />
        </Card>
      </div>

      <Card className="p-6 mb-8">
        <h2 className="text-xl font-semibold text-text mb-4">Top Tool Usage</h2>
        <ToolUsageChart data={MOCK_ANALYTICS.toolUsage} />
      </Card>

      <div className="text-center mt-12">
        <h2 className="text-2xl font-bold text-text mb-4">Ready to dive deeper?</h2>
        <p className="text-text-secondary text-lg mb-6">
          Explore all features and customize your AI experience from the sidebar.
        </p>
        <Button size="lg" onClick={() => navigate('/dashboard/analytics')}>
          Go to Full Analytics
        </Button>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;