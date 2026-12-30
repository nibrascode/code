// api/_ziruv-core.js üçün tip elanı (src/routes/api/ziruv.ts bu modulu işlədir).
export const STATUS_MARK: string;
export function decodeEntities(s: string): string;
export function htmlToText(html: string): string;
export function readPage(url: string, limit?: number): Promise<{ url: string; title: string; text: string; error?: string }>;
export function bingNews(query: string): Promise<{ title: string; url: string; date: string; snippet: string; source: string }[]>;
export function searchSite(query: string): Promise<unknown[]>;
export function webSearch(query: string, userText?: string): Promise<unknown[]>;
export function runZiruv(opts: {
  base: string;
  model: string;
  history: { role: string; content: string }[];
  webSearch: boolean;
  write: (s: string) => void;
}): Promise<{ ok: boolean; wrote?: boolean; status?: number; error?: string }>;
