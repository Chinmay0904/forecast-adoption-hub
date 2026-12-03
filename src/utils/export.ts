/**
 * Browser-side export helpers. No network requests: CSV/JSON files are built in
 * memory and handed to the browser through a temporary object URL.
 */

const escapeCell = (value: unknown): string => {
  if (value === null || value === undefined) return '';
  const text = String(value);
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
};

export const toCSV = (rows: Record<string, unknown>[], columns?: string[]): string => {
  if (!rows.length) return '';
  const keys = columns ?? Object.keys(rows[0]);
  const header = keys.map(escapeCell).join(',');
  const body = rows.map((row) => keys.map((key) => escapeCell(row[key])).join(',')).join('\n');
  return `${header}\n${body}`;
};

export const downloadFile = (filename: string, content: string, mime: string): boolean => {
  try {
    const blob = new Blob([content], { type: `${mime};charset=utf-8;` });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    return true;
  } catch {
    return false;
  }
};

export const exportCSV = (filename: string, rows: Record<string, unknown>[]): boolean => {
  if (!rows.length) return false;
  return downloadFile(filename, toCSV(rows), 'text/csv');
};

export const exportJSON = (filename: string, data: unknown): boolean =>
  downloadFile(filename, JSON.stringify(data, null, 2), 'application/json');

export const todayISO = (): string => new Date().toISOString().slice(0, 10);

export const copyText = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy path below.
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
};
