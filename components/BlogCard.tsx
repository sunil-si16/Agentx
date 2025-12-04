// components/BlogCard.tsx
import React from 'react';
import { BlogPost } from '../types';
import Card from './Card';
import { Link } from 'react-router-dom';

interface BlogCardProps {
  post: BlogPost;
  className?: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ post, className = '' }) => {
  return (
    <Link to={`/blog/${post.slug}`} className="block">
      <Card className={`overflow-hidden h-full flex flex-col ${className}`} hoverable>
        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-48 object-cover object-center"
        />
        <div className="p-6 flex-grow flex flex-col">
          <h3 className="text-xl font-semibold text-text mb-2 line-clamp-2">{post.title}</h3>
          <p className="text-sm text-text-secondary mb-4 flex-grow line-clamp-3">{post.excerpt}</p>
          <div className="flex justify-between items-center text-xs text-text-secondary">
            <span>By {post.author}</span>
            <span>{post.date}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default BlogCard;