import React, { useState } from 'react';
import { useCatalog } from '../../context/CatalogContext';
import { publishCatalog, REPO } from '../../sync';

const read = (k: string) => localStorage.getItem(k) || '';

export const PublishBar: React.FC = () => {
  const { db } = useCatalog();
  const [repo, setRepo] = useState(() => read('cf_repo') || REPO);
  const [token, setToken] = useState(() => read('cf_token'));
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const publish = async () => {
    setBusy(true); setMsg('Publicando…');
    try {
      await publishCatalog(db, repo.trim(), token.trim());
      localStorage.setItem('cf_repo', repo.trim());
      localStorage.setItem('cf_token', token.trim());
      setMsg('Publicado. Os outros navegadores recebem ao recarregar a página.');
    } catch (e) { setMsg((e as Error).message); }
    setBusy(false);
  };
  const input = 'min-w-0 flex-1 rounded-lg border border-zinc-700 bg-black/40 px-3 py-2 text-sm';
  return (
    <section className="mb-6 rounded-2xl bg-zinc-900 p-4">
      <h2 className="font-semibold">Publicar para todos</h2>
      <p className="mb-3 text-xs text-zinc-400">Suas alterações ficam só neste navegador até você publicar. O token fica salvo apenas aqui.</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input className={input} aria-label="Repositório" placeholder="usuario/repositorio" value={repo} onChange={(e) => setRepo(e.target.value)} />
        <input className={input} aria-label="Token do GitHub" placeholder="Token do GitHub" type="password" value={token} onChange={(e) => setToken(e.target.value)} />
        <button onClick={publish} disabled={busy || !repo || !token} className="rounded-full bg-red-600 px-6 py-2 text-sm font-bold disabled:opacity-40 cursor-pointer">Publicar</button>
      </div>
      {msg && <p role="status" className="mt-2 text-sm text-zinc-200">{msg}</p>}
    </section>
  );
};
