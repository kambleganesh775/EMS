import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle, AlertTriangle } from 'lucide-react';
import axios from 'axios';

const OCRScanner = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
      setError(null);
    }
  };

  const handleScan = async () => {
    if (!file) return;

    setScanning(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('document', file);

    try {
      // API endpoint for OCR using Tesseract backend
      const response = await axios.post('/api/ocr/scan', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      setResult(response.data.text);
    } catch (err) {
      console.error('OCR Error:', err);
      setError('Failed to process document. Please ensure the backend OCR endpoint is running.');
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2">Voter Roll Scanner</h1>
        <p className="text-gray-600 dark:text-gray-400">Upload scanned voter lists (images) to extract structured data using AI.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold mb-4">Upload Document</h2>
          
          <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <input
              type="file"
              id="file-upload"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
              <UploadCloud className="w-12 h-12 text-primary-500 mb-3" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Click to upload or drag and drop</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">PNG, JPG, JPEG up to 10MB</span>
            </label>
          </div>

          {preview && (
            <div className="mt-6">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Selected File Preview:</p>
              <img src={preview} alt="Preview" className="w-full h-48 object-cover rounded-md border border-gray-200 dark:border-gray-700" />
              
              <button
                onClick={handleScan}
                disabled={scanning}
                className="mt-4 w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-2 px-4 rounded-md disabled:bg-primary-400 flex justify-center items-center"
              >
                {scanning ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Scanning with AI...
                  </>
                ) : (
                  'Start Extraction'
                )}
              </button>
            </div>
          )}
        </div>

        {/* Results Section */}
        <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg shadow-inner border border-gray-200 dark:border-gray-700 h-full min-h-[400px] flex flex-col">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <FileText className="w-5 h-5 mr-2" /> Extracted Data
          </h2>

          {!result && !error && !scanning && (
            <div className="flex-1 flex items-center justify-center text-gray-400 dark:text-gray-500 text-sm text-center">
              Upload an image and click scan to see extracted text here.
            </div>
          )}

          {error && (
            <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-4 mb-4">
              <div className="flex">
                <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
                <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
              </div>
            </div>
          )}

          {result && (
            <div className="flex-1 flex flex-col">
              <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-md p-3 mb-4 flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-green-800 dark:text-green-300">Extraction complete! Data can now be exported or synced to the database.</p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md p-4 flex-1 overflow-y-auto whitespace-pre-wrap text-sm font-mono text-gray-800 dark:text-gray-200">
                {result}
              </div>
              
              <button className="mt-4 w-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700 font-bold py-2 px-4 rounded-md">
                Export to CSV
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OCRScanner;
