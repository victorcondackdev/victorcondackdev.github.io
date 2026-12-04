export const GH = 'https://github.com/victorcondackdev'
export const PAGES = 'https://victorcondackdev.github.io'

// hub: true marks a project that pix-in-a-box runs or imports.
export const LINES = [
  {
    id: 'pix',
    n: 1,
    name: 'Pix',
    color: '#0e9384',
    stations: [
      { repo: 'brpay', text: 'Chaves Pix, EndToEndId, BR Code, boletos, CPF e CNPJ', net: ['brpay-dotnet', 'brpay-aspnetcore'], hub: true },
      { repo: 'pix-qrcode-go', text: 'QR Code do Pix em Go' },
      { repo: 'pix-cobranca-go', text: 'A API Pix de cobranças' },
      { repo: 'pix-automatico-go', text: 'As regras do Pix Automático: jornadas, agendamento, janelas e cancelamento', net: ['pix-automatico-dotnet'] },
      { repo: 'pix-psp-simulator', text: 'SPI, DICT e outros bancos simulados, com falhas sob demanda', hub: true },
    ],
  },
  {
    id: 'risco',
    n: 2,
    name: 'Risco e disputas',
    color: '#d1345b',
    stations: [
      { repo: 'fraud-rules-go', text: 'Motor de regras antifraude com decisões explicadas', hub: true },
      { repo: 'med-pix-go', text: 'O MED do Pix: rastreio do dinheiro por várias contas, bloqueios e devolução', site: 'med-pix-landing' },
      { repo: 'chargeback-go', text: 'O ciclo de chargeback de cartão como máquina de estados' },
    ],
  },
  {
    id: 'livros',
    n: 3,
    name: 'Livros',
    color: '#6941c6',
    stations: [
      { repo: 'ledger-go', text: 'Ledger de partidas dobradas com duas fases, idempotência e cadeia de hash', net: ['ledger-dotnet'], hub: true, site: 'ledger-landing' },
      { repo: 'reconcile-go', text: 'Conciliação' },
      { repo: 'cadoc-bacen-go', text: 'Documentos regulatórios do Bacen: Cosif, balancete 4010 e 4016, SCR 3040', net: ['cadoc-bacen-dotnet'] },
    ],
  },
  {
    id: 'confiabilidade',
    n: 4,
    name: 'Confiabilidade',
    color: '#1570ef',
    stations: [
      { repo: 'payments-service-go', text: 'Cobranças com BR Code, webhook idempotente e outbox transacional', hub: true },
      { repo: 'webhook-relay-go', text: 'Entrega de webhooks com WAL, novas tentativas e fila morta', hub: true },
      { repo: 'saga-go', text: 'Sagas em Go' },
      { repo: 'ratelimit-go', text: 'Limitação de taxa' },
      { repo: 'outbox-efcore', text: 'Outbox transacional para EF Core' },
      { repo: 'idempotency-aspnetcore', text: 'Idempotência para ASP.NET Core' },
    ],
  },
  {
    id: 'padroes',
    n: 5,
    name: 'Cartões e padrões',
    color: '#b54708',
    stations: [
      { repo: 'iso8583-go', text: 'Mensagens ISO 8583 de cartão' },
      { repo: 'hsm-sim-go', text: 'HSM de pagamentos simulado: PIN, DUKPT, CVV, EMV e FF1', net: ['hsm-sim-dotnet'] },
      { repo: 'iso20022-pix-go', text: 'As mensagens pacs.008, pacs.002 e pacs.004 do Pix', net: ['iso20022-pix-dotnet'] },
      { repo: 'cnab-go', text: 'Arquivos CNAB', net: ['cnab-dotnet'] },
      { repo: 'openfinance-fapi-go', text: 'Iniciação de pagamento do Open Finance Brasil no perfil FAPI-BR', net: ['openfinance-fapi-dotnet'] },
    ],
  },
]

export const WORK = [
  ['Núcleo Pix de um banco público brasileiro', 'Serviços em Go integrados ao PSTI, com capacidade medida de cerca de 50 mil transações por segundo.'],
  ['Integrações de TED (STR e Câmara PAG)', 'Go, Kafka, CockroachDB e PostgreSQL, expostos como serviços HTTP e gRPC no GKE e implantados por GitOps com Helm.'],
  ['Modernização de um Banking as a Service', 'Arquitetura da migração de Python para Go: em produção em dois meses, com cerca de 50% mais transações por segundo.'],
  ['Mensageria ISO 20022 do Pix', 'pacs.008, pacs.002, pacs.004 e camt.054 sobre Kafka e Redis, com consumidores assíncronos.'],
]

export const SHOWCASE = [
  { site: 'pix-in-a-box-landing', title: 'Envie um Pix simulado', text: 'A sequência do gateway ao webhook, passo a passo, com o saldo, o disponível e o retido mudando.', color: '#0e9384' },
  { site: 'ledger-landing', title: 'Mexa em um livro-razão', text: 'Lance, retenha, estorne, repita e tente adulterar: a cadeia de hash acusa.', color: '#6941c6' },
  { site: 'med-pix-landing', title: 'Rastreie um golpe', text: 'R$ 5.000,00 espalhados por cinco contas. Arraste o tempo e veja quanto ainda dá para bloquear.', color: '#d1345b' },
]

export const HOW = [
  ['Só a biblioteca padrão', 'As bibliotecas em Go não têm dependências externas. O que precisa de uma, como o consumidor Kafka, fica em módulo separado.'],
  ['Go e .NET com o mesmo resultado', 'Os ports em .NET são testados em paridade com as versões em Go, com vetores gerados pela implementação original.'],
  ['Invariantes testadas, não prometidas', 'Testes de propriedade e simulações com semente conferem que o dinheiro se conserva, que as contas fecham e que nada muda depois de encerrado.'],
  ['Escopo dito com clareza', 'Cada README tem uma seção sobre o que o projeto não é e o que mudaria em produção.'],
]

export const STACK = [
  ['Linguagens', 'Go, C# e .NET, TypeScript, Python'],
  ['Mensageria', 'Kafka, RabbitMQ, Redis'],
  ['Dados', 'PostgreSQL, CockroachDB, SQL Server'],
  ['Infraestrutura', 'Kubernetes (GKE), Helm, GCP, AWS, CI/CD, Prometheus'],
]

export const APPS = [
  ['Atlantic Pay', 'https://play.google.com/store/apps/details?id=com.atlantic.pay'],
  ['Urbanky Ticketeria', 'https://play.google.com/store/apps/details?id=com.urbanky.ticketeria'],
  ['Urbanky Validator', 'https://play.google.com/store/apps/details?id=com.urbanky.validator'],
  ['Urbanky Dashboard', 'https://play.google.com/store/apps/details?id=com.urbanky.dashboard'],
]
