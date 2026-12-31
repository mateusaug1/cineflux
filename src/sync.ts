import type { DatabaseSchema } from './types/media';

const FILE = 'public/catalogo.json';
export const REPO: string = import.meta.env.VITE_GITHUB_REPO || '';

const valid = (d: unknown): d is DatabaseSchema =>
  !!d && Array.isArray((d as DatabaseSchema).movies) && Array.isArray((d as DatabaseSchema).series);

export async function fetchCatalog(): Promise<DatabaseSchema | null> {
  const urls = [`${import.meta.env.BASE_URL}catalogo.json`];
  if (REPO) urls.unshift(`https://raw.githubusercontent.com/${REPO}/HEAD/${FILE}`);
  for (const url of urls) {
    try {
      const r = await fetch(`${url}?t=${Date.now()}`, { cache: 'no-store' });
      const d = r.ok ? await r.json() : null;
      if (valid(d)) return d;
    } catch { /* tenta a próxima origem */ }
  }
  return null;
}

export async function publishCatalog(db: DatabaseSchema, repo: string, token: string) {
  const api = `https://api.github.com/repos/${repo}/contents/${FILE}`;
  const headers = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' };
  const current = await fetch(api, { headers, cache: 'no-store' });
  if (!current.ok && current.status !== 404) throw new Error(`GitHub recusou o acesso (${current.status}). Confira repositório e token.`);
  const sha = current.ok ? (await current.json()).sha : undefined;
  const bytes = new TextEncoder().encode(JSON.stringify(db, null, 2));
  const content = btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join(''));
  const r = await fetch(api, { method: 'PUT', headers, body: JSON.stringify({ message: 'Atualiza catálogo', content, sha }) });
  if (!r.ok) throw new Error(`Não foi possível publicar (${r.status}). O token precisa de "Contents: Read and write".`);
}
