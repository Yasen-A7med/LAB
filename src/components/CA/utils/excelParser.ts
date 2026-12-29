import { readSheet } from 'read-excel-file/browser';
import type { SheetColumn, SheetData } from '../types';

function indexToColumnLetter(idx: number): string {
  let temp = idx;
  let letter = '';
  while (temp >= 0) {
    letter = String.fromCharCode((temp % 26) + 65) + letter;
    temp = Math.floor(temp / 26) - 1;
  }
  return letter;
}

export async function parseExcelFile(file: File): Promise<SheetData> {
  const rawRows = await readSheet(file);
  if (!rawRows || rawRows.length < 2) {
    throw new Error('Excel file must contain a header row and at least one recipient row.');
  }

  const headerRow = rawRows[0];
  const columns: SheetColumn[] = headerRow.map((cell, idx) => ({
    letter: indexToColumnLetter(idx),
    index: idx,
    headerName: String(cell ?? `Column ${indexToColumnLetter(idx)}`).trim(),
    sampleValues: rawRows
      .slice(1, 4)
      .map((r) => String(r[idx] ?? '').trim())
      .filter(Boolean),
  }));

  const rows: Record<string, string>[] = [];
  for (let r = 1; r < rawRows.length; r++) {
    const raw = rawRows[r];
    const obj: Record<string, string> = {};
    let hasValue = false;
    columns.forEach((col, cIdx) => {
      const val = String(raw[cIdx] ?? '').trim();
      if (val) hasValue = true;
      obj[col.letter] = val;
    });
    if (hasValue) rows.push(obj);
  }

  if (rows.length === 0) {
    throw new Error('No recipient rows found in the uploaded Excel file.');
  }

  return {
    fileName: file.name,
    columns,
    rows,
    totalRows: rows.length,
  };
}
