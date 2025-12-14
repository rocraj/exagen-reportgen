// Color coding for table cells based on value content
// Green values indicate healthy/enabled states
// Red values indicate unhealthy/disabled/error states

export const greenValues = [
//   '1',
  '1 (UNLOCKED)',
  '1 (ENABLED)',
  '1 (NOT_BARRED)',
//   'ENABLED',
//   'UNLOCKED',
  'OK',
//   'UP',
//   'ACTIVE',
];

export const redValues = [
//   '0',
  '0 (LOCKED)',
  '0 (DISABLED)',
  '0 (BARRED)',
//   'DISABLED',
//   'LOCKED',
  'NOK',
//   'DOWN',
//   'INACTIVE',
];

/**
 * Determine cell background color based on value
 * Returns 'green', 'red', or null (no color)
 */
export function getCellColor(value) {
  if (!value) return null;
  
  const trimmedValue = value.trim();
  
  if (greenValues.includes(trimmedValue)) {
    return 'green';
  }
  
  if (redValues.includes(trimmedValue)) {
    return 'red';
  }
  
  return null;
}

/**
 * Get CSS class for cell background coloring
 */
export function getCellColorClass(value) {
  const color = getCellColor(value);
  if (color === 'green') return 'bg-green-100';
  if (color === 'red') return 'bg-red-100';
  return '';
}
