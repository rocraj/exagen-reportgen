import * as XLSX from 'xlsx';
import { getCellColor } from './colors';
import html2pdf from 'html2pdf.js';
import { Workbook } from 'exceljs';

/**
 * Mock automation function that processes a log file and generates reports
 * @param {File} logFile - The uploaded log.txt file
 * @param {Array} parsedSections - Parsed sections from the log
 * @returns {Promise<{csv: Blob, pdf: Blob, excel: Blob}>} - Generated CSV, PDF, and Excel blobs
 */
export const runAutomation = async (logFile, parsedSections = []) => {
  return new Promise((resolve, reject) => {
    // Simulate processing time
    setTimeout(async () => {
      try {
        // Read the log file content
        const reader = new FileReader();
        
        reader.onload = async (e) => {
          const content = e.target.result;
          const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
          
          // Generate mock CSV content
          const csvContent = generateMockCSV(content);
          const csvBlob = new Blob([csvContent], { type: 'text/csv' });
          
          // Generate PDF with parsed sections (async)
          const pdfBlob = await generatePDFFromSections(parsedSections);
          
          // Generate Excel workbook with parsed sections (async)
          const excelBlob = await generateExcelWorkbook(parsedSections);
          
          resolve({
            csv: { blob: csvBlob, filename: `report-${timestamp}.csv` },
            pdf: { blob: pdfBlob, filename: `report-${timestamp}.pdf` },
            excel: { blob: excelBlob, filename: `report-${timestamp}.xlsx` }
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
 * Generate Excel workbook with sheets for each parsed section using ExcelJS
 */
const generateExcelWorkbook = async (parsedSections) => {
  const workbook = new Workbook();
  
  parsedSections.forEach((section, idx) => {
    if (!section || !section.headers || !section.rows) return;
    
    // Create worksheet with section header as name (sanitize for Excel limits)
    const sheetName = (section.header || `Section ${idx + 1}`).substring(0, 31).replace(/[/\\?*\[\]]/g, '');
    const worksheet = workbook.addWorksheet(sheetName);
    
    // Add header row
    const headerRow = worksheet.addRow(section.headers);
    headerRow.font = { bold: true, color: { argb: 'FF1f2937' } };
    headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF3F4F6' } };
    
    // Add data rows with colors
    section.rows.forEach(row => {
      const dataRow = worksheet.addRow(row);
      dataRow.eachCell((cell, colNumber) => {
        const cellValue = cell.value;
        const color = getCellColor(cellValue);
        
        if (color === 'green') {
          // True green
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF00FF00' } };
          cell.font = { color: { argb: 'FF000000' }, bold: true };
        } else if (color === 'red') {
          // True red
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFF0000' } };
          cell.font = { color: { argb: 'FFFFFFFF' }, bold: true };
        }
        
        cell.border = {
          top: { style: 'thin', color: { argb: 'FFd1d5db' } },
          left: { style: 'thin', color: { argb: 'FFd1d5db' } },
          bottom: { style: 'thin', color: { argb: 'FFd1d5db' } },
          right: { style: 'thin', color: { argb: 'FFd1d5db' } }
        };
      });
    });
    
    // Set column widths
    const maxColWidth = Math.max(...section.headers.map(h => h.toString().length));
    worksheet.columns = section.headers.map(() => ({
      width: Math.min(maxColWidth + 2, 50)
    }));
  });
  
  // Generate Excel file as blob
  const blob = await workbook.xlsx.writeBuffer();
  return new Blob([blob], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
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
 * Generate PDF report with all parsed sections, headers, tables, and colors
 */
const generatePDFFromSections = async (parsedSections) => {
  // Create HTML element with all sections
  const element = document.createElement('div');
  element.style.padding = '20px';
  element.style.fontFamily = 'Arial, sans-serif';
  element.style.color = '#333';
  
  // Add title
  const title = document.createElement('h1');
  title.textContent = 'ReportGen - Log Analysis Report';
  title.style.borderBottom = '2px solid #4f46e5';
  title.style.paddingBottom = '10px';
  title.style.marginBottom = '15px';
  element.appendChild(title);
  
  // Add metadata
  const metadata = document.createElement('p');
  metadata.innerHTML = `<strong>Generated:</strong> ${new Date().toLocaleString()}<br><strong>Total Sections:</strong> ${parsedSections.length}`;
  element.appendChild(metadata);
  
  const hr = document.createElement('hr');
  element.appendChild(hr);
  
  // Add each section with its header and table
  parsedSections.forEach((section) => {
    if (!section || !section.headers || !section.rows) return;
    
    // Section header
    const sectionHeader = document.createElement('h2');
    sectionHeader.textContent = section.header || 'Section';
    sectionHeader.style.color = '#1f2937';
    sectionHeader.style.borderBottom = '1px solid #e5e7eb';
    sectionHeader.style.paddingBottom = '8px';
    sectionHeader.style.marginTop = '30px';
    sectionHeader.style.marginBottom = '15px';
    element.appendChild(sectionHeader);
    
    // Create table
    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.borderCollapse = 'collapse';
    table.style.marginBottom = '20px';
    table.style.fontSize = '12px';
    
    // Add header row
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    section.headers.forEach(header => {
      const th = document.createElement('th');
      th.textContent = header;
      th.style.border = '1px solid #d1d5db';
      th.style.padding = '8px 12px';
      th.style.textAlign = 'left';
      th.style.backgroundColor = '#f3f4f6';
      th.style.fontWeight = 'bold';
      th.style.color = '#1f2937';
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);
    
    // Add data rows
    const tbody = document.createElement('tbody');
    section.rows.forEach((row, rowIdx) => {
      const tr = document.createElement('tr');
      tr.style.backgroundColor = rowIdx % 2 === 0 ? '#f9fafb' : 'white';
      
      row.forEach(cell => {
        const td = document.createElement('td');
        td.textContent = cell;
        td.style.border = '1px solid #d1d5db';
        td.style.padding = '8px 12px';
        td.style.textAlign = 'left';
        
        // Apply colors - true green and red
        const color = getCellColor(cell);
        if (color === 'green') {
          td.style.backgroundColor = '#00ff00';
          td.style.color = '#000000';
        } else if (color === 'red') {
          td.style.backgroundColor = '#ff0000';
          td.style.color = '#ffffff';
        }
        
        tr.appendChild(td);
      });
      
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    element.appendChild(table);
  });
  
  // Generate PDF from HTML element
  const options = {
    margin: 10,
    filename: 'report.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { orientation: 'landscape', unit: 'mm', format: 'a4' }
  };
  
  return new Promise((resolve) => {
    html2pdf()
      .set(options)
      .from(element)
      .outputPdf('blob')
      .then((blob) => {
        resolve(blob);
      });
  });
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
