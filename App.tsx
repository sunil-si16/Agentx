// App.tsx
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AIToolsPage from './pages/AIToolsPage';
import AIAgentCreatorPage from './pages/AIAgentCreatorPage';
import BlogPage from './pages/BlogPage';
import ArticlePage from './pages/ArticlePage';
import PricingPage from './pages/PricingPage';
import DashboardPage from './pages/DashboardPage';
import DashboardTools from './pages/dashboard/DashboardTools';
import DashboardAgents from './pages/dashboard/DashboardAgents';
import DashboardContent from './pages/dashboard/DashboardContent';
import DashboardAnalytics from './pages/dashboard/DashboardAnalytics';
import DashboardTheme from './pages/dashboard/DashboardTheme';
import DashboardUsers from './pages/dashboard/DashboardUsers';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AgentProvider } from './context/AgentContext';

// Auth wrapper to simulate authentication check
const AuthWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  // Simple mock authentication for dashboard access
  const isAuthenticated = true; // For demonstration, assume user is always authenticated for dashboard

  useEffect(() => {
    if (!isAuthenticated && location.pathname.startsWith('/dashboard')) {
      // In a real app, redirect to login page
      console.log('User not authenticated, redirecting from dashboard.');
      navigate('/');
    }
  }, [isAuthenticated, location.pathname, navigate]);

  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  return (
    <AuthWrapper>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/tools" element={<AIToolsPage />} />
        <Route path="/tools/:toolId" element={<AIToolsPage />} /> {/* Route for specific tool */}
        <Route path="/agent-creator" element={<AIAgentCreatorPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<ArticlePage />} />
        <Route path="/pricing" element={<PricingPage />} />

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/dashboard/tools" element={<DashboardTools />} />
        <Route path="/dashboard/agents" element={<DashboardAgents />} />
        <Route path="/dashboard/content" element={<DashboardContent />} />
        <Route path="/dashboard/analytics" element={<DashboardAnalytics />} />
        <Route path="/dashboard/theme" element={<DashboardTheme />} />
        <Route path="/dashboard/users" element={<DashboardUsers />} />

        {/* Fallback for unknown routes */}
        <Route path="*" element={
          <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] bg-background text-text p-8">
            <h1 className="text-5xl font-extrabold mb-4 text-primary">404</h1>
            <p className="text-2xl mb-8">Page Not Found</p>
            <a href="/" className="text-lg text-accent hover:underline">Go to Home</a>
          </div>
        } />
      </Routes>
    </AuthWrapper>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <ThemeProvider>
        <AgentProvider>
          <Layout>
            <AppRoutes />
          </Layout>
        </AgentProvider>
      </ThemeProvider>
    </Router>
  );
};

export default App;