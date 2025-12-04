// pages/dashboard/DashboardAgents.tsx
import React from 'react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { useAgent } from '../../context/AgentContext';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { useNavigate } from 'react-router-dom';

const DashboardAgents: React.FC = () => {
  const { aiAgents } = useAgent();
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-extrabold text-text mb-8">Manage AI Agents</h1>

      <p className="text-lg text-text-secondary mb-8">
        Here you can view and manage your core AI agents. These intelligent entities power all the tools and automations on WorldClass AI.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {aiAgents.map((agent) => (
          <Card key={agent.id} className="p-6 flex flex-col justify-between" hoverable>
            <div>
              <div className="mb-4 text-primary">{agent.icon}</div>
              <h3 className="text-xl font-semibold text-text mb-3">{agent.name}</h3>
              <p className="text-text-secondary text-sm mb-4">{agent.description}</p>
              <div className="mt-4">
                <h4 className="text-md font-medium text-text mb-2">Capabilities:</h4>
                <ul className="list-disc list-inside text-text-secondary text-sm space-y-1">
                  {agent.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex space-x-2 mt-6">
              <Button variant="outline" size="sm" onClick={() => {/* Future: Edit agent settings */}}>
                Configure
              </Button>
              <Button variant="secondary" size="sm" onClick={() => navigate('/agent-creator')}>
                Enhance Agent
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center bg-secondary p-8 rounded-xl shadow-lg border border-secondary">
        <h2 className="text-2xl font-bold text-text mb-4">Extend Your Agent's Capabilities</h2>
        <p className="text-lg text-text-secondary mb-6">
          Want to add a new, specialized function to an agent? Head over to the AI Agent Creator to build new tools and features dynamically.
        </p>
        <Button size="lg" onClick={() => navigate('/agent-creator')}>
          Go to Agent Creator
        </Button>
      </div>
    </DashboardLayout>
  );
};

export default DashboardAgents;