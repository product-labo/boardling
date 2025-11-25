import React from 'react';
import { X } from 'lucide-react';

interface MetricDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  currentValue: string;
  change: string;
  children: React.ReactNode;
}

const MetricDetailModal: React.FC<MetricDetailModalProps> = ({
  isOpen,
  onClose,
  title,
  currentValue,
  change,
  children,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            <div className="flex items-center space-x-3 mt-2">
              <span className="text-3xl font-bold text-gray-900">{currentValue}</span>
              <span
                className={`text-sm font-medium px-2 py-1 rounded ${change.startsWith('+')
                    ? 'bg-green-50 text-green-600'
                    : change.startsWith('-')
                      ? 'bg-red-50 text-red-600'
                      : 'bg-gray-50 text-gray-600'
                  }`}
              >
                {change}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default MetricDetailModal;
