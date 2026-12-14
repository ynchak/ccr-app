/** Split pasted text (often from Excel, with \r\n) into trimmed, non-empty lines. */
export const parseLines = (text: string): string[] =>
  text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line !== '');

export const openLinks = (links: string[]) => ({ type: 'open' as const, links });

export const copyLines = (lines: string[]) => ({
  type: 'copy' as const,
  text: lines.join('\n'),
  count: lines.length,
});
