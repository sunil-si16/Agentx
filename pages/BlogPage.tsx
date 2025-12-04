// pages/BlogPage.tsx
import React from 'react';
import { PLACEHOLDER_BLOG_POSTS } from '../constants';
import BlogCard from '../components/BlogCard';

const BlogPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 transition-colors duration-300">
      <h1 className="text-4xl md:text-5xl font-extrabold text-text text-center mb-8">
        AI Insights & SEO Strategies
      </h1>
      <p className="text-lg md:text-xl text-text-secondary text-center max-w-3xl mx-auto mb-16">
        Stay updated with the latest trends in AI, SEO, and digital marketing. Discover expert tips, in-depth analyses,
        and thought leadership from the WorldClass AI team.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PLACEHOLDER_BLOG_POSTS.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default BlogPage;