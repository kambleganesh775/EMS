import React from 'react';
import { FileText, Megaphone, Vote, BarChart, Trophy } from 'lucide-react';

const steps = [
  {
    title: 'Voter Registration',
    description: 'Citizens register to vote. Must be 18+ years old.',
    icon: FileText,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Candidate Nomination',
    description: 'Candidates file their nomination papers and affidavits.',
    icon: Trophy,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'Campaigning',
    description: 'Candidates share their manifesto and rally for support.',
    icon: Megaphone,
    color: 'bg-orange-100 text-orange-600',
  },
  {
    title: 'Voting Day',
    description: 'Registered voters cast their votes using EVMs.',
    icon: Vote,
    color: 'bg-green-100 text-green-600',
  },
  {
    title: 'Counting & Results',
    description: 'Votes are counted under strict supervision and results declared.',
    icon: BarChart,
    color: 'bg-red-100 text-red-600',
  },
];

const ElectionGuide = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Interactive Election Guide</h1>
        <p className="text-gray-600 dark:text-gray-400">Understand the democratic process step-by-step.</p>
      </div>

      <div className="relative border-l-4 border-gray-200 dark:border-gray-700 ml-6 mt-8">
        {steps.map((step, index) => (
          <div key={index} className="mb-10 ml-10 relative">
            <span className={`absolute -left-16 flex h-12 w-12 items-center justify-center rounded-full ring-8 ring-white dark:ring-gray-900 ${step.color}`}>
              <step.icon className="h-6 w-6" />
            </span>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Step {index + 1}: {step.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ElectionGuide;
