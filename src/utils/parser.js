const START_MARKER = 'print $Siteid:Mixed Mode CELL STATUS START';
const END_MARKER = 'print $Siteid:Mixed Mode CELL STATUS END';

// Extract work_chunk and parse CLI semicolon table after series of dot lines
export function level1_generation(text) {
  if (!text) return null;
  const startIdx = text.indexOf(START_MARKER);
  const endIdx = text.indexOf(END_MARKER);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) return null;

  const work_chunk = text.substring(startIdx + START_MARKER.length, endIdx);
  const lines = work_chunk.replace(/\r\n|\r|\n/g, '\n').split('\n');

  // Find the first dot-series line and take the NEXT line as header
  let i = 0;
  let foundDotsLineIndex = -1;
  for (; i < lines.length; i++) {
    const ln = lines[i].trim();
    if (/^\.+$/.test(ln)) { foundDotsLineIndex = i; break; }
  }
  if (foundDotsLineIndex === -1 || foundDotsLineIndex + 1 >= lines.length) return null;
  i = foundDotsLineIndex + 1; // header is the line immediately after dots

  // Header line: take exactly the next line (commonly starts with 'MO')
  let headerLineCandidate = stripOuterQuotes(lines[i]);
  const headerLine = headerLineCandidate;
  const headers = headerLine.split(';').map(h => h.trim());
  i++;

  const rows = [];
  while (i < lines.length) {
    const raw = lines[i];
    if (!raw) { i++; continue; }
    // Stop when hitting explicit END line (ignored for table generation)
    if (raw.includes(END_MARKER)) break;
    const lnTrim = raw.trim();
    if (lnTrim === '') { i++; continue; }

    const ln = stripOuterQuotes(raw.trimEnd());
    // Every non-empty line until END is a data row (header already consumed)
    const cols = ln.split(';').map(c => c.trim());
    // align to headers length
    if (cols.length < headers.length) {
      while (cols.length < headers.length) cols.push('');
    } else if (cols.length > headers.length) {
      cols.length = headers.length;
    }
    rows.push(cols);
    i++;
  }

  if (!headers.length || !rows.length) return null;
  return { headers, rows, work_chunk };
}

// Backward-compatible export using the new generation function
export function parse5GNRCellStatus(text) {
  return level1_generation(text);
}

// Generic generator using an entry from cmd_ref.js
// cmd = { Header, "Start Point", "End Point" }
export function level1_generation_from_cmd(text, cmd) {
  if (!text || !cmd) return null;
  const startMarker = cmd["Start Point"];
  const endMarker = cmd["End Point"];
  const startIdx = text.indexOf(startMarker);
  const endIdx = text.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) return null;

  let work_chunk = text.substring(startIdx + startMarker.length, endIdx);
  let lines = work_chunk.replace(/\r\n|\r|\n/g, '\n').split('\n');

  // Extract siteID from the last non-empty line if it contains '>' (e.g., prompt like "CVMN006173>")
  // Remove that line from work_chunk and lines for final display
  let siteID = '';
  for (let j = lines.length - 1; j >= 0; j--) {
    const ln = lines[j].trim();
    if (ln === '') continue;
    const gtIdx = ln.indexOf('>');
    if (gtIdx > 0) {
      siteID = ln.substring(0, gtIdx).trim();
      // remove this line from lines and rebuild work_chunk
      lines.splice(j, 1);
      work_chunk = lines.join('\n');
    }
    break;
  }
  // Find a dots line where the immediate next line contains 'MO'
  let i = 0;
  let headerIndex = -1;
  while (i < lines.length - 1) {
    const ln = lines[i].trim();
    if (/^\.+$/.test(ln)) {
      const nextLine = (lines[i + 1] || '').trim();
      if (nextLine.includes('MO')) {
        headerIndex = i + 1;
        break;
      }
      // continue searching for a dots line followed by MO
      i++;
      continue;
    }
    i++;
  }
  if (headerIndex === -1) return null;
  i = headerIndex;

  const headerLine = stripOuterQuotes(lines[i]);
  let headers = headerLine.split(';').map(h => h.trim());
  // Prepend siteID header if we captured a siteID
  if (siteID) {
    headers = ['siteID', ...headers];
  }
  i++;

  const rows = [];
  while (i < lines.length) {
    const raw = lines[i];
    if (!raw) { i++; continue; }
    if (raw.includes(endMarker)) break;
    const lnTrim = raw.trim();
    if (lnTrim === '') { i++; continue; }
    const ln = stripOuterQuotes(raw.trimEnd());
    let cols = ln.split(';').map(c => c.trim());
    if (siteID) {
      cols = [siteID, ...cols];
    }
    if (cols.length < headers.length) { while (cols.length < headers.length) cols.push(''); }
    else if (cols.length > headers.length) { cols.length = headers.length; }
    rows.push(cols);
    i++;
  }

  if (!headers.length || !rows.length) return null;
  return { header: cmd.Header, headers, rows, work_chunk };
}

function stripOuterQuotes(s) {
  if (!s) return s;
  const hasQuotes = (s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"));
  return hasQuotes ? s.slice(1, -1) : s;
}

export const _markers = { START_MARKER, END_MARKER };