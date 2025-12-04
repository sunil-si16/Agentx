// components/ContactForm.tsx
import React, { useState } from 'react';
import Button from './Button';
import Input from './Input';
import Textarea from './Textarea';
import Alert from './Alert';

interface ContactFormProps {
  className?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ className = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setLoading(true);
    setAlert(null);

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate network delay
      console.log('Form submitted:', formData);
      setAlert({ type: 'success', message: 'Your message has been sent successfully!' });
      setFormData({ name: '', email: '', message: '' }); // Clear form
    } catch (error) {
      console.error('Submission error:', error);
      setAlert({ type: 'error', message: 'There was an error sending your message. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`bg-secondary p-8 rounded-xl shadow-lg border border-secondary ${className}`}>
      <h3 className="text-2xl font-bold text-text mb-6 text-center">Send us a message</h3>
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
          autoClose={5000}
          className="mb-4"
        />
      )}
      <Input
        id="name"
        label="Name"
        type="text"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
      />
      <Input
        id="email"
        label="Email"
        type="email"
        placeholder="your@example.com"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
      />
      <Textarea
        id="message"
        label="Message"
        placeholder="Your message to us..."
        rows={5}
        value={formData.message}
        onChange={handleChange}
        error={errors.message}
      />
      <Button type="submit" className="w-full mt-6" loading={loading} disabled={loading}>
        {loading ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
};

export default ContactForm;