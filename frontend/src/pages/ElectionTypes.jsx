import React from 'react';

const types = [
  {
    title: 'Lok Sabha (MP)',
    level: 'National Level',
    role: 'Member of Parliament',
    description: 'Elects representatives to the lower house of India\'s bicameral Parliament. They make laws for the entire country.',
    term: '5 Years',
    color: 'border-blue-500',
  },
  {
    title: 'Vidhan Sabha (MLA)',
    level: 'State Level',
    role: 'Member of Legislative Assembly',
    description: 'Elects representatives to the state legislature. They make laws regarding state-specific issues like police, public health, etc.',
    term: '5 Years',
    color: 'border-green-500',
  },
  {
    title: 'Municipal Corporation',
    level: 'Local Urban Level',
    role: 'Corporator / Councilor',
    description: 'Governs cities and towns. Responsible for local infrastructure, water supply, garbage disposal, and local roads.',
    term: '5 Years',
    color: 'border-purple-500',
  },
  {
    title: 'Zilla Parishad (ZP)',
    level: 'Local Rural Level',
    role: 'ZP Member',
    description: 'District level panchayat for rural administration. Focuses on rural development, agriculture, and village schools.',
    term: '5 Years',
    color: 'border-orange-500',
  },
];

const ElectionTypes = () => {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2">Types of Elections in India</h1>
        <p className="text-gray-600 dark:text-gray-400">Understanding the different tiers of governance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {types.map((type, index) => (
          <div key={index} className={`bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border-t-4 ${type.color}`}>
            <div className="p-6">
              <div className="uppercase tracking-wide text-sm text-primary-600 dark:text-primary-400 font-semibold mb-1">
                {type.level}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{type.title}</h2>
              <div className="inline-block bg-gray-100 dark:bg-gray-700 rounded-full px-3 py-1 text-sm font-medium text-gray-800 dark:text-gray-200 mb-4">
                Role: {type.role}
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {type.description}
              </p>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                <span className="font-semibold text-gray-900 dark:text-white">Term Length: </span>
                <span className="text-gray-600 dark:text-gray-300">{type.term}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ElectionTypes;
