import SyntaxWear from '../assets/images/syntaxwearapp.png'
import StudioGhibli from '../assets/images/studioghibli.png'
import VisualizadorGit from '../assets/images/visualizador-github.png'
import FipeCheck from '../assets/images/fipe-check.png'
import FundoMagico from '../assets/images/fundo-magico.png'


interface Project {
  id: number
  title: string
  year: string
  description: string
  image: string
  technologies: string[]
  liveUrl?: string // Adicionar link ao clicar no card depois
  repoUrl?: string // Link do GitHub
}

export const projectsList: Project[] = [
  {
    id: 1,
    title: 'E-commerce SyntaxWear',
    year: '2026',
    description:
      'O SyntaxWear é uma aplicação web de e-commerce de calçados (tênis, botas e sapatos), desenvolvida com foco em performance, experiência de usuário e boas práticas de desenvolvimento front-end moderno com React, TypeScript, Tailwind CSS e TanStack Router.',
    image: SyntaxWear,
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'TanStack Router'],
  },
  {
    id: 2,
    title: 'Visualizador de Perfil no GitHub',
    year: '2026',
    description:
      'O Visualizador de Perfil do GitHub é uma aplicação web simples, moderna e responsiva que permite buscar perfis de usuários do GitHub utilizando a API oficial do GitHub. A aplicação exibe informações detalhadas sobre o usuário pesquisado, bem como seus 10 repositórios mais recentes com estatísticas em tempo real.',
    image: VisualizadorGit,
    technologies: ['HTML', 'CSS', 'JavaScript', 'Consumo de API'],
  },
  {
    id: 3,
    title: 'FIPE - Check',
    year: '2026',
    description:
      'Desenvolvi uma aplicação web para consulta de preços médios de veículos, consumindo dados em tempo real via API REST pública (Tabela FIPE). Implementei tratamento de requisições assíncronas com JavaScript e renderização dinâmica dos resultados na interface.',
    image: FipeCheck,
    technologies: ['HTML', 'CSS', 'JavaScript', 'Consumo de API'],
  },
  {
    id: 4,
    title: 'Desafio API Studio Ghibli',
    year: '2026',
    description:
      'Uma aplicação web moderna e responsiva construída em React, TypeScript e Tailwind CSS, desenvolvida como solução para o desafio de consumo de APIs do curso devQuest. A aplicação consome os dados da Studio Ghibli API para exibir o catálogo de animações e permitir a visualização detalhada de cada obra.',
    image: StudioGhibli,
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'TanStack Router', 'Consumo de API'],
  },
  {
    id: 5,
    title: 'Fundo Mágico',
    year: '2026',
    description:
      'O Fundo Mágico é uma aplicação web interativa que permite aos usuários gerarem backgrounds customizados utilizando Inteligência Artificial. Basta descrever a ideia do background desejado, e a magia acontece: o sistema gera os códigos HTML/CSS necessários e aplica o resultado em tempo real diretamente na página.',
    image: FundoMagico,
    technologies: ['HTML', 'CSS', 'JavaScript', 'N8N'],
  }
]