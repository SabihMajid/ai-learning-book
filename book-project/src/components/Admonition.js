import React from 'react';
import { FaInfoCircle, FaLightbulb, FaExclamationTriangle, FaExclamationCircle } from 'react-icons/fa';

const Admonition = ({ type = 'note', title, children }) => {
  const getTypeConfig = () => {
    switch (type) {
      case 'tip':
        return {
          icon: <FaLightbulb className="text-accent-green-500" />,
          className: 'admonition-tip',
          title: title || 'Tip'
        };
      case 'warning':
        return {
          icon: <FaExclamationTriangle className="text-yellow-500" />,
          className: 'admonition-warning',
          title: title || 'Warning'
        };
      case 'caution':
        return {
          icon: <FaExclamationCircle className="text-red-500" />,
          className: 'admonition-caution',
          title: title || 'Caution'
        };
      case 'note':
      default:
        return {
          icon: <FaInfoCircle className="text-accent-blue-500" />,
          className: 'admonition-note',
          title: title || 'Note'
        };
    }
  };

  const config = getTypeConfig();

  return (
    <div className={`admonition ${config.className}`}>
      <div className="flex items-start">
        <div className="mr-3 mt-0.5 flex-shrink-0">
          {config.icon}
        </div>
        <div>
          <h5 className="font-bold text-lg mb-1">{config.title}</h5>
          <div className="text-charcoal-200">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Admonition;