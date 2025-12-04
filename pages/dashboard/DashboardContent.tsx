// pages/dashboard/DashboardContent.tsx
import React, { useState, useCallback } from 'react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { BlogPost } from '../../types';
import { PLACEHOLDER_BLOG_POSTS } from '../../constants';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import Textarea from '../../components/Textarea';
import Alert from '../../components/Alert';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

const DashboardContent: React.FC = () => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(PLACEHOLDER_BLOG_POSTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPost, setCurrentPost] = useState<BlogPost | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [showAlert, setShowAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const openModal = useCallback((post?: BlogPost) => {
    setCurrentPost(post || null);
    setFormErrors({});
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setCurrentPost(null);
    setFormErrors({});
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setCurrentPost((prev) => ({
      ...(prev || {
        id: '',
        title: '',
        slug: '',
        author: 'Admin',
        date: new Date().toISOString().split('T')[0],
        excerpt: '',
        imageUrl: 'https://picsum.photos/600/400?random=' + Math.floor(Math.random() * 100),
        content: '',
      }),
      [id]: value,
    }));
    if (formErrors[id]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  }, [formErrors]);

  const validateForm = useCallback(() => {
    const errors: Record<string, string> = {};
    if (!currentPost?.title?.trim()) errors.title = 'Title is required.';
    if (!currentPost?.content?.trim()) errors.content = 'Content is required.';
    if (!currentPost?.excerpt?.trim()) errors.excerpt = 'Excerpt is required.';
    if (!currentPost?.imageUrl?.trim()) errors.imageUrl = 'Image URL is required.';
    if (!currentPost?.slug?.trim()) errors.slug = 'Slug is required.';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }, [currentPost]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || !currentPost) {
      return;
    }

    if (currentPost.id) {
      // Update existing post
      setBlogPosts((prev) =>
        prev.map((post) => (post.id === currentPost.id ? currentPost : post))
      );
      setShowAlert({ type: 'success', message: 'Blog post updated successfully!' });
    } else {
      // Add new post
      const newId = String(blogPosts.length + 1);
      const newPostWithId = { ...currentPost, id: newId };
      setBlogPosts((prev) => [...prev, newPostWithId]);
      setShowAlert({ type: 'success', message: 'New blog post created successfully!' });
    }
    closeModal();
  }, [currentPost, blogPosts, validateForm, closeModal]);

  const handleDelete = useCallback((id: string) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      setBlogPosts((prev) => prev.filter((post) => post.id !== id));
      setShowAlert({ type: 'success', message: 'Blog post deleted successfully!' });
    }
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-extrabold text-text mb-8">Content Manager</h1>

      {showAlert && (
        <Alert
          type={showAlert.type}
          message={showAlert.message}
          onClose={() => setShowAlert(null)}
          autoClose={5000}
          className="mb-6"
        />
      )}

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-text">Blog Posts</h2>
        <Button onClick={() => openModal()} variant="primary">
          Create New Post
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <Card key={post.id} className="p-5 flex flex-col justify-between" hoverable>
            <div>
              <img src={post.imageUrl} alt={post.title} className="w-full h-32 object-cover rounded-md mb-3" />
              <h3 className="text-xl font-semibold text-text mb-2 line-clamp-2">{post.title}</h3>
              <p className="text-text-secondary text-sm line-clamp-3">{post.excerpt}</p>
              <p className="text-xs text-text-secondary mt-2">By {post.author} on {post.date}</p>
            </div>
            <div className="flex space-x-2 mt-4">
              <Button variant="outline" size="sm" onClick={() => openModal(post)}>
                <PencilIcon className="h-4 w-4 mr-1" /> Edit
              </Button>
              <Button variant="danger" size="sm" onClick={() => handleDelete(post.id)}>
                <TrashIcon className="h-4 w-4 mr-1" /> Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal} title={currentPost?.id ? 'Edit Blog Post' : 'Create New Blog Post'}>
        <form onSubmit={handleSubmit}>
          <Input
            id="title"
            label="Title"
            value={currentPost?.title || ''}
            onChange={handleChange}
            error={formErrors.title}
          />
          <Input
            id="slug"
            label="Slug (e.g., my-awesome-post)"
            value={currentPost?.slug || ''}
            onChange={handleChange}
            error={formErrors.slug}
          />
          <Textarea
            id="excerpt"
            label="Excerpt"
            value={currentPost?.excerpt || ''}
            onChange={handleChange}
            error={formErrors.excerpt}
            rows={3}
          />
          <Input
            id="imageUrl"
            label="Image URL"
            value={currentPost?.imageUrl || ''}
            onChange={handleChange}
            error={formErrors.imageUrl}
          />
          <Textarea
            id="content"
            label="Content (Markdown)"
            value={currentPost?.content || ''}
            onChange={handleChange}
            error={formErrors.content}
            rows={10}
          />
          <div className="flex justify-end gap-3 mt-8">
            <Button type="button" variant="ghost" onClick={closeModal}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {currentPost?.id ? 'Save Changes' : 'Create Post'}
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export default DashboardContent;