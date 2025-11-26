/**
 * Download a file to the user's device
 * @param {Blob} blob - The file blob to download
 * @param {string} filename - The name for the downloaded file
 * @param {string} mimeType - The MIME type of the file
 */
export const downloadFile = (blob, filename, mimeType) => {
  // Create a blob with the correct MIME type
  const file = new Blob([blob], { type: mimeType });
  
  // Create a temporary URL for the blob
  const url = URL.createObjectURL(file);
  
  // Create a temporary anchor element and trigger download
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  
  // Cleanup
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Validate file type
 * @param {File} file - The file to validate
 * @param {string[]} allowedExtensions - Array of allowed extensions
 * @returns {boolean} - Whether the file is valid
 */
export const validateFile = (file, allowedExtensions) => {
  if (!file) return false;
  
  const fileName = file.name.toLowerCase();
  return allowedExtensions.some(ext => fileName.endsWith(ext.toLowerCase()));
};

/**
 * Format file size for display
 * @param {number} bytes - Size in bytes
 * @returns {string} - Formatted size string
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};
