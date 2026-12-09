// Personalize este arquivo. Links vazios não são publicados como links reais.
export const profile = {
  name: 'Erik Pungartnik Handel',
  role: 'Desenvolvedor front-end',
  initials: 'EPH',
  summary: 'Portifólio contendo projetos desenvolvidos na jornada de webdev',
  about: 'Formado em Medicina Veterinária, explorando uma mudança de carreira voltada para a área de desenvolvimento web. Sempre fui apaixonado por computadores, jogos, e tenho ampla experiência com software. Agora, estou ingressando na parte técnica e dando os primeiros passos na programação.',
  location: 'Ilhéus, Brasil',
  email: 'erikphandel@gmail.com',
  github: 'https://github.com/erikphandel',
  linkedin: '',
  photo: "/images/profile_pic.jpg"
};
// Após a entrega desse exercício, eu vou focar em programar projetos que possam preencher melhor este portifolio. Para fins desse exercício, só vou colocar os outros exercícios da EBAC e outros projetos que eu fiz para aprendizado.
export const projects = [
  {
    id: 1,
    title: 'Lista de Tarefas',
    category: 'Utilitários',
    description: 'Exemplo de uma lista de tarefas com funcionalidades de criação, edição e exclusão.',
    tech: ['React', 'JavaScript', 'Jest', 'Node.js', 'Typescript', 'Vercel'],
    image: '/images/lista_tarefas.png',
    repo: 'https://github.com/erikphandel/ListaTarefas',
    demo: 'https://lista-tarefas-xi.vercel.app/',
    details: 'Aplicativo de listagem de tarefas simples para fim de exercício de uso de testes em Jest e Testing Library, e para exercício de implementação de pipeline CI/CD para curso da EBAC.',
    learning: 'Utilização de Jest e Testing Library para testes unitários e de integração, além de implementação de pipeline CI/CD com Vercel.'
  },
  {
    id: 2,
    title: 'Blog de artigos',
    category: 'Pessoal',
    description: 'Um blog de artigos fictícios sobre viagens, para exercício de uso de rotas dinânimcas e metadata.',
    tech: ['React', 'JavaScript', 'Router', 'Tailwind', 'ESLint'],
    image: '/images/dashboard.svg',
    repo: 'https://github.com/erikphandel/Artigos',
    demo: '',
    details: 'Exercício de implementação de rotas dinâmicas e metadata para curso da EBAC. O blog contém artigos fictícios sobre viagens, com páginas individuais para cada artigo, além de uma página de listagem de artigos.',
    learning: 'Implementação de rotas dinâmicas e metadata, além de boas práticas de linting com ESLint e estilização com Tailwind CSS.'
  },
  {
    id: 3,
    title: 'Front-end de e-commerce',
    category: 'E-commerce',
    description: 'Frontend de um e-commerce fictício, com listagem de produtos, carrinho de compras e checkout.',
    tech: ['React', 'JavaScript', 'Typescript', 'ESLint'],
    image: '/images/tasks.svg',
    repo: 'https://github.com/erikphandel/react-course',
    demo: '',
    details: 'Exercício do SuperSimpleDev de React.',
    learning: 'Prática de fundamentos de React, hooks, e gerenciamento de estado.'
  }
];
export const skills = [
  { name: 'HTML5', code: '</>', detail: 'Estrutura semântica e acessibilidade' },
  { name: 'CSS3', code: '#', detail: 'Layouts responsivos e estilização modular' },
  { name: 'JavaScript', code: 'JS', detail: 'Lógica, eventos e manipulação de dados' },
  { name: 'React', code: '⚛', detail: 'Componentes, hooks e estado' },
  { name: 'Git & GitHub', code: '⑂', detail: 'Versionamento e colaboração' },
  { name: 'Design responsivo', code: '▣', detail: 'Interfaces para diferentes telas' }
];
