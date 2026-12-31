# CineFlux — Plataforma de Streaming

Aplicação web de streaming de filmes e séries com design inspirado na Netflix, construída com **React**, **TypeScript**, **Tailwind CSS** e **Lucide React**. Todo o catálogo é gerenciado localmente via estado React + `localStorage`, com suporte completo a **Importar/Exportar `db.json`** no painel administrativo.

---

## Funcionalidades

- **Landing Page Cinematográfica**: Tela inicial com destaque para a marca CineFlux, acesso rápido ao catálogo e ao painel Admin.
- **Catálogo Estilo Netflix (Home)**:
  - Banner Hero em destaque com prévia e botão **Assistir**.
  - Carrosséis horizontais separados para **Filmes** e **Séries**, além de busca em tempo real.
  - **Modal de Detalhes**: Sinopse, backdrop, ano, gênero, classificação indicativa, seletor de **Faixa de Áudio / Dublagem** (ex: Original, Português, Africâner, Dinamarquês) e lista de temporadas/episódios para séries.
  - **Player de Vídeo**: Player HTML5/Embed integrado com tratamento de disponibilidade.
  - **Regra de Episódio Indisponível**: Episódios marcados como *Inativo* ou com URL/ID inválido exibem um pop-up de erro amigável informando indisponibilidade.
- **Painel Admin (`/admin`)**:
  - Protegido por senha lida exclusivamente da variável de ambiente `VITE_ADMIN_PASSWORD`.
  - **Exportar JSON (`db.json`)** e **Importar JSON (`db.json`)** diretamente no topo do painel.
  - **CRUD de Filmes**: Adicionar, editar e excluir filmes com faixas de áudio configuráveis.
  - **CRUD de Séries, Temporadas e Episódios**:
    - Definição dinâmica do número de temporadas (ex: 10 temporadas geram 10 abas instantaneamente).
    - Adição e gerenciamento de episódios por temporada (ID, Título, URL do Vídeo, URL da Thumbnail e Toggle Ativo/Inativo).

---

## Pré-requisitos

- **Node.js** 18+ (recomendado Node 20+)
- **npm** ou **pnpm**

---

## Instalação e Configuração

1. **Clone o repositório e instale as dependências:**

```bash
git clone <url-do-seu-repositorio>
cd cineflux
npm install
```

2. **Configure as variáveis de ambiente (`.env`):**

Copie o arquivo de exemplo `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` e defina sua senha de administrador:

```env
VITE_ADMIN_PASSWORD=sua_senha_segura_aqui
```

> **Importante:** Nunca faça commit do arquivo `.env` nem do arquivo `db.json`. Ambos já estão protegidos no `.gitignore`.

3. **Banco de dados local (`db.example.json`):**

O aplicativo já carrega automaticamente os dados de exemplo de `db.example.json` na primeira execução (e persiste suas alterações no `localStorage`).
Se desejar restaurar ou carregar um arquivo personalizado:
- Acesse o **Painel Admin** -> clique em **Importar JSON** no topo e selecione `db.example.json` (ou seu próprio `db.json`).
- Para salvar um backup local, clique em **Exportar JSON** para baixar o `db.json` atualizado.

4. **Execute o servidor de desenvolvimento:**

```bash
npm run dev
```

Acesse `http://localhost:5173` no navegador.

---

## Scripts Disponíveis

- `npm run dev`: Inicia o servidor de desenvolvimento Vite.
- `npm run build`: Compila o TypeScript e gera o bundle de produção em `dist/`.
- `npm run preview`: Visualiza localmente o build de produção.
- `npm run lint`: Executa o linter (`oxlint`).

---

## Segurança para GitHub

- `.gitignore` bloqueia `node_modules/`, `.env`, `.env.local`, `db.json`, `dist/`, `build/` e arquivos de backup (`*.bak`, `*.backup.json`).
- Nenhuma senha ou credencial é hardcoded no código-fonte. Caso `VITE_ADMIN_PASSWORD` não esteja configurada, a tela de login do Admin exibirá instruções claras para configurar o `.env`.

---

## Versão 3

- **Sincronização:** o catálogo publicado fica em `public/catalogo.json`. No painel Admin, use **Publicar para todos**.
- **Token:** no GitHub, crie um *fine-grained token* só para este repositório, com **Contents: Read and write**. Nunca o coloque no código.
- **Atualização imediata:** defina `VITE_GITHUB_REPO=usuario/repositorio` no build (repositório público). Sem isso, a mudança aparece após o site ser publicado de novo.
- **Vídeos:** link `.mp4` direto (player CineFlux) ou Google Drive (player do próprio Drive).
