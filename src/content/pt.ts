import type { SiteContent } from './types';

export const ptContent: SiteContent = {
  locale: 'pt-BR',
  htmlLang: 'pt-BR',
  path: '/',
  alternatePath: '/en',
  alternateLabel: 'EN',
  alternateLocale: 'en',
  meta: {
    title: 'Jameson Henrique — Além do clique',
    description:
      'Sou desenvolvedor full stack em Natal. Aqui cada projeto tem frente e verso: o que você usa e o que faz funcionar.',
    ogLocale: 'pt_BR',
    ogImageAlt: 'Jameson Henrique — Além do clique, portfólio de desenvolvedor full stack.',
  },
  skipLink: 'Pular para o conteúdo',
  brand: 'Jameson Henrique',
  role: 'desenvolvedor full stack',
  nav: {
    label: 'Principal',
    works: 'Obras',
    about: 'Sobre',
    timeline: 'Trajetória',
    contact: 'Contato',
  },
  entrance: {
    headline: 'Além do clique tem código.',
    lead: 'Sou desenvolvedor full stack em Natal. Aqui cada projeto tem frente e verso: o que você usa e o que faz funcionar.',
    cta: 'Ver as obras',
  },
  works: {
    sectionLabel: 'Obras',
    turnLabel: 'Virar a obra',
    backLabel: 'Voltar para a frente',
    noJsSummary: 'Ver o verso',
    items: [
      {
        id: 'oportunizavaga',
        name: 'OportunizaVaga',
        variant: 'agent',
        title: 'O assistente que não esquece.',
        summary:
          'Busca, filtra e organiza candidaturas. Se algo cair, ele volta de onde parou.',
        image: '/img/oportunizavaga_print.webp',
        imageWidth: 960,
        imageHeight: 600,
        imageAlt: 'Painel do OportunizaVaga com dados fictícios de demonstração',
        backLead:
          'O histórico fica fora da IA. Por isso nada se perde entre uma rodada e outra.',
        layers: [
          {
            label: 'Vigia',
            detail: 'Um supervisor confere a cada 5 minutos se tudo está de pé',
          },
          {
            label: 'Navegador',
            detail: 'Chrome real, controlado pelo protocolo de depuração',
          },
          {
            label: 'Memória',
            detail: 'Arquivos JSON gravados com trava',
          },
        ],
      },
      {
        id: 'painel-de-maquinas',
        name: 'Painel de Máquinas',
        variant: 'factory',
        title: 'A fábrica numa tela só.',
        summary:
          'Mostra o que está trabalhando, parado, em manutenção ou sem operador.',
        image: '/img/painel-de-maquinas_print.webp',
        imageWidth: 1200,
        imageHeight: 579,
        imageAlt: 'Painel com o estado de cada máquina',
        backLead:
          'Quatro estados, legíveis de longe. Essa foi a decisão que guiou o resto.',
        layers: [
          {
            label: 'Tela',
            detail: 'Angular, atualizada sem recarregar',
          },
          {
            label: 'Servidor',
            detail: 'Java com Spring Boot',
          },
          {
            label: 'Dados',
            detail: 'MongoDB',
          },
        ],
      },
      {
        id: 'newgram',
        name: 'Newgram',
        variant: 'social',
        title: 'Uma rede social, do botão ao banco.',
        summary:
          'Feed, stories, coleções e seguidores. Fiz a interface e tudo o que a sustenta.',
        image: '/img/newgram-safe.webp',
        imageWidth: 1200,
        imageHeight: 546,
        imageAlt: 'Feed do Newgram com usuários de demonstração',
        backLead:
          'A interface e a API seguem o mesmo contrato, então uma não se perde da outra.',
        layers: [
          {
            label: 'Tela',
            detail: 'Angular com cliente gerado por OpenAPI',
          },
          {
            label: 'Acesso',
            detail: 'JWT com renovação rotativa',
          },
          {
            label: 'Arquivos',
            detail: 'AWS S3 com links temporários',
          },
          {
            label: 'Dados',
            detail: 'PostgreSQL versionado com Flyway',
          },
        ],
      },
    ],
  },
  about: {
    heading: 'Sobre',
    body: 'Comecei a programar em 2023, no IFRN. Hoje estudo Tecnologia da Informação na UFRN e desenvolvo software para empresas. Gosto de jogos, de Linux e de descobrir por que uma coisa funciona.',
  },
  timeline: {
    heading: 'Trajetória',
    items: [
      {
        organization: 'Entre Mundos Global',
        period: 'desde dez/2026',
        summary: 'Planejo uma plataforma de carreiras internacionais, dos requisitos à arquitetura.',
      },
      {
        organization: 'Wolfacilitates C&M',
        period: 'desde nov/2026',
        summary: 'Cuido da tecnologia, do sistema financeiro interno ao site.',
      },
      {
        organization: 'Duarte e Almeida Advogados',
        period: 'ago a out/2026',
        summary: 'Migrei automações do Make para o n8n.',
      },
      {
        organization: 'Freelance',
        period: 'jun e jul/2025',
        summary: 'Criei o Painel de Máquinas para uso no chão de fábrica.',
      },
    ],
  },
  closing: {
    heading: 'Qual vai ser a próxima obra?',
    body: 'Se a sua equipe precisa de alguém que cuide da tela e do que está atrás dela, vamos conversar.',
    copyEmail: 'Copiar e-mail',
    emailCopied: 'E-mail copiado.',
    emailCopyError: 'Não foi possível copiar o e-mail.',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
  },
  contact: {
    email: 'jameson.henrique.dev@gmail.com',
    github: 'https://github.com/JamesonHenrique',
    linkedin: 'https://www.linkedin.com/in/jamesonhenrique/',
  },
};
