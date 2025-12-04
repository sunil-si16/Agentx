// pages/ContactPage.tsx
import React from 'react';
import ContactForm from '../components/ContactForm';
import { MapPinIcon, EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline';

const ContactPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 transition-colors duration-300">
      <h1 className="text-4xl md:text-5xl font-extrabold text-text text-center mb-8">
        Get in Touch
      </h1>
      <p className="text-lg md:text-xl text-text-secondary text-center max-w-3xl mx-auto mb-16">
        Have questions, feedback, or need support? We'd love to hear from you. Reach out to us using the form below
        or through our contact details.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Contact Information */}
        <div className="bg-secondary p-8 rounded-xl shadow-lg border border-secondary">
          <h2 className="text-2xl font-bold text-text mb-6">Our Contact Details</h2>
          <div className="space-y-6">
            <div className="flex items-start">
              <MapPinIcon className="h-6 w-6 text-primary mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-text">Address</h3>
                <p className="text-text-secondary">123 AI Boulevard, Suite 100, Innovation City, AI 90210</p>
              </div>
            </div>
            <div className="flex items-start">
              <EnvelopeIcon className="h-6 w-6 text-primary mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-text">Email</h3>
                <p className="text-text-secondary">
                  <a href="mailto:support@worldclassai.com" className="hover:text-primary transition-colors duration-200">
                    support@worldclassai.com
                  </a>
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <PhoneIcon className="h-6 w-6 text-primary mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-text">Phone</h3>
                <p className="text-text-secondary">
                  <a href="tel:+15551234567" className="hover:text-primary transition-colors duration-200">
                    +1 (555) 123-4567
                  </a>
                </p>
              </div>
            </div>
          </div>
          <div className="mt-10">
            <img
              src="https://picsum.photos/600/400?random=6"
              alt="Contact us illustration"
              className="rounded-xl shadow-md border border-secondary"
            />
          </div>
        </div>

        {/* Contact Form */}
        <ContactForm />
      </div>
    </div>
  );
};

export default ContactPage;