// Tipos e interfaces para o sistema de assinaturas

export type PlanTier = 'basico' | 'pro' | 'ultra';
export type SubscriptionStatus = 'ativo' | 'pendente' | 'cancelado' | 'expirado';
export type PaymentMethod = 'cartao' | 'pix' | 'boleto';
export type BillingPeriod = 'mensal' | 'anual';

export interface Plan {
  id: string;
  nome: string;
  tier: PlanTier;
  preco_mensal: number;
  preco_anual: number;
  desconto_anual: number; // percentual
  beneficios: string[];
  limite_receitas: number;
  limite_ingredientes: number;
  limite_anuncios: number;
  acesso_marketplace: boolean;
  acesso_cursos_premium: boolean;
  acesso_financeiro_avancado: boolean;
  destaque: boolean;
  cor_destaque?: string;
  icone?: string;
  cta: string;
  ordem: number;
}

export interface Subscription {
  id: string;
  usuario_id: string;
  plano_id: string;
  status: SubscriptionStatus;
  periodo: BillingPeriod;
  inicio: string;
  renovacao: string;
  metodo_pagamento?: PaymentMethod;
  recibo_url?: string;
  cancelado_em?: string;
  motivo_cancelamento?: string;
}

export interface Invoice {
  id: string;
  assinatura_id: string;
  usuario_id: string;
  plano_nome: string;
  valor: number;
  metodo_pagamento: PaymentMethod;
  data_pagamento: string;
  status: 'pago' | 'pendente' | 'falhou';
  recibo_url?: string;
  descricao: string;
}

export interface UserPlanAccess {
  plano_id: string;
  plano_tier: PlanTier;
  beneficios_ativos: string[];
  limites: {
    receitas_usadas: number;
    receitas_limite: number;
    ingredientes_usados: number;
    ingredientes_limite: number;
    anuncios_usados: number;
    anuncios_limite: number;
  };
  acesso: {
    marketplace: boolean;
    cursos_premium: boolean;
    financeiro_avancado: boolean;
  };
}

export interface PlanComparison {
  feature: string;
  basico: boolean | string;
  pro: boolean | string;
  ultra: boolean | string;
  tooltip?: string;
}

// Constantes de planos
export const PLAN_FEATURES: PlanComparison[] = [
  {
    feature: 'Cálculo de CMV e Fichas Técnicas',
    basico: true,
    pro: true,
    ultra: true,
    tooltip: 'Acesso completo ao sistema de cálculo de custos'
  },
  {
    feature: 'Receitas cadastradas',
    basico: '5 receitas',
    pro: '20 receitas',
    ultra: 'Ilimitado',
    tooltip: 'Número máximo de receitas que você pode cadastrar'
  },
  {
    feature: 'Ingredientes cadastrados',
    basico: '20 ingredientes',
    pro: '100 ingredientes',
    ultra: 'Ilimitado',
    tooltip: 'Número máximo de ingredientes no banco de dados'
  },
  {
    feature: 'Comunidade Gastronômica',
    basico: true,
    pro: true,
    ultra: true,
    tooltip: 'Acesso ao feed, grupos e interações sociais'
  },
  {
    feature: 'Marketplace (compra e venda)',
    basico: false,
    pro: true,
    ultra: true,
    tooltip: 'Comprar e vender produtos, insumos e serviços'
  },
  {
    feature: 'Anúncios no Marketplace',
    basico: '0',
    pro: '10 anúncios',
    ultra: 'Ilimitado',
    tooltip: 'Número de produtos que você pode anunciar'
  },
  {
    feature: 'Cursos gratuitos',
    basico: true,
    pro: true,
    ultra: true,
    tooltip: 'Acesso a cursos básicos da Academia'
  },
  {
    feature: 'Cursos Premium',
    basico: false,
    pro: '5 cursos/mês',
    ultra: 'Ilimitado',
    tooltip: 'Acesso a cursos avançados com certificado'
  },
  {
    feature: 'Dashboard Financeiro Básico',
    basico: true,
    pro: true,
    ultra: true,
    tooltip: 'CMV%, margem, faturamento e desperdício'
  },
  {
    feature: 'Indicadores Financeiros Avançados',
    basico: false,
    pro: true,
    ultra: true,
    tooltip: 'Fluxo de caixa, DRE, ponto de equilíbrio'
  },
  {
    feature: 'Painel de IA Financeira',
    basico: false,
    pro: false,
    ultra: true,
    tooltip: 'Previsões automáticas e simulações inteligentes'
  },
  {
    feature: 'Gestão Multiunidades',
    basico: false,
    pro: false,
    ultra: true,
    tooltip: 'Comparar desempenho de várias lojas'
  },
  {
    feature: 'Anúncios Patrocinados',
    basico: false,
    pro: false,
    ultra: true,
    tooltip: 'Promover produtos no feed da comunidade'
  },
  {
    feature: 'Badge Exclusivo',
    basico: false,
    pro: false,
    ultra: 'Chef Ultra',
    tooltip: 'Selo de destaque na comunidade'
  },
  {
    feature: 'Suporte',
    basico: 'FAQ',
    pro: 'Email (48h)',
    ultra: 'Chat direto (24h)',
    tooltip: 'Nível de suporte disponível'
  },
  {
    feature: 'Relatórios Executivos',
    basico: 'Básico (PDF)',
    pro: 'Avançado (PDF/Excel)',
    ultra: 'Completo + Contábil',
    tooltip: 'Exportação de relatórios profissionais'
  }
];
