// Level 2 parser: selective column filtering with STATUS computation
// Expects cmd.req_fields array specifying columns to include (order preserved)
// Automatically adds siteID at start and computes STATUS based on operationalState

function stripOuterQuotes(s) {
  if (!s) return s;
  const hasQuotes = (s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"));
  return hasQuotes ? s.slice(1, -1) : s;
}

function computeStatus(operationalStateValue, administrativeStateValue) {
  const opStateStr = (operationalStateValue || '').toLowerCase().trim();
  const adminStateStr = (administrativeStateValue || '').toLowerCase().trim();
  
  // NOK if either contains '0'
  if (opStateStr.includes('0') || adminStateStr.includes('0')) {
    return 'NOK';
  }
  
  // OK if at least one contains '1' (or both are present and both contain '1')
  const hasOp = opStateStr.length > 0;
  const hasAdmin = adminStateStr.length > 0;
  const opIs1 = opStateStr.includes('1');
  const adminIs1 = adminStateStr.includes('1');
  
  if (hasOp && hasAdmin) {
    return (opIs1 && adminIs1) ? 'OK' : 'NOK';
  } else if (hasOp) {
    return opIs1 ? 'OK' : 'NOK';
  } else if (hasAdmin) {
    return adminIs1 ? 'OK' : 'NOK';
  }
  
  // Both missing -> OK by default
  return 'OK';
}

export function parseLevel2(text, cmd) {
  if (!text || !cmd) return null;
  const startMarker = cmd["Start Point"];
  const endMarker = cmd["End Point"];
  const reqFields = cmd.req_fields || [];
  if (!Array.isArray(reqFields) || reqFields.length === 0) return null;

  const startIdx = text.indexOf(startMarker);
  const endIdx = text.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) return null;

  let work_chunk = text.substring(startIdx + startMarker.length, endIdx);
  let lines = work_chunk.replace(/\r\n|\r|\n/g, '\n').split('\n');

  // Extract siteID from last prompt line (ends with '>')
  let siteID = '';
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

  // Find header line after dots + MO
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
      i++;
      continue;
    }
    i++;
  }
  if (headerIndex === -1) return null;
  i = headerIndex;

  // Parse header to build column index map
  const headerLine = stripOuterQuotes(lines[i]);
  const allHeaders = headerLine.split(';').map(h => h.trim());
  const headerMap = new Map();
  allHeaders.forEach((h, idx) => {
    headerMap.set(h, idx);
  });
  i++;

  // Determine which req_fields indices map to raw data (skip SiteID and STATUS, compute after)
  const fieldsToExtract = reqFields.filter(f => f !== 'SiteID' && f !== 'STATUS');
  const operationalStateIdx = headerMap.get('operationalState');

  const rows = [];
  while (i < lines.length) {
    const raw = lines[i];
    i++;
    if (!raw) continue;
    const t = raw.trim();
    if (t === '' || t.startsWith('>') || t.includes(endMarker)) continue;

    const ln = stripOuterQuotes(raw.trimEnd());
    const cols = ln.split(';').map(c => c.trim());

    const row = [];
    // Prepend siteID if in req_fields
    if (reqFields.includes('SiteID')) {
      row.push(siteID);
    }

    // Extract requested fields in order
    for (const field of fieldsToExtract) {
      const idx = headerMap.get(field);
      if (idx !== undefined && idx < cols.length) {
        row.push(cols[idx]);
      } else {
        row.push('');
      }
    }

    // Compute STATUS if in req_fields
    if (reqFields.includes('STATUS')) {
      const opStateIdx = headerMap.get('operationalState');
      const adminStateIdx = headerMap.get('administrativeState');
      const opStateVal = opStateIdx !== undefined && opStateIdx < cols.length ? cols[opStateIdx] : '';
      const adminStateVal = adminStateIdx !== undefined && adminStateIdx < cols.length ? cols[adminStateIdx] : '';
      row.push(computeStatus(opStateVal, adminStateVal));
    }

    if (row.length > 0) rows.push(row);
  }

  if (!rows.length) return null;

  // Build final headers from req_fields (they are the requested column order)
  const headers = reqFields;

  return { header: cmd.Header, headers, rows, work_chunk, meta: { siteID, level: 2 } };
}
