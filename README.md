# ~/projetos

Portfólio estático com tema terminal/cyberpunk. HTML + CSS + JS puro — sem build, pronto para o GitHub Pages.

## Editar conteúdo

Tudo fica em [`js/projects.js`](js/projects.js):

- `PROFILE` — nome, handle, frases digitadas, bio, links.
- `TYPES` — categorias (extensão, web app, cli…), com tag e cor de destaque.
- `PROJECTS` — a lista de projetos. Para incluir, adicione um bloco; para remover, apague-o:

```js
{
  title: 'Meu Projeto',
  type: 'extension',          // chave de TYPES
  year: 2026,
  description: 'O que ele faz.',
  tags: ['javascript', 'firefox'],
  github: 'meu-repo',         // nome do repositório ou URL completa
}
```

Opcionais: `status` (`'wip'` ou `'archived'`; o padrão é `'online'`), `demo`, `firefox`, `chrome`, `vscode` (URLs) e `links: [{ label, url }]` para qualquer outro link.

## Rodar localmente

Abra o `index.html` no navegador, ou:

```sh
python3 -m http.server 8000
```

## Publicar no GitHub Pages

1. Crie um repositório (ex.: `eduardo239.github.io` para ficar na raiz do domínio).
2. Envie estes arquivos para a branch `main`.
3. Em **Settings → Pages**, escolha **Deploy from a branch** → `main` / `/ (root)`.

Atalhos: `/` foca a busca, `Esc` limpa. Filtros ficam na URL (ex.: `#extension`).
