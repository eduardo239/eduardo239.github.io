/* ==========================================================================
 *  CONFIGURAÇÃO DO PORTFÓLIO
 *  Edite apenas este arquivo para atualizar o site.
 * ========================================================================== */

const PROFILE = {
  name: 'eduardo239',
  handle: 'eduardo239',
  // Usuário usado para montar os links `github` dos projetos
  github: 'eduardo239',
  // Frases que aparecem digitadas abaixo do nome (em loop)
  roles: ['dev full-stack', 'extensions dev', 'cloud computing'],
  bio: 'Construo ferramentas pequenas que resolvem problemas reais. Abaixo está tudo que já saiu do meu terminal.',
  location: 'Brasil',
  stack: 'js · python',
  status: 'disponível',
  links: [
    { label: 'github', url: 'https://github.com/eduardo239' },
    { label: 'email', url: 'mailto:voce@exemplo.com' },
  ],
};

/* Tipos de projeto. A chave é usada no campo `type` de cada projeto.
 * `tag` aparece no card, `label` no filtro, `color` é a cor de destaque. */
const TYPES = {
  extension: { label: 'extensões', tag: 'EXT', color: '#ff2bd6' },
  webapp: { label: 'web apps', tag: 'WEB', color: '#00f0ff' },
  cli: { label: 'cli', tag: 'CLI', color: '#39ff88' },
  lib: { label: 'libs', tag: 'LIB', color: '#f5e663' },
  bot: { label: 'bots', tag: 'BOT', color: '#ff8a3d' },
  winapp: { label: 'windows', tag: 'WIN', color: '#4d9dff' },
  theme: { label: 'temas', tag: 'THM', color: '#b388ff' },
};

/* Lista de projetos (aparecem nesta ordem).
 * Incluir: copie o modelo abaixo para dentro da lista. Remover: apague o bloco.
 *
 *  {
 *    title: "Meu Projeto",
 *    type: "webapp",              // chave de TYPES
 *    year: 2026,
 *    description: "O que ele faz.",
 *    tags: ["react", "typescript"],
 *    github: "meu-repo",          // só o nome do repositório (ou URL completa)
 *  },
 *
 * Opcionais:
 *  status: "wip" | "archived"     (sem status = "online")
 *  demo, firefox, chrome, vscode: "https://..."
 *  links: [{ label, url }]        (qualquer outro link) */
const PROJECTS = [
  {
    title: 'Password Generator',
    type: 'extension',
    year: 2026,
    description:
      'Gera uma senha aleatória e forte e copia para a área de transferência com um clique.',
    tags: ['webextensions', 'javascript', 'firefox', 'chrome'],
    github: 'keyfall',
    firefox: 'https://addons.mozilla.org/en-US/firefox/addon/one-click-password-generator/',
    chrome:
      'https://chromewebstore.google.com/detail/one-click-password-genera/mibmfmhmcdacfcikmbimkookmdffkjdi?hl=pt-BR&authuser=0',
  },
  {
    title: 'Youtube Auto Theater',
    type: 'extension',
    year: 2026,
    description:
      'Ativa o modo teatro do YouTube automaticamente e recolhe o chat das transmissões ao vivo.',
    tags: ['webextensions', 'javascript', 'firefox', 'chrome'],
    github: 'auto-theater',
    firefox: 'https://addons.mozilla.org/en-US/firefox/addon/youtube-auto-theater/',
    chrome:
      'https://chromewebstore.google.com/detail/youtube-auto-theater/ifklmbiafhbeimgkldikeebjipifolca?authuser=0&hl=pt-BR',
  },
  {
    title: 'Rabisco',
    type: 'winapp',
    year: 2026,
    description:
      'Notas adesivas nativas para Windows 11, feitas com WinUI 3 + Windows App SDK (C# / .NET 10) e SQLite.',
    tags: ['C#', 'windows 11', 'dotnet', 'wpf'],
    github: 'rabisco',
  },
  {
    title: 'Anotado',
    type: 'winapp',
    status: 'wip',
    year: 2026,
    description:
      'Editor de texto para Windows, feito com C# / WPF (.NET 10). Não depende de nenhuma biblioteca paga.',
    tags: ['C#', 'windows 11', 'wpf'],
    github: 'anotado',
  },
  {
    title: 'ParView',
    type: 'webapp',
    year: 2026,
    description:
      'Open Parquet, Avro, ORC, Arrow, NetCDF, Excel and more — right in your browser. Nothing is ever sent to a server.',
    tags: ['react', 'typescript', 'webassembly'],
    demo: 'https://eduardo239.com/parview/',
    github: 'parview',
  },
  {
    title: 'TerraFlow',
    type: 'webapp',
    year: 2026,
    description:
      'Construtor visual de módulos Terraform que roda no navegador: escolha recursos, veja o diagrama das conexões e baixe o módulo pronto.',
    tags: ['react', 'typescript', 'terraform'],
    demo: 'https://eduardo239.com/terraflow/',
    github: 'terraflow',
  },
  {
    title: 'PodGraph',
    type: 'webapp',
    year: 2026,
    description:
      'Mapa da infraestrutura em torno de um cluster Kubernetes (GKE, EKS, AKS ou outro), 100% no navegador.',
    tags: ['react', 'typescript', 'kubernetes'],
    demo: 'https://eduardo239.com/podgraph/',
    github: 'podgraph',
  },
  {
    title: 'Relevo UI',
    type: 'lib',
    year: 2026,
    description:
      'Design system 3D para React, com mais de 40 componentes que saltam da tela e afundam ao toque.',
    tags: ['react', 'typescript', 'design system'],
    demo: 'https://eduardo239.com/relevo-ui/',
    github: 'relevo-ui',
  },
  {
    title: 'Canary',
    type: 'extension',
    year: 2026,
    description:
      'Extensão para VS Code que analisa as dependências do projeto e aponta vulnerabilidades no editor, usando a base OSV.dev.',
    tags: ['vscode', 'typescript', 'segurança'],
    github: 'canary9',
    vscode: 'https://marketplace.visualstudio.com/items?itemName=eduardo239.canary9',
  },
  {
    title: 'ReqLab',
    type: 'winapp',
    year: 2026,
    description:
      'Cliente de API para desktop Windows, com tema escuro e requisições HTTP feitas em Rust.',
    tags: ['tauri', 'rust', 'react', 'typescript'],
    github: 'reqlab3',
  },
  {
    title: 'Neon Kiroshi',
    type: 'extension',
    year: 2026,
    description: 'Temas escuros para VS Code inspirados na interface de Cyberpunk 2077.',
    tags: ['vscode', 'tema', 'cyberpunk'],
    github: 'neon-kiroshi',
    vscode: 'https://marketplace.visualstudio.com/items?itemName=eduardo239.neon-kiroshi',
  },
  {
    title: 'Digg',
    type: 'webapp',
    year: 2026,
    description:
      'Consulta registros DNS em vários resolvers ao mesmo tempo e compara respostas e tempos, direto do navegador.',
    tags: ['react', 'javascript', 'dns'],
    github: 'digg',
  },
  {
    title: 'Cartly',
    type: 'webapp',
    year: 2025,
    description:
      'Front-end de e-commerce em que cada produto é uma carta: catálogo, sacola, perfil e painel admin, com dados fictícios.',
    tags: ['react', 'typescript', 'tailwind'],
    github: 'cartly',
  },
  {
    title: 'COS Retro 80',
    type: 'theme',
    year: 2026,
    description:
      'Tema dos anos 80 para CachyOS com KDE Plasma 6: fósforo verde, pixel art e janelas no espírito do Workbench.',
    tags: ['linux', 'kde plasma', 'python'],
    github: 'cachyos-theme-retro80',
  },
];
