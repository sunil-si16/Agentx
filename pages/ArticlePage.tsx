// pages/ArticlePage.tsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PLACEHOLDER_BLOG_POSTS } from '../constants';
import Button from '../components/Button';
import ReactMarkdown from 'react-markdown'; // Assuming react-markdown is used for markdown rendering
import remarkGfm from 'remark-gfm'; // For GitHub Flavored Markdown

const ArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<typeof PLACEHOLDER_BLOG_POSTS[0] | null>(null);

  useEffect(() => {
    const foundPost = PLACEHOLDER_BLOG_POSTS.find((p) => p.slug === slug);
    if (foundPost) {
      setPost(foundPost);
    } else {
      // Handle 404 or redirect
      navigate('/blog');
    }
  }, [slug, navigate]);

  if (!post) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
        <h1 className="text-3xl text-text">Loading article or article not found...</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 transition-colors duration-300">
      <Button onClick={() => window.location.hash = '/blog'} variant="ghost" className="mb-8">
        &larr; Back to Blog
      </Button>

      <article className="max-w-4xl mx-auto bg-secondary p-8 rounded-xl shadow-lg border border-secondary">
        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-64 md:h-96 object-cover object-center rounded-lg mb-8"
        />
        <h1 className="text-4xl md:text-5xl font-extrabold text-text mb-4 leading-tight">{post.title}</h1>
        <div className="text-text-secondary text-sm mb-8 flex justify-between items-center border-b border-secondary pb-4">
          <span>By <span className="font-semibold text-primary">{post.author}</span></span>
          <span>Published on {post.date}</span>
        </div>

        <div className="prose dark:prose-invert max-w-none text-text-secondary leading-relaxed">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </div>
      </article>
    </div>
  );
};

export default ArticlePage;