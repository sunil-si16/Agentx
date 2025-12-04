// constants.tsx
import React from 'react';
import { NavLink, AIAgent, BuiltInTool, BlogPost, GeneratedToolInput, GeneratedToolOutput, GeneratedTool, User, AnalyticsData } from './types';
import {
  SparklesIcon,
  GlobeAltIcon,
  LightBulbIcon,
  PencilSquareIcon,
  Cog6ToothIcon,
  ChartBarIcon,
  TagIcon,
  LinkIcon,
  MegaphoneIcon,
  CodeBracketIcon,
  RocketLaunchIcon,
  ClipboardDocumentCheckIcon,
  NewspaperIcon,
  UsersIcon,
  SwatchIcon,
  AdjustmentsHorizontalIcon,
} from '@heroicons/react/24/outline';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'AI Tools', path: '/tools' },
  { name: 'Agent Creator', path: '/agent-creator' },
  { name: 'Blog', path: '/blog' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Contact', path: '/contact' },
  { name: 'Dashboard', path: '/dashboard', requiresAuth: true },
];

export const AI_AGENTS: AIAgent[] = [
  {
    id: 'seo-agent',
    name: 'AI SEO Agent',
    description: 'Optimize your website for search engines with smart suggestions and deep analysis.',
    features: [
      'On-page SEO analyzer',
      'Keyword suggestion generator',
      'Meta tag creator',
      'Content optimization',
      'Plagiarism & uniqueness checker',
      'Website performance scoring',
    ],
    icon: <SparklesIcon className="h-8 w-8 text-primary" />,
  },
  {
    id: 'tool-builder-agent',
    name: 'AI Tool Builder Agent',
    description: 'Create custom SEO utilities on the fly using natural language prompts.',
    features: [
      'Generates UI + logic for small SEO utilities',
      'Stores tools in dashboard',
      'Allows quick modification',
      'Dynamically creates tools based on user prompts',
    ],
    icon: <Cog6ToothIcon className="h-8 w-8 text-primary" />,
  },
  {
    id: 'content-writer-agent',
    name: 'AI Content Writer Agent',
    description: 'Generate high-quality, SEO-rich content for blogs, landing pages, and more.',
    features: [
      'Generates blog posts',
      'Creates SEO-rich titles and descriptions',
      'Suggests content outlines',
      'Writes optimized landing page copy',
    ],
    icon: <PencilSquareIcon className="h-8 w-8 text-primary" />,
  },
  {
    id: 'automation-agent',
    name: 'AI Automation Agent',
    description: 'Automate your SEO tasks, track trends, and receive proactive optimization reports.',
    features: [
      'Tracks trending keywords',
      'Suggests improvements automatically',
      'Performs scheduled site audits',
      'Sends automated optimization reports',
    ],
    icon: <RocketLaunchIcon className="h-8 w-8 text-primary" />,
  },
];

export const BUILT_IN_TOOLS: BuiltInTool[] = [
  {
    id: 'meta-tag-generator',
    name: 'Meta Tag Generator',
    description: 'Generate optimized meta titles and descriptions for better CTR.',
    icon: <TagIcon className="h-6 w-6 text-accent" />,
    path: '/tools/meta-tag-generator',
  },
  {
    id: 'keyword-research',
    name: 'Keyword Research',
    description: 'Find high-ranking keywords for your content and niche.',
    icon: <LightBulbIcon className="h-6 w-6 text-accent" />,
    path: '/tools/keyword-research',
  },
  {
    id: 'backlink-analyzer',
    name: 'Backlink Analyzer',
    description: 'Analyze your backlink profile and identify opportunities.',
    icon: <LinkIcon className="h-6 w-6 text-accent" />,
    path: '/tools/backlink-analyzer',
  },
  {
    id: 'website-audit',
    name: 'Website Audit',
    description: 'Get a comprehensive SEO audit of your website in minutes.',
    icon: <GlobeAltIcon className="h-6 w-6 text-accent" />,
    path: '/tools/website-audit',
  },
  {
    id: 'content-ideas',
    name: 'Content Ideas Generator',
    description: 'Brainstorm fresh blog and article topics instantly.',
    icon: <PencilSquareIcon className="h-6 w-6 text-accent" />,
    path: '/tools/content-ideas',
  },
  {
    id: 'plagiarism-checker',
    name: 'Plagiarism Checker',
    description: 'Ensure your content is 100% original and unique.',
    icon: <ClipboardDocumentCheckIcon className="h-6 w-6 text-accent" />,
    path: '/tools/plagiarism-checker',
  },
];

export const PLACEHOLDER_BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of SEO with AI Agents',
    slug: 'future-of-seo-ai-agents',
    author: 'AI Insights Team',
    date: '2024-03-10',
    excerpt: 'Explore how artificial intelligence is revolutionizing search engine optimization and what it means for your business.',
    imageUrl: 'https://picsum.photos/600/400?random=1',
    content: `
# The Future of SEO with AI Agents

In the rapidly evolving digital landscape, artificial intelligence (AI) is no longer a futuristic concept but a present-day reality, especially in the realm of Search Engine Optimization (SEO). AI agents are transforming how businesses approach their online visibility, offering unprecedented levels of automation, precision, and insight.

## What are AI Agents in SEO?

AI agents, in the context of SEO, are sophisticated algorithms and software systems designed to perform specific SEO tasks autonomously or semi-autonomously. These agents leverage machine learning, natural language processing, and data analytics to understand search engine algorithms, analyze vast amounts of data, and make data-driven recommendations or actions.

### Key Capabilities:
*   **Automated Keyword Research:** Identifying trending keywords, long-tail opportunities, and competitor keyword strategies.
*   **Content Optimization:** Analyzing content for readability, relevance, and SEO best practices, suggesting improvements in real-time.
*   **Technical SEO Audits:** Detecting and recommending fixes for crawl errors, site speed issues, mobile-friendliness, and more.
*   **Link Building Strategies:** Identifying potential backlink opportunities and analyzing the quality of existing links.
*   **Predictive Analytics:** Forecasting SEO trends and changes in search engine algorithms to keep strategies ahead of the curve.

## The Impact on Businesses

The integration of AI agents into SEO strategies offers numerous benefits for businesses of all sizes:

1.  **Increased Efficiency:** Tasks that once took hours or days can now be completed in minutes, freeing up human experts to focus on strategic planning and creativity.
2.  **Enhanced Accuracy:** AI can process and analyze data points far beyond human capacity, leading to more accurate insights and optimized strategies.
3.  **Cost Reduction:** Automating routine tasks reduces the need for extensive manual labor, leading to significant cost savings.
4.  **Competitive Advantage:** Businesses leveraging AI for SEO can adapt faster to market changes and outperform competitors relying on traditional methods.
5.  **Personalized Experiences:** AI can help tailor content and recommendations to individual user preferences, leading to higher engagement and conversion rates.

## Challenges and Considerations

While the benefits are clear, adopting AI in SEO also comes with challenges:

*   **Data Quality:** AI models are only as good as the data they're trained on. Poor data can lead to skewed results.
*   **Ethical Concerns:** Issues around data privacy and algorithmic bias need careful consideration.
*   **Adaptability:** The SEO landscape is constantly changing, requiring AI models to be continuously updated and retrained.
*   **Human Oversight:** AI agents are powerful tools, but they still require human oversight to interpret results, make strategic decisions, and handle nuanced situations.

## WorldClass AI's Vision

At WorldClass AI, we envision a future where businesses can harness the full power of AI to achieve their SEO goals. Our platform is designed to be an AI Agent Hub, where diverse agents collaborate to provide comprehensive SEO solutions, from generating new tools dynamically to automating complex optimization tasks. We believe that by empowering our users with intelligent automation, we can unlock new levels of digital success.

## Conclusion

The synergy between AI and SEO is undeniable. As AI technologies continue to advance, their role in shaping search engine visibility will only grow. Embracing AI agents is not just about keeping up with trends; it's about staying competitive, innovative, and efficient in the digital age. The future of SEO is intelligent, automated, and incredibly promising.
`,
  },
  {
    id: '2',
    title: 'Mastering On-Page SEO with Our AI Agent',
    slug: 'mastering-on-page-seo-ai-agent',
    author: 'Marketing Team',
    date: '2024-02-28',
    excerpt: 'Learn how to leverage WorldClass AI\'s On-Page SEO analyzer to optimize your content for maximum impact.',
    imageUrl: 'https://picsum.photos/600/400?random=2',
    content: `
# Mastering On-Page SEO with Our AI Agent

On-page SEO remains a cornerstone of effective digital marketing, directly influencing how well your content ranks on search engine results pages (SERPs). While the principles are foundational, the landscape is constantly evolving, making manual optimization a time-consuming and often overwhelming task. This is where WorldClass AI's On-Page SEO Agent steps in, transforming your approach to content optimization.

## What is On-Page SEO?

On-page SEO refers to all the optimization efforts you make *on your website* to improve its search engine ranking. This includes:

*   **Content Optimization:** High-quality, relevant, and engaging text.
*   **Keyword Integration:** Strategic use of target keywords in titles, headings, and body copy.
*   **Meta Tags:** Optimized titles and descriptions for SERP snippets.
*   **Image Optimization:** Alt text and file sizes.
*   **Internal Linking:** Connecting related content within your site.
*   **URL Structure:** Clean, descriptive, and keyword-rich URLs.
*   **Page Speed & Mobile-Friendliness:** Technical aspects impacting user experience.

## The Challenge of Manual On-Page Optimization

Traditionally, mastering on-page SEO involved a deep understanding of multiple factors, tedious manual checks, and constant adjustments. Marketers had to:

*   Research keywords for each piece of content.
*   Manually review keyword density.
*   Craft meta tags for every page.
*   Check for content readability and structure.
*   Monitor competitor strategies.

This manual process is prone to human error, incredibly time-intensive, and often lacks the comprehensive data analysis needed to compete effectively in today's search environment.

## Introducing WorldClass AI's On-Page SEO Agent

Our AI SEO Agent is designed to automate and enhance every aspect of your on-page optimization. Leveraging advanced machine learning and natural language processing, it acts as your personal SEO expert, providing actionable insights and precise recommendations.

### Key Features:

1.  **Intelligent Keyword Integration:**
    *   **Contextual Keyword Suggestions:** Beyond just target keywords, the agent suggests semantically related terms and LSI (Latent Semantic Indexing) keywords to enrich your content and cover broader topics.
    *   **Density Analysis:** It intelligently analyzes keyword density, advising on optimal placement and preventing keyword stuffing.

2.  **Dynamic Meta Tag Generation:**
    *   Automatically crafts compelling meta titles and descriptions based on content and target keywords, aiming for higher click-through rates (CTR) on SERPs.
    *   Provides A/B testing suggestions for meta tags.

3.  **Comprehensive Content Analysis:**
    *   **Readability Scoring:** Assesses your content's readability using various metrics, suggesting improvements for clarity and engagement.
    *   **Structure Optimization:** Evaluates heading hierarchy, paragraph length, and use of lists to enhance user experience and crawlability.
    *   **Uniqueness & Plagiarism Check:** Ensures your content is original, protecting your site from penalties.

4.  **Internal Linking Strategy:**
    *   Identifies relevant internal linking opportunities to boost page authority and improve site navigation for users and crawlers.

5.  **Competitor Content Insights:**
    *   Analyzes top-ranking competitor content for your target keywords, highlighting gaps and opportunities in your own strategy.

## How It Works

Simply input your content, target keywords, or a URL into the AI SEO Agent. Within seconds, it will generate a detailed report, offering:

*   A comprehensive SEO score for your page.
*   Specific recommendations for improving meta tags, headings, content body, and images.
*   Suggestions for new keywords and content expansion.
*   A readability score and improvement tips.
*   A uniqueness report.

## Conclusion

The WorldClass AI On-Page SEO Agent isn't just a tool; it's a strategic partner that empowers you to create content that not only ranks higher but also genuinely engages your audience. By automating the complex, data-intensive aspects of on-page SEO, it allows you to focus on what you do best: creating exceptional value for your users. Embrace the future of SEO and let our AI agent elevate your online presence.
`,
  },
  {
    id: '3',
    title: 'Boosting Conversions with AI-Powered Content Writing',
    slug: 'boosting-conversions-ai-content-writing',
    author: 'Content Genie',
    date: '2024-01-15',
    excerpt: 'Discover how the AI Content Writer Agent can elevate your marketing copy and drive higher conversion rates.',
    imageUrl: 'https://picsum.photos/600/400?random=3',
    content: `
# Boosting Conversions with AI-Powered Content Writing

In the fast-paced world of digital marketing, content is king, but *effective* content is the emperor. Crafting compelling, conversion-focused copy that resonates with your audience and ranks well on search engines is a challenging task. Enter the AI Content Writer Agent from WorldClass AI – your secret weapon for transforming your marketing efforts and driving significant conversion rate improvements.

## The Core Challenge: Engaging & Converting

Marketers constantly face a dual challenge:

1.  **Engagement:** Capturing and holding audience attention in a saturated digital space.
2.  **Conversion:** Guiding that attention towards a desired action, whether it's a purchase, a sign-up, or a download.

Traditional content creation often involves extensive research, multiple drafts, and a heavy reliance on copywriters' intuition. While human creativity is irreplaceable, AI can augment this process, providing data-backed insights and accelerating content production.

## Introducing the AI Content Writer Agent

Our AI Content Writer Agent is engineered to produce high-quality, persuasive content that aligns with both SEO best practices and conversion psychology. It leverages advanced natural language generation (NLG) and machine learning models to understand context, tone, and audience intent.

### How It Revolutionizes Your Content Strategy:

1.  **Blog Post Generation:**
    *   **Full Article Drafts:** Provide a topic and keywords, and the agent can generate complete blog post drafts, from introductions to conclusions.
    *   **Outline Creation:** It can suggest structured outlines for your articles, ensuring comprehensive coverage and logical flow.
    *   **Tone & Style Adaptation:** The agent can be prompted to write in various tones (e.g., informative, persuasive, casual) to match your brand voice.

2.  **SEO-Rich Titles and Descriptions:**
    *   **Click-Worthy Headlines:** Generates multiple headline options optimized for both search engine visibility and user appeal, aiming for higher CTR.
    *   **Meta Description Perfection:** Creates concise, keyword-rich meta descriptions that accurately summarize your content and entice clicks.

3.  **Optimized Landing Page Copy:**
    *   **Persuasive Calls-to-Action (CTAs):** Crafts compelling CTAs that encourage visitors to take the next step.
    *   **Feature/Benefit Highlighting:** Articulates product or service benefits clearly and persuasively, addressing user pain points.
    *   **A/B Testing Variations:** Generates multiple versions of landing page copy to facilitate A/B testing and identify the most effective messaging.

4.  **Idea Generation & Brainstorming:**
    *   Stuck for ideas? The agent can brainstorm new content topics, sub-topics, and angles based on your niche and target audience.

## The Conversion Advantage

The power of the AI Content Writer Agent lies in its ability to combine creative writing with data-driven optimization:

*   **Speed:** Produce content at an unprecedented pace, allowing you to seize trending topics and maintain a consistent publishing schedule.
*   **Consistency:** Ensure a consistent brand voice and quality across all your content assets.
*   **Relevance:** Generate content that is highly relevant to user search intent, leading to better engagement and lower bounce rates.
*   **Scalability:** Scale your content marketing efforts without proportionally increasing human resources.
*   **Testing & Iteration:** Quickly generate variations for A/B testing, enabling continuous optimization for higher conversion rates.

## Conclusion

The AI Content Writer Agent is not here to replace human creativity but to amplify it. By automating the repetitive and data-intensive aspects of content creation, it frees up marketers to focus on strategy, empathy, and the unique storytelling that defines a brand. Integrate this powerful agent into your workflow and watch your content not just attract attention, but also drive meaningful conversions.
`,
  },
];

export const PRICING_PLANS = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for individuals and small projects getting started with AI SEO.',
    features: [
      'Access to basic AI SEO Agent tools',
      '5 AI Agent Creator prompts/month',
      '1,000 AI content words/month',
      'Basic analytics dashboard',
      'Community support',
    ],
    cta: 'Get Started Free',
  },
  {
    name: 'Pro',
    price: '$49',
    frequency: '/month',
    description: 'Ideal for growing businesses and professional marketers needing advanced features.',
    features: [
      'Everything in Free, plus:',
      'Unlimited AI SEO Agent tools',
      '50 AI Agent Creator prompts/month',
      '50,000 AI content words/month',
      'Advanced analytics & reporting',
      'Priority email support',
      'Scheduled site audits',
    ],
    cta: 'Start Pro Trial',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Tailored solutions for large organizations with comprehensive SEO and automation needs.',
    features: [
      'Everything in Pro, plus:',
      'Dedicated AI Agent instances',
      'Unlimited custom tool generation',
      'Unlimited AI content generation',
      'Real-time analytics & custom integrations',
      'Dedicated account manager & 24/7 support',
      'Custom automation workflows',
      'User roles & permissions',
    ],
    cta: 'Contact Sales',
  },
];

// Placeholder generated tool for demonstration
export const EXAMPLE_GENERATED_TOOL: GeneratedTool = {
  id: 'example-keyword-density-analyzer',
  name: 'Keyword Density Analyzer',
  description: 'Analyzes the keyword density of provided text for a specific keyword.',
  inputs: [
    {
      id: 'text-content',
      label: 'Text Content',
      type: 'textarea',
      placeholder: 'Paste your article content here...',
    },
    {
      id: 'target-keyword',
      label: 'Target Keyword',
      type: 'text',
      placeholder: 'Enter the keyword to analyze...',
    },
  ],
  outputs: [
    {
      id: 'density-result',
      label: 'Keyword Density',
      displayType: 'text',
    },
    {
      id: 'top-keywords',
      label: 'Top 5 Keywords',
      displayType: 'list',
    },
  ],
  agentPromptTemplate: `Analyze the following text content for keyword density of "{{target-keyword}}" and also list the top 5 most frequent keywords (excluding stop words) with their densities.
  Text: """{{text-content}}"""
  Format the output as a JSON object with 'keywordDensity' (float), 'topKeywords' (array of {keyword: string, density: float}).`,
};

export const DASHBOARD_NAV_LINKS: NavLink[] = [
  { name: 'Overview', path: '/dashboard' },
  { name: 'Manage Tools', path: '/dashboard/tools' },
  { name: 'Manage Agents', path: '/dashboard/agents' },
  { name: 'Content Manager', path: '/dashboard/content' },
  { name: 'Analytics', path: '/dashboard/analytics' },
  { name: 'Theme Settings', path: '/dashboard/theme' },
  { name: 'User Management', path: '/dashboard/users' },
];

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Alice Smith', email: 'alice@example.com', role: 'admin' },
  { id: '2', name: 'Bob Johnson', email: 'bob@example.com', role: 'user' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'user' },
];

export const MOCK_ANALYTICS: AnalyticsData = {
  traffic: [
    { date: '2024-01-01', value: 120 },
    { date: '2024-01-08', value: 150 },
    { date: '2024-01-15', value: 130 },
    { date: '2024-01-22', value: 180 },
    { date: '2024-01-29', value: 200 },
    { date: '2024-02-05', value: 220 },
    { date: '2024-02-12', value: 190 },
    { date: '2024-02-19', value: 250 },
    { date: '2024-02-26', value: 280 },
    { date: '2024-03-04', value: 300 },
  ],
  seoScore: [
    { date: '2024-01-01', value: 70 },
    { date: '2024-01-15', value: 72 },
    { date: '2024-01-29', value: 75 },
    { date: '2024-02-12', value: 78 },
    { date: '2024-02-26', value: 80 },
    { date: '2024-03-04', value: 82 },
  ],
  toolUsage: [
    { name: 'Meta Tag Generator', count: 120 },
    { name: 'Keyword Research', count: 90 },
    { name: 'Website Audit', count: 60 },
    { name: 'Content Ideas', count: 80 },
    { name: 'Keyword Density Analyzer', count: 45 },
  ],
};
