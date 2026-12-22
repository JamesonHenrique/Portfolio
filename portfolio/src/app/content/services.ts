import { Lang } from './types';

export interface ServiceOffer {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  idealFor: string;
  sla: string;
  revisions: string;
  referencePrice: string;
  includes: string[];
  excludes: string[];
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServicesContent {
  lang: Lang;
  htmlLang: string;
  ogLocale: string;
  path: string;
  otherPath: string;
  homePath: string;
  meta: {
    title: string;
    description: string;
  };
  backLabel: string;
  kicker: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  transparencyNote: string;
  offersHeading: string;
  offersLead: string;
  labels: {
    idealFor: string;
    sla: string;
    revisions: string;
    priceRef: string;
    includes: string;
    excludes: string;
    requestThis: string;
  };
  offers: ServiceOffer[];
  processHeading: string;
  processSteps: { index: string; title: string; detail: string }[];
  quoteHeading: string;
  quoteLead: string;
  form: {
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    service: string;
    objective: string;
    objectivePlaceholder: string;
    consent: string;
    privacyHint: string;
    submitMail: string;
    copyBrief: string;
    copiedBrief: string;
    errorMissing: string;
    errorConsent: string;
    mailtoReady: string;
    directEmailLabel: string;
    directEmail: string;
  };
  digitalProducts: {
    heading: string;
    lead: string;
    badge: string;
    title: string;
    description: string;
    price: string;
    ctaLabel: string;
    ctaUrl: string;
    note: string;
  };
  faqHeading: string;
  faqs: ServiceFaqItem[];
}

export const SERVICES_PT: ServicesContent = {
  lang: 'pt',
  htmlLang: 'pt-BR',
  ogLocale: 'pt_BR',
  path: '/servicos',
  otherPath: '/en/services',
  homePath: '/',
  meta: {
    title: 'Serviços & Orçamento | Jameson Henrique',
    description:
      'Serviços técnicos independentes em escopo fechado: diagnóstico web, auditoria Docker/n8n, automações Make/Zapier para n8n, WhatsApp Meta Cloud API, landing pages e apoio white-label.'
  },
  backLabel: 'Voltar ao portfólio',
  kicker: 'Serviços técnicos · Escopo fechado',
  title: 'Automação, web e auditoria técnica sem surpresas.',
  subtitle:
    'Trabalho independente com escopo fechado, entregáveis verificáveis, custos de terceiros transparentes e zero promessa de resultado mágico. Ideal para pequenas empresas, profissionais e agências.',
  primaryCta: 'Solicitar orçamento',
  transparencyNote:
    'Atendimento independente (pessoal). Custos de infraestrutura, domínios e APIs oficiais (ex.: Meta Cloud API, OpenAI, VPS) são sempre pagos diretamente pelo cliente na própria conta.',
  offersHeading: 'Catálogo de serviços',
  offersLead:
    'Cada oferta parte de um escopo fechado com prazo realista e critérios de aceite combinados por escrito antes do início.',
  labels: {
    idealFor: 'Indicado para',
    sla: 'Prazo típico',
    revisions: 'Revisões',
    priceRef: 'Referência inicial',
    includes: 'Inclui',
    excludes: 'Não inclui',
    requestThis: 'Orçar este serviço'
  },
  offers: [
    {
      id: 'diagnostico-web',
      index: '01',
      title: 'Diagnóstico Web & Presença Digital',
      subtitle: 'Relatório técnico objetivo com prioridades reais de performance, SEO, acessibilidade e conversão.',
      idealFor:
        'Empresas com site lento, confuso ou com baixa conversão que precisam priorizar o que corrigir primeiro.',
      sla: '2–3 dias úteis',
      revisions: '1 rodada de dúvidas',
      referencePrice: 'Sob consulta (pacote enxuto)',
      includes: [
        'Avaliação de carregamento mobile/desktop, estrutura semântica, contraste e teclado.',
        'Checklist priorizado (Crítico / Importante / Opcional) com recomendações práticas.',
        'Scorecard legível para decisão técnica ou envio à equipe atual.'
      ],
      excludes: [
        'Implementação automática das correções (orçada à parte se desejar).',
        'Garantia de faturamento ou posição #1 em buscadores.'
      ]
    },
    {
      id: 'auditoria-docker-n8n',
      index: '02',
      title: 'Auditoria Técnica Docker / n8n / PostgreSQL',
      subtitle: 'Revisão independente de exposição de portas, variáveis sensíveis, backups, logs e hardening básico.',
      idealFor: 'Equipes que rodam n8n self-hosted em VPS e querem reduzir risco operacional antes de escalar.',
      sla: '3–5 dias úteis',
      revisions: '1 rodada de alinhamento',
      referencePrice: 'A partir de R$ 470 (escopo base)',
      includes: [
        'Checklist de 12 pontos de segurança operacional (rede, TLS, segredos, backups e restauração).',
        'Plano de correção priorizado com impacto e esforço estimado.',
        'Reunião ou resumo escrito de repasse técnico.'
      ],
      excludes: [
        'Suporte 24/7 contínuo ou correções emergenciais em produção sem ambiente de staging.',
        'Pentest ofensivo certificado ou auditoria jurídica.'
      ]
    },
    {
      id: 'automacao-n8n',
      index: '03',
      title: 'Make / Zapier → n8n & Integrações REST',
      subtitle: 'Migração enxuta ou construção de fluxos com tratamento de erro, idempotência e documentação.',
      idealFor: 'Operações que pagam caro por tarefas em SaaS ou dependem de cópia manual entre planilhas, CRM e APIs.',
      sla: '4–7 dias úteis',
      revisions: '2 rodadas no escopo',
      referencePrice: 'Sob consulta por fluxo',
      includes: [
        'Mapeamento do fluxo atual, dependências de API e limites de taxa.',
        'Implementação do fluxo piloto com logs legíveis e tratamento de falhas.',
        'Documentação curta de operação e rollback.'
      ],
      excludes: [
        'Custos de VPS, licenças SaaS, créditos de IA ou APIs de terceiros.',
        'Migração ilimitada de dezenas de cenários no mesmo pacote.'
      ]
    },
    {
      id: 'whatsapp-cloud-api',
      index: '04',
      title: 'WhatsApp Meta Cloud API + CRM & Handoff Humano',
      subtitle: 'Implantação segura pela API oficial da Meta, sob titularidade do cliente, com opt-out e fila humana.',
      idealFor: 'Negócios que querem sair de soluções não oficiais e organizar atendimento/avisos com rastreabilidade.',
      sla: '4–6 dias úteis',
      revisions: '2 rodadas no escopo',
      referencePrice: 'A partir de R$ 1.500 (fluxo piloto)',
      includes: [
        'Revisão do app no Meta for Developers, webhook com HMAC e idempotência.',
        'Fluxo piloto separando janela de 24h, templates oficiais e transferência para humano.',
        'Estimativa transparente dos custos oficiais da Meta (utilidade/serviço vs. marketing).'
      ],
      excludes: [
        'Promessa de API Meta gratuita — cobrança por mensagem é paga direto à Meta pelo cliente.',
        'Disparo em massa frio, rotação de chips ou automação não oficial do WhatsApp Web.'
      ]
    },
    {
      id: 'landing-page',
      index: '05',
      title: 'Landing Page & Site Institucional Rápido',
      subtitle: 'Página estática responsiva, acessível e orientada a um objetivo claro de contato ou orçamento.',
      idealFor: 'Prestadores de serviço e pequenos negócios que precisam de página confiável no celular e desktop.',
      sla: '5–8 dias úteis',
      revisions: '2 rodadas no escopo',
      referencePrice: 'A partir de R$ 650 (1 página)',
      includes: [
        'Até 6 seções com 1 CTA principal, SEO técnico básico e checagem de acessibilidade.',
        'Deploy estático gratuito (Vercel/Netlify) ou entrega no repositório do cliente.',
        'Formulário ou botão opt-in com aviso de privacidade.'
      ],
      excludes: [
        'Domínio próprio pago, hospedagem paga, anúncios ou criação de logotipo do zero.',
        'Redação extensa de blog ou produção fotográfica.'
      ]
    },
    {
      id: 'whitelabel-agencias',
      index: '06',
      title: 'Pacote White-Label para Agências',
      subtitle: 'Apoio técnico nos bastidores para landing pages, integrações n8n/webhooks e diagnósticos.',
      idealFor: 'Agências digitais e estúdios que precisam destravar entregas pontuais sem aumentar folha fixa.',
      sla: '3–5 dias úteis por bloco',
      revisions: '2 rodadas por bloco',
      referencePrice: 'A partir de R$ 450 por bloco',
      includes: [
        'Execução sob briefing escrito e critérios de aceite claros.',
        'Entrega técnica documentada para a própria agência apresentar ao cliente.',
        'Capacidade reservada realista (1–2 blocos por semana).'
      ],
      excludes: [
        'Reuniões ilimitadas com cliente final ou sobreaviso 24/7.',
        'Plataformas proprietárias sem alinhamento técnico prévio.'
      ]
    }
  ],
  processHeading: 'Como funciona',
  processSteps: [
    {
      index: '01',
      title: 'Triagem sem compromisso',
      detail: 'Você envia o objetivo, o link ou o fluxo atual. Respondo em português ou inglês se o escopo é aderente.'
    },
    {
      index: '02',
      title: 'Escopo fechado e transparente',
      detail:
        'Alinhamos entregas, exclusões, prazo realista, valor total e eventuais custos de terceiros pagos por você.'
    },
    {
      index: '03',
      title: 'Execução e validação',
      detail:
        'Desenvolvimento em homologação/ambiente combinado, com demonstração clara e rodadas de revisão previstas.'
    },
    {
      index: '04',
      title: 'Entrega e handover',
      detail: 'Você recebe tudo documentado, sob sua titularidade, com checklist de operação e rollback.'
    }
  ],
  quoteHeading: 'Solicitar orçamento',
  quoteLead:
    'Este formulário é estático e não armazena dados no navegador nem em servidores externos. Ao enviar, seu aplicativo de e-mail será aberto com o resumo pronto — ou copie o texto e envie pelo canal de sua preferência.',
  form: {
    name: 'Seu nome',
    namePlaceholder: 'Ex.: Maria Silva',
    email: 'Seu e-mail de retorno',
    emailPlaceholder: 'voce@empresa.com',
    service: 'Serviço de interesse',
    objective: 'Contexto e objetivo',
    objectivePlaceholder: 'Descreva em poucas linhas o problema, link do site/sistema (se houver) e prazo desejado.',
    consent:
      'Autorizo o uso destas informações exclusivamente para responder a esta solicitação de orçamento (sem lista de spam).',
    privacyHint: 'Sem trackers, sem envio automático. Você revisa o e-mail antes de disparar.',
    submitMail: 'Abrir resumo no e-mail',
    copyBrief: 'Copiar resumo',
    copiedBrief: 'Resumo copiado!',
    errorMissing: 'Preencha seu nome, e-mail válido e uma breve descrição do objetivo.',
    errorConsent: 'Marque a confirmação de contato para preparar o resumo.',
    mailtoReady: 'Resumo pronto! Se o cliente de e-mail não abrir automaticamente, use "Copiar resumo".',
    directEmailLabel: 'E-mail comercial direto',
    directEmail: 'jameson.henrique.dev@gmail.com'
  },
  digitalProducts: {
    heading: 'Produtos digitais (download independente)',
    lead: 'Separados dos serviços sob medida: ferramentas prontas para uso imediato com pagamento único e entrega digital protegida.',
    badge: 'DV01 · LIVE',
    title: 'NEXUM Freelancer Kit — Calculadora, Orçamento e Proposta Offline',
    description:
      'Kit offline para estruturar cálculo de preço, margem, taxas e proposta comercial sem mensalidade. Vendido e entregue pela Eduzz.',
    price: 'R$ 29,90',
    ctaLabel: 'Ver catálogo de produtos',
    ctaUrl: 'https://nexum-produtos.netlify.app/oferta.html',
    note: 'A compra do kit não inclui serviço personalizado nem gera contato comercial automático.'
  },
  faqHeading: 'Perguntas frequentes',
  faqs: [
    {
      question: 'Como são cobrados custos de Meta API, OpenAI, VPS ou domínio?',
      answer:
        'Sempre diretamente na conta do cliente. Não cobro margem oculta nem prometo APIs pagas como "gratuitas". Na proposta, estimo os custos variáveis conhecidos para você decidir com clareza.'
    },
    {
      question: 'O orçamento inclui garantia de vendas ou retorno financeiro?',
      answer:
        'Não. Entrego engenharia, automação, performance e clareza técnica dentro do escopo acordado. Resultados comerciais dependem também de oferta, preço, atendimento e tráfego do cliente.'
    },
    {
      question: 'Como funciona o pagamento e a aprovação?',
      answer:
        'Em geral, 50% na aprovação do escopo fechado e 50% na entrega em homologação antes da publicação/transferência final. Taxas de plataformas de intermediação (quando escolhidas pelo cliente) são informadas antes do aceite.'
    },
    {
      question: 'Preciso compartilhar senhas ou dados pessoais no primeiro contato?',
      answer:
        'Não. Envie apenas o objetivo geral e, se quiser, links públicos. Quando avançarmos, usamos acessos mínimos em staging e dados fictícios/anonimizados sempre que possível.'
    }
  ]
};

export const SERVICES_EN: ServicesContent = {
  lang: 'en',
  htmlLang: 'en',
  ogLocale: 'en_US',
  path: '/en/services',
  otherPath: '/servicos',
  homePath: '/en',
  meta: {
    title: 'Services & Quote | Jameson Henrique',
    description:
      'Independent fixed-scope technical services: web audits, Docker/n8n reviews, Make/Zapier to n8n migrations, WhatsApp Meta Cloud API, landing pages, and white-label engineering support.'
  },
  backLabel: 'Back to portfolio',
  kicker: 'Technical services · Fixed scope',
  title: 'Automation, web and technical audits with zero surprises.',
  subtitle:
    'Independent engineering with fixed scope, verifiable deliverables, transparent third-party costs, and no inflated promises. Built for small businesses, solo founders and agencies.',
  primaryCta: 'Request a quote',
  transparencyNote:
    'Independent personal services. Hosting, domains and official API fees (e.g. Meta Cloud API, OpenAI, VPS) are always paid directly by the client in their own account.',
  offersHeading: 'Service catalog',
  offersLead: 'Every offer starts with written scope, realistic timeline, and clear acceptance criteria.',
  labels: {
    idealFor: 'Best for',
    sla: 'Typical timeline',
    revisions: 'Revisions',
    priceRef: 'Starting reference',
    includes: 'Includes',
    excludes: 'Not included',
    requestThis: 'Request this service'
  },
  offers: [
    {
      id: 'diagnostico-web',
      index: '01',
      title: 'Web & Digital Presence Audit',
      subtitle: 'Objective technical scorecard prioritizing performance, SEO, accessibility and conversion blockers.',
      idealFor: 'Teams with a slow or unclear site who need a ranked fix list before spending on redesigns.',
      sla: '2–3 business days',
      revisions: '1 Q&A round',
      referencePrice: 'Custom (lean fixed scope)',
      includes: [
        'Mobile/desktop loading, semantic HTML, contrast and keyboard navigation checks.',
        'Prioritized checklist (Critical / Important / Optional) with actionable next steps.',
        'Readable scorecard ready for decision-makers or your dev team.'
      ],
      excludes: [
        'Automatic implementation of fixes (quoted separately if needed).',
        'Guaranteed revenue or #1 search rankings.'
      ]
    },
    {
      id: 'auditoria-docker-n8n',
      index: '02',
      title: 'Docker / n8n / PostgreSQL Technical Audit',
      subtitle: 'Independent review of exposed ports, secrets hygiene, backups, logs and baseline hardening.',
      idealFor: 'Teams self-hosting n8n on a VPS who want to cut operational risk before scaling.',
      sla: '3–5 business days',
      revisions: '1 alignment round',
      referencePrice: 'From USD $95 (baseline scope)',
      includes: [
        '12-point operational security checklist (network, TLS, secrets, backups & restore).',
        'Prioritized remediation plan with impact and effort estimates.',
        'Clear handover summary for your team.'
      ],
      excludes: [
        '24/7 on-call support or emergency production changes without staging.',
        'Certified offensive pentesting or legal compliance sign-off.'
      ]
    },
    {
      id: 'automacao-n8n',
      index: '03',
      title: 'Make / Zapier → n8n & REST Integrations',
      subtitle: 'Lean workflow migration or new automations with error handling, idempotency and handover docs.',
      idealFor: 'Operations tired of high task bills or manual copy-pasting across spreadsheets, CRMs and APIs.',
      sla: '4–7 business days',
      revisions: '2 rounds in scope',
      referencePrice: 'Quoted per workflow',
      includes: [
        'Current workflow mapping, API dependencies and rate-limit review.',
        'Pilot workflow built with readable logs and failure handling.',
        'Concise operations and rollback guide.'
      ],
      excludes: [
        'VPS, SaaS licenses, LLM credits or third-party API fees.',
        'Unlimited migration of dozens of scenarios in one package.'
      ]
    },
    {
      id: 'whatsapp-cloud-api',
      index: '04',
      title: 'WhatsApp Meta Cloud API + CRM & Human Handoff',
      subtitle: 'Official Meta API setup owned by your business, with opt-out and human escalation.',
      idealFor: 'Companies moving off unofficial tools who want traceable notifications and support.',
      sla: '4–6 business days',
      revisions: '2 rounds in scope',
      referencePrice: 'Custom pilot scope',
      includes: [
        'Meta for Developers app review, HMAC-verified webhooks and idempotency.',
        'Pilot flow separating 24h windows, approved templates and human handoff.',
        'Transparent breakdown of official Meta messaging fees.'
      ],
      excludes: [
        'Free Meta API claims — per-message charges are billed directly by Meta to the client.',
        'Cold mass blasting, number rotation or unofficial WhatsApp Web hacks.'
      ]
    },
    {
      id: 'landing-page',
      index: '05',
      title: 'Fast Landing Page / Business Site',
      subtitle: 'Responsive, accessible static page focused on one clear quote or booking action.',
      idealFor: 'Service providers and small businesses needing a fast mobile-first page.',
      sla: '5–8 business days',
      revisions: '2 rounds in scope',
      referencePrice: 'Custom (single-page scope)',
      includes: [
        'Up to 6 sections, 1 main CTA, baseline SEO and accessibility checks.',
        'Free static deploy (Vercel/Netlify) or delivery to your repository.',
        'Opt-in contact form or button with privacy note.'
      ],
      excludes: ['Paid domains/hosting, ads or full brand identity design.', 'Long-form copywriting or photography.']
    },
    {
      id: 'whitelabel-agencias',
      index: '06',
      title: 'White-Label Support for Agencies',
      subtitle: 'Behind-the-scenes engineering for landing pages, n8n/webhook builds and technical audits.',
      idealFor: 'Digital agencies that need reliable delivery capacity without full-time overhead.',
      sla: '3–5 business days per block',
      revisions: '2 rounds per block',
      referencePrice: 'Quoted per fixed block',
      includes: [
        'Execution against a written brief and clear acceptance criteria.',
        'Clean documentation ready for your agency to present.',
        'Realistic weekly capacity (1–2 blocks per week).'
      ],
      excludes: ['Unlimited end-client calls or 24/7 on-call.', 'Proprietary platforms not agreed in advance.']
    }
  ],
  processHeading: 'How it works',
  processSteps: [
    {
      index: '01',
      title: 'No-commitment triage',
      detail: 'Share your goal, link or current workflow. I reply in English or Portuguese with honest fit.'
    },
    {
      index: '02',
      title: 'Fixed, transparent scope',
      detail:
        'We agree on deliverables, exclusions, realistic timeline, total fee and any client-paid third-party costs.'
    },
    {
      index: '03',
      title: 'Build & review',
      detail: 'Work happens in staging with clear demos and the agreed revision rounds.'
    },
    {
      index: '04',
      title: 'Handover',
      detail: 'Everything is delivered documented, under your ownership, with an ops and rollback checklist.'
    }
  ],
  quoteHeading: 'Request a quote',
  quoteLead:
    'This static form stores nothing on external servers. Submitting opens your email client with a pre-filled brief — or copy the text and send it through your preferred channel.',
  form: {
    name: 'Your name',
    namePlaceholder: 'e.g. Alex Taylor',
    email: 'Your reply email',
    emailPlaceholder: 'you@company.com',
    service: 'Service of interest',
    objective: 'Context & goal',
    objectivePlaceholder: 'Briefly describe the problem, site/system URL (if any), and target timeline.',
    consent: 'I agree these details may be used solely to reply to this quote request (no spam list).',
    privacyHint: 'No trackers, no automatic sending. You review the email before sending.',
    submitMail: 'Open brief in email',
    copyBrief: 'Copy brief',
    copiedBrief: 'Brief copied!',
    errorMissing: 'Please enter your name, a valid email and a short goal description.',
    errorConsent: 'Please check the contact confirmation box to prepare your brief.',
    mailtoReady: 'Brief ready! If your email client did not open, click "Copy brief".',
    directEmailLabel: 'Direct business email',
    directEmail: 'jameson.henrique.dev@gmail.com'
  },
  digitalProducts: {
    heading: 'Digital products (standalone downloads)',
    lead: 'Separate from custom services: ready-to-use offline tools with one-time checkout and protected digital delivery.',
    badge: 'DV01 · LIVE',
    title: 'NEXUM Freelancer Kit — Offline Calculator, Quote & Proposal',
    description:
      'Offline toolkit to structure pricing, margins, fees and commercial proposals with no monthly subscription. Sold and delivered via Eduzz.',
    price: 'R$ 29,90 (BRL)',
    ctaLabel: 'View product catalog',
    ctaUrl: 'https://nexum-produtos.netlify.app/oferta.html',
    note: 'Purchasing the kit does not include custom engineering or automatic outreach.'
  },
  faqHeading: 'Frequently asked questions',
  faqs: [
    {
      question: 'How are Meta API, OpenAI, VPS or domain fees handled?',
      answer:
        'Always billed directly to the client account. I never hide markups or promise paid APIs as free. Every proposal estimates known variable costs upfront.'
    },
    {
      question: 'Do you guarantee sales or ROI?',
      answer:
        'No. I deliver engineering, automation, performance and technical clarity inside the agreed scope. Business outcomes also depend on your offer, pricing and acquisition.'
    },
    {
      question: 'How do payments and approval work?',
      answer:
        'Typically 50% on scope approval and 50% upon staging delivery before final transfer. Any optional escrow/platform fees are agreed upfront.'
    },
    {
      question: 'Should I share passwords or sensitive data right away?',
      answer:
        'No. Start with your goal and public links only. Later we use least-privilege staging access and fictional/anonymized data whenever possible.'
    }
  ]
};
