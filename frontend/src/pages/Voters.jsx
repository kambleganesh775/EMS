import React, { useState, useEffect } from 'react';
import { Search, Filter, Upload, Download } from 'lucide-react';
import axios from 'axios';

const Voters = () => {
  const [voters, setVoters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVoters();
  }, []);

  const fetchVoters = async () => {
    try {
      const response = await axios.get('/api/voters', {
        headers: { Authorization: `Bearer DUMMY_TOKEN` }
      });
      setVoters(response.data);
    } catch (error) {
      console.error('Failed to fetch voters:', error);
      setVoters([
        { id: 1, voterId: 'VOTER12345', name: 'Amit Kumar', age: 35, gender: 'Male', ward: 'West Zone', booth: 'Booth 1A', tag: 'Undecided' },
        { id: 2, voterId: 'VOTER67890', name: 'Sunita Singh', age: 42, gender: 'Female', ward: 'Ward 4', booth: 'Booth 4B', tag: 'Supporter' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getTagColor = (tag) => {
    switch (tag) {
      case 'Supporter': return 'bg-green-100 text-green-800';
      case 'Opposition': return 'bg-red-100 text-red-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold">Voter Database</h1>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center hover:bg-gray-50 shadow-sm dark:bg-gray-800 dark:border-gray-600 dark:text-gray-200">
            <Upload className="w-5 h-5 mr-2" /> Import Excel
          </button>
          <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center shadow-sm">
            <Download className="w-5 h-5 mr-2" /> Export
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 mb-6 p-4 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-700 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-gray-900 dark:text-white"
            placeholder="Search voters by name, ID, or phone..."
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="text-gray-400 w-5 h-5" />
          <select className="border-gray-300 dark:border-gray-600 rounded-md text-sm py-2 pl-3 pr-8 focus:outline-none focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
            <option>All Wards</option>
            <option>West Zone</option>
            <option>Ward 4</option>
          </select>
          <select className="border-gray-300 dark:border-gray-600 rounded-md text-sm py-2 pl-3 pr-8 focus:outline-none focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
            <option>All Tags</option>
            <option>Supporter</option>
            <option>Undecided</option>
            <option>Opposition</option>
          </select>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Voter ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Age/Gender</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Ward/Booth</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status Tag</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {loading ? (
              <tr><td colSpan="5" className="px-6 py-4 text-center">Loading...</td></tr>
            ) : voters.length === 0 ? (
              <tr><td colSpan="5" className="px-6 py-4 text-center">No voters found.</td></tr>
            ) : (
              voters.map((voter) => (
                <tr key={voter.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{voter.voterId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{voter.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{voter.age} / {voter.gender.charAt(0)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{voter.ward} - {voter.booth}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getTagColor(voter.tag)}`}>
                      {voter.tag || 'Unknown'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Voters;
