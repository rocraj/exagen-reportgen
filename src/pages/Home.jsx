import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import FileUpload from '../components/FileUpload';
import { runAutomation } from '../utils/automation';
import { level1_generation_from_cmd } from '../utils/parser';
import cmds from '../utils/cmd_ref';
import { downloadFile } from '../utils/fileUtils';
import { getCellColor } from '../utils/colors';

const Home = () => {
  const { user, logout } = useAuth();
  const [selectedFile, setSelectedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState(null);
  const [fileContent, setFileContent] = useState('');
  const [cellStatusTable, setCellStatusTable] = useState(null);
  const [parsedSections, setParsedSections] = useState([]);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setResults(null);
    setFileContent('');
    setCellStatusTable(null);
    setParsedSections([]);
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target.result || '';
        // Use markers from cmd_ref.js to parse all sections
        const list = Array.isArray(cmds) ? cmds : [];
        const sections = list
          .map(c => level1_generation_from_cmd(text, c))
          .filter(Boolean);
        setParsedSections(sections);
        // Display only the first work_chunk in preview (optional)
        setFileContent(sections[0]?.work_chunk || '');
        // Keep backward single-table support for the first section
        setCellStatusTable(sections[0] || null);
      };
      reader.onerror = () => {
        setFileContent('Error reading file');
      };
      reader.readAsText(file);
    }
  };

  const handleRunAutomation = async () => {
    if (!selectedFile) {
      alert('Please select a file first');
      return;
    }

    setIsProcessing(true);
    try {
      const output = await runAutomation(selectedFile, parsedSections);
      setResults(output);
    } catch (error) {
      alert('Error processing file: ' + error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = (type) => {
    if (results) {
      if (type === 'csv') {
        downloadFile(results.csv.blob, results.csv.filename, 'text/csv');
      } else if (type === 'pdf') {
        downloadFile(results.pdf.blob, results.pdf.filename, 'application/pdf');
      } else if (type === 'excel') {
        downloadFile(results.excel.blob, results.excel.filename, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">ReportGen Webpage</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{user?.email}</span>
            <button
              onClick={logout}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Upload Log File
          </h2>
          
          <FileUpload
            onFileSelect={handleFileSelect}
            selectedFile={selectedFile}
          />

          {fileContent && !results && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">File Preview</h3>
              <div className="border rounded-md bg-gray-100 p-3 h-64 overflow-auto text-xs whitespace-pre-wrap font-mono">
                {fileContent}
              </div>
            </div>
          )}

          {parsedSections.length > 0 && !results && (
            <div className="mt-8 space-y-10">
              {parsedSections.map((section, sIdx) => (
                <div key={sIdx}>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{section.header || 'Section'}</h3>
                  <div className="overflow-x-auto">
                    <table className="report-table">
                      <thead>
                        <tr>
                          {section.headers.map((h) => (
                            <th key={h + sIdx} className="report-th px-3 py-2 text-left text-xs font-medium uppercase tracking-wider">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.rows.map((row, idx) => (
                          <tr key={sIdx + '-' + idx} className="hover:bg-gray-50">
                            {row.map((cell, cidx) => {
                              const cellColor = getCellColor(cell);
                              let cellClass = 'px-3 py-2 text-sm text-gray-800 whitespace-nowrap font-mono';
                              let cellStyle = {};
                              if (cellColor === 'green') {
                                cellStyle = { backgroundColor: '#00ff00', color: '#000000', fontWeight: 'bold' };
                              } else if (cellColor === 'red') {
                                cellStyle = { backgroundColor: '#ff0000', color: '#ffffff', fontWeight: 'bold' };
                              }
                              return (
                                <td key={sIdx + '-' + idx + '-' + cidx} className={cellClass} style={cellStyle}>
                                  {cell}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedFile && !results && (
            <button
              onClick={handleRunAutomation}
              disabled={isProcessing}
              className={`mt-6 w-full py-3 px-6 rounded-lg font-medium text-white transition ${
                isProcessing
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {isProcessing ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Processing...
                </span>
              ) : (
                'Run Automation'
              )}
            </button>
          )}

          {results && (
            <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 mb-4">
                <svg
                  className="h-6 w-6 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h3 className="text-lg font-semibold text-green-800">
                  Processing Complete!
                </h3>
              </div>
              
              <p className="text-sm text-green-700 mb-6">
                Your reports have been generated successfully. Download them below.
              </p>
              
              <div className="flex gap-4">
                <button
                  onClick={() => handleDownload('csv')}
                  className="flex-1 py-3 px-4 bg-white border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition font-medium"
                >
                  Download CSV
                </button>
                <button
                  onClick={() => handleDownload('pdf')}
                  className="flex-1 py-3 px-4 bg-white border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition font-medium"
                >
                  Download PDF
                </button>
                <button
                  onClick={() => handleDownload('excel')}
                  className="flex-1 py-3 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
                >
                  Download Excel
                </button>
              </div>
              
              <button
                onClick={() => {
                  setSelectedFile(null);
                  setResults(null);
                  setFileContent('');
                  setCellStatusTable(null);
                  setParsedSections([]);
                }}
                className="mt-4 w-full py-2 text-sm text-gray-600 hover:text-gray-800 font-medium"
              >
                Process another file
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Home;
