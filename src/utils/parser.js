import { runCommand } from './parsers/index.js';

// Generic generator using an entry from cmd_ref.js
// cmd = { Header, "Start Point", "End Point" }
export function level1_generation_from_cmd(text, cmd) {
  // Delegate to parser registry for level 1
  try {
    const parserName = cmd.level || 'level1';
    const result = runCommand(text, cmd, parserName, cmd.remark || null);
    if (!result) return null;
    const { header, headers, rows, work_chunk } = result;
    return { header, headers, rows, work_chunk };
  } catch (_) {
    return null;
  }
}