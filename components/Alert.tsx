// components/Alert.tsx
import React, { ReactNode, useState, useEffect } from 'react';
import { InformationCircleIcon, ExclamationTriangleIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

interface AlertProps {
  type: 'info' | 'warning' | 'success' | 'error';
  message: string | ReactNode;
  onClose?: () => void;
  autoClose?: number; // Time in ms after which the alert automatically closes
  className?: string;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose, autoClose, className }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (autoClose && isVisible) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        if (onClose) onClose();
      }, autoClose);
      return () => clearTimeout(timer);
    }
  }, [autoClose, isVisible, onClose]);

  if (!isVisible) return null;

  const typeStyles = {
    info: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 border-blue-200 dark:border-blue-700',
    warning: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 border-yellow-200 dark:border-yellow-700',
    success: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 border-green-200 dark:border-green-700',
    error: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 border-red-200 dark:border-red-700',
  };

  const iconStyles = {
    info: <InformationCircleIcon className="h-5 w-5 text-blue-500" />,
    warning: <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />,
    success: <CheckCircleIcon className="h-5 w-5 text-green-500" />,
    error: <XCircleIcon className="h-5 w-5 text-red-500" />,
  };

  return (
    <div className={`flex items-center p-4 rounded-lg border ${typeStyles[type]} ${className}`}>
      <div className="flex-shrink-0 mr-3">
        {iconStyles[type]}
      </div>
      <div className="flex-grow text-sm font-medium">
        {message}
      </div>
      {onClose && (
        <button
          onClick={() => {
            setIsVisible(false);
            onClose();
          }}
          className="ml-auto p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2"
        >
          <XCircleIcon className={`h-5 w-5 ${type === 'info' ? 'text-blue-500' : type === 'warning' ? 'text-yellow-500' : type === 'success' ? 'text-green-500' : 'text-red-500'}`} />
        </button>
      )}
    </div>
  );
};

export default Alert;