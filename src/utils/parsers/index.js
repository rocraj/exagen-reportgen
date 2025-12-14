// Parser registry and runner for multiple levels
import { parseLevel1, parseLevel1HasDate } from './level1.js';
import { parseLevel2 } from './level2.js';

const registry = {
  'level1': parseLevel1,
  'semicolon-table': parseLevel1, // alias for backward-compat
  'level1-remark-has date': parseLevel1HasDate,
  'level2': parseLevel2,
};

// Resolve parser by name; defaults to semicolon-table
function getParser(name) {
  const key = name || 'level1';
  return registry[key];
}

// Run a command at a given level using the registry
// spec = { parser: string, options: object }
export function runCommand(text, cmd, parserName, remark = null) {
  // remark hook: in future, route to alternate parser based on remark
  const parser = getParser(remark ? `${parserName}-remark-${remark}` : parserName);
  const base = parser || getParser(parserName);
  if (!base) return null;
  return base(text, cmd);
}

export function registerParser(name, fn) {
  if (!name || typeof fn !== 'function') return;
  registry[name] = fn;
}
