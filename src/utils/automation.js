/**
 * Mock automation function that processes a log file and generates reports
 * @param {File} logFile - The uploaded log.txt file
 * @returns {Promise<{csv: Blob, pdf: Blob}>} - Generated CSV and PDF blobs
 */
export const runAutomation = async (logFile) => {
  return new Promise((resolve, reject) => {
    // Simulate processing time
    setTimeout(() => {
      try {
        // Read the log file content
        const reader = new FileReader();
        
        reader.onload = (e) => {
          const content = e.target.result;
          
          // Generate mock CSV content
          const csvContent = generateMockCSV(content);
          const csvBlob = new Blob([csvContent], { type: 'text/csv' });
          
          // Generate mock PDF content
          const pdfBlob = generateMockPDF(content);
          
          resolve({
            csv: csvBlob,
            pdf: pdfBlob
          });
        };
        
        reader.onerror = () => {
          reject(new Error('Failed to read file'));
        };
        
        reader.readAsText(logFile);
      } catch (error) {
        reject(error);
      }
    }, 2000); // 2 second delay to simulate processing
  });
};

/**
 * Generate mock CSV report from log content
 */
const generateMockCSV = (logContent) => {
  const lines = logContent.split('\n').filter(line => line.trim());
  const timestamp = new Date().toISOString();
  
  let csv = 'Timestamp,Level,Message,Line Number\n';
  
  lines.forEach((line, index) => {
    const level = detectLogLevel(line);
    const cleanLine = line.replace(/,/g, ';').substring(0, 100);
    csv += `${timestamp},${level},"${cleanLine}",${index + 1}\n`;
  });
  
  // Add summary
  csv += '\n\nSummary\n';
  csv += `Total Lines,${lines.length}\n`;
  csv += `Processed At,${new Date().toLocaleString()}\n`;
  csv += `File Size,${(logContent.length / 1024).toFixed(2)} KB\n`;
  
  return csv;
};

/**
 * Generate mock PDF report (as a simple text-based PDF)
 */
const generateMockPDF = (logContent) => {
  const lines = logContent.split('\n').filter(line => line.trim());
  
  // Simple PDF structure (this is a mock - in production you'd use a library like jsPDF)
  const pdfContent = `
%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj

2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj

3 0 obj
<<
/Type /Page
/Parent 2 0 R
/Resources <<
/Font <<
/F1 <<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica
>>
>>
>>
/MediaBox [0 0 612 792]
/Contents 4 0 R
>>
endobj

4 0 obj
<<
/Length ${100 + logContent.length}
>>
stream
BT
/F1 12 Tf
50 750 Td
(ReportGen - Log Analysis Report) Tj
0 -20 Td
(Generated: ${new Date().toLocaleString()}) Tj
0 -20 Td
(Total Lines: ${lines.length}) Tj
0 -20 Td
(File Size: ${(logContent.length / 1024).toFixed(2)} KB) Tj
0 -40 Td
(Log Summary:) Tj
0 -20 Td
(This is a mock PDF report.) Tj
0 -20 Td
(In production, use a library like jsPDF or pdfmake.) Tj
ET
endstream
endobj

xref
0 5
0000000000 65535 f
0000000009 00000 n
0000000058 00000 n
0000000115 00000 n
0000000317 00000 n
trailer
<<
/Size 5
/Root 1 0 R
>>
startxref
${450 + logContent.length}
%%EOF
`;
  
  return new Blob([pdfContent], { type: 'application/pdf' });
};

/**
 * Detect log level from a log line
 */
const detectLogLevel = (line) => {
  const upperLine = line.toUpperCase();
  if (upperLine.includes('ERROR')) return 'ERROR';
  if (upperLine.includes('WARN')) return 'WARNING';
  if (upperLine.includes('INFO')) return 'INFO';
  if (upperLine.includes('DEBUG')) return 'DEBUG';
  return 'UNKNOWN';
};
