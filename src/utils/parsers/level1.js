// Level 1 parser: semicolon-delimited table between markers
// Keeps behavior simple and consistent across commands.

function stripOuterQuotes(s) {
  if (!s) return s;
  const hasQuotes = (s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"));
  return hasQuotes ? s.slice(1, -1) : s;
}

export function parseLevel1(text, cmd) {
  if (!text || !cmd) return null;
  const startMarker = cmd["Start Point"];
  const endMarker = cmd["End Point"];
  const delimiter = ';';
  const requireMO = true;
  const useSitePrompt = true;
  const trimQuotes = true;

  const startIdx = text.indexOf(startMarker);
  const endIdx = text.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) return null;

  let work_chunk = text.substring(startIdx + startMarker.length, endIdx);
  let lines = work_chunk.replace(/\r\n|\r|\n/g, '\n').split('\n');

  let siteID = '';
  if (useSitePrompt) {
    for (let j = lines.length - 1; j >= 0; j--) {
      const ln = lines[j].trim();
      if (ln === '') continue;
      const gtIdx = ln.indexOf('>');
      if (gtIdx > 0) {
        siteID = ln.substring(0, gtIdx).trim();
        lines.splice(j, 1);
        work_chunk = lines.join('\n');
      }
      break;
    }
  }

  let i = 0;
  let headerIndex = -1;
  while (i < lines.length - 1) {
    const ln = lines[i].trim();
    if (/^\.+$/.test(ln)) {
      const nextLine = (lines[i + 1] || '').trim();
      if (!requireMO || nextLine.includes('MO')) {
        headerIndex = i + 1;
        break;
      }
      i++;
      continue;
    }
    i++;
  }
  if (headerIndex === -1) return null;
  i = headerIndex;

  const headerLine = trimQuotes ? stripOuterQuotes(lines[i]) : lines[i];
  let headers = headerLine.split(delimiter).map(h => h.trim());
  if (siteID) headers = ['siteID', ...headers];
  i++;

  const rows = [];
  while (i < lines.length) {
    const raw = lines[i];
    if (!raw) { i++; continue; }
    if (raw.includes(endMarker)) break;
    const lnTrim = raw.trim();
    if (lnTrim === '') { i++; continue; }
    const ln = trimQuotes ? stripOuterQuotes(raw.trimEnd()) : raw.trimEnd();
    let cols = ln.split(delimiter).map(c => c.trim());
    if (siteID) cols = [siteID, ...cols];
    if (cols.length < headers.length) { while (cols.length < headers.length) cols.push(''); }
    else if (cols.length > headers.length) { cols.length = headers.length; }
    rows.push(cols);
    i++;
  }

  if (!headers.length || !rows.length) return null;
  return { header: cmd.Header, headers, rows, work_chunk, meta: { siteID, level: 1 } };
}

// Remark-specific variant: "has date" RSSI pivot
export function parseLevel1HasDate(text, cmd) {
  if (!text || !cmd) return null;
  const startMarker = cmd["Start Point"];
  const endMarker = cmd["End Point"];
  const startIdx = text.indexOf(startMarker);
  const endIdx = text.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) return null;

  const work_chunk = text.substring(startIdx + startMarker.length, endIdx);
  const lines = work_chunk.replace(/\r\n|\r|\n/g, '\n').split('\n');

  let i = 0;
  while (i < lines.length && !/^Date:\s*/.test(lines[i].trim())) i++;
  if (i >= lines.length) return null;
  const dateLine = lines[i].trim();
  const dateVal = dateLine.replace(/^Date:\s*/, '').trim();
  i++;
  if (i >= lines.length) return null;

  const headerLine = lines[i].trim();
  i++;
  const headerTokens = headerLine.split(/\s+/).map(h => h.trim()).filter(Boolean);
  if (headerTokens.length < 3) return null;
  const times = headerTokens.slice(2);

  const objects = [];
  const objMap = new Map();
  while (i < lines.length) {
    const ln = lines[i];
    i++;
    if (!ln) continue;
    const t = ln.trim();
    if (t === '' || t.startsWith('>')) continue;
    const parts = t.split(/\s+/).map(s => s.trim()).filter(Boolean);
    if (parts.length < 2 + times.length) continue;
    const objectId = parts[0];
    const counterName = parts[1];
    const values = parts.slice(2);
    if (!objMap.has(objectId)) {
      objMap.set(objectId, { counter: counterName, valuesByTime: {} });
      objects.push(objectId);
    }
    const entry = objMap.get(objectId);
    for (let ti = 0; ti < times.length; ti++) {
      const timeKey = times[ti];
      entry.valuesByTime[timeKey] = values[ti] ?? '';
    }
  }

  if (!objects.length) return null;

  const counterNameRepresentative = (objects.length ? objMap.get(objects[0]).counter : 'Counter');
  const headers = ['Date', 'Time', 'Counter', ...objects];
  const rows = [];
  for (const time of times) {
    const row = [dateVal, time, counterNameRepresentative];
    for (const obj of objects) {
      const entry = objMap.get(obj);
      row.push(entry.valuesByTime[time] ?? '');
    }
    rows.push(row);
  }

  return { header: cmd.Header, headers, rows, work_chunk, meta: { siteID: '', level: 1, remark: 'has date', date: dateVal, times, objects } };
}
