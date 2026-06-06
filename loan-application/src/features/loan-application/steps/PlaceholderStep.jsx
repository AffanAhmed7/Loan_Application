import React from 'react';

const PlaceholderStep = ({ title }) => {
  return (
    <div className="py-12 flex flex-col items-center justify-center bg-white rounded-lg border border-dashed border-gray-300">
      <h2 className="text-2xl font-bold text-gray-700 mb-2">{title}</h2>
      <p className="text-gray-500 text-center max-w-md">
        This step is currently under construction. Future implementation will include form fields and validation logic.
      </p>
    </div>
  );
};

export default PlaceholderStep;
