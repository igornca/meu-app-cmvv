// Sistema de armazenamento local para assinaturas (mock)

import { Plan, Subscription, Invoice, UserPlanAccess, PlanTier } from './subscription-types';

// Planos disponíveis
export const PLANS: Plan[] = [
  {
    id: 'plan-basico',
    nome: 'Básico',
    tier: 'basico',
    preco_mensal: 29.90,
    preco_anual: 287.04, // 20% desconto
    desconto_anual: 20,
    beneficios: [
      'Cálculo completo de CMV',
      'Fichas técnicas e precificação',
      'Dashboard com indicadores básicos',
      'Acesso à comunidade gastronômica',
      'Grupos públicos',
      'Até 5 receitas',
      'Até 20 ingredientes',
      'Relatórios básicos (PDF/Excel)',
      'Suporte via FAQ'
    ],
    limite_receitas: 5,
    limite_ingredientes: 20,
    limite_anuncios: 0,
    acesso_marketplace: false,
    acesso_cursos_premium: false,
    acesso_financeiro_avancado: false,
    destaque: false,
    cta: 'Comece a entender seus custos — ideal para quem está iniciando.',
    ordem: 1
  },
  {
    id: 'plan-pro',
    nome: 'Pro',
    tier: 'pro',
    preco_mensal: 69.90,
    preco_anual: 671.04, // 20% desconto
    desconto_anual: 20,
    beneficios: [
      'Tudo do Básico +',
      'Acesso total ao Marketplace',
      'Comprar e vender produtos',
      'Loja Premium com catálogo',
      'Até 5 cursos Premium/mês',
      'Dashboard financeiro completo',
      'Fluxo de Caixa e DRE',
      'Alertas automáticos',
      'Insights inteligentes',
      'Gestão de estoque e Curva ABC',
      'Até 20 receitas',
      'Até 100 ingredientes',
      'Até 10 anúncios',
      '10 GB de armazenamento'
    ],
    limite_receitas: 20,
    limite_ingredientes: 100,
    limite_anuncios: 10,
    acesso_marketplace: true,
    acesso_cursos_premium: true,
    acesso_financeiro_avancado: true,
    destaque: true,
    cor_destaque: '#10b981',
    cta: 'Transforme seu bar ou restaurante em uma operação rentável.',
    ordem: 2
  },
  {
    id: 'plan-ultra',
    nome: 'Ultra',
    tier: 'ultra',
    preco_mensal: 129.90,
    preco_anual: 1247.04, // 20% desconto
    desconto_anual: 20,
    beneficios: [
      'Tudo do Pro +',
      'Indicadores Financeiros Premium',
      'Painel de IA Financeira',
      'Previsões automáticas',
      'Simulações de metas',
      'Marketplace ilimitado',
      'Cursos Premium ilimitados',
      'Certificados profissionais',
      'Gestão multiunidades',
      'Anúncios patrocinados',
      'Relatórios executivos completos',
      'Badge "Chef Ultra"',
      'Destaque no ranking',
      'Suporte prioritário (24h)',
      'Acesso antecipado a novidades',
      'Eventos de networking',
      'Armazenamento ilimitado',
      'Até 5 logins por conta'
    ],
    limite_receitas: -1, // ilimitado
    limite_ingredientes: -1,
    limite_anuncios: -1,
    acesso_marketplace: true,
    acesso_cursos_premium: true,
    acesso_financeiro_avancado: true,
    destaque: true,
    cor_destaque: '#8b5cf6',
    cta: 'Domine seu negócio — tenha controle total e decisões guiadas por dados.',
    ordem: 3
  }
];

// Storage keys
const SUBSCRIPTIONS_KEY = 'gastro_subscriptions';
const INVOICES_KEY = 'gastro_invoices';
const USER_ACCESS_KEY = 'gastro_user_access';

// Funções auxiliares
function getFromStorage<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
}

function saveToStorage<T>(key: string, data: T[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
}

// Planos
export function getAllPlans(): Plan[] {
  return PLANS;
}

export function getPlanById(id: string): Plan | undefined {
  return PLANS.find(p => p.id === id);
}

export function getPlanByTier(tier: PlanTier): Plan | undefined {
  return PLANS.find(p => p.tier === tier);
}

// Assinaturas
export function getSubscriptions(): Subscription[] {
  return getFromStorage<Subscription>(SUBSCRIPTIONS_KEY);
}

export function getSubscriptionByUserId(userId: string): Subscription | undefined {
  const subscriptions = getSubscriptions();
  return subscriptions.find(s => s.usuario_id === userId && s.status === 'ativo');
}

export function createSubscription(subscription: Omit<Subscription, 'id'>): Subscription {
  const subscriptions = getSubscriptions();
  const newSubscription: Subscription = {
    ...subscription,
    id: `sub-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  };
  subscriptions.push(newSubscription);
  saveToStorage(SUBSCRIPTIONS_KEY, subscriptions);
  return newSubscription;
}

export function updateSubscription(id: string, updates: Partial<Subscription>): Subscription | null {
  const subscriptions = getSubscriptions();
  const index = subscriptions.findIndex(s => s.id === id);
  if (index === -1) return null;
  
  subscriptions[index] = { ...subscriptions[index], ...updates };
  saveToStorage(SUBSCRIPTIONS_KEY, subscriptions);
  return subscriptions[index];
}

export function cancelSubscription(id: string, motivo?: string): boolean {
  const subscription = updateSubscription(id, {
    status: 'cancelado',
    cancelado_em: new Date().toISOString(),
    motivo_cancelamento: motivo
  });
  return subscription !== null;
}

// Faturas
export function getInvoices(): Invoice[] {
  return getFromStorage<Invoice>(INVOICES_KEY);
}

export function getInvoicesByUserId(userId: string): Invoice[] {
  const invoices = getInvoices();
  return invoices.filter(i => i.usuario_id === userId);
}

export function createInvoice(invoice: Omit<Invoice, 'id'>): Invoice {
  const invoices = getInvoices();
  const newInvoice: Invoice = {
    ...invoice,
    id: `inv-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  };
  invoices.push(newInvoice);
  saveToStorage(INVOICES_KEY, invoices);
  return newInvoice;
}

// Acesso do usuário
export function getUserPlanAccess(userId: string): UserPlanAccess | null {
  const subscription = getSubscriptionByUserId(userId);
  if (!subscription) return null;
  
  const plan = getPlanById(subscription.plano_id);
  if (!plan) return null;
  
  // Mock de uso atual (em produção viria do banco)
  const usage = {
    receitas_usadas: 2,
    ingredientes_usados: 15,
    anuncios_usados: 3
  };
  
  return {
    plano_id: plan.id,
    plano_tier: plan.tier,
    beneficios_ativos: plan.beneficios,
    limites: {
      receitas_usadas: usage.receitas_usadas,
      receitas_limite: plan.limite_receitas,
      ingredientes_usados: usage.ingredientes_usados,
      ingredientes_limite: plan.limite_ingredientes,
      anuncios_usados: usage.anuncios_usados,
      anuncios_limite: plan.limite_anuncios
    },
    acesso: {
      marketplace: plan.acesso_marketplace,
      cursos_premium: plan.acesso_cursos_premium,
      financeiro_avancado: plan.acesso_financeiro_avancado
    }
  };
}

// Verificações de permissão
export function canAccessMarketplace(userId: string): boolean {
  const access = getUserPlanAccess(userId);
  return access?.acesso.marketplace ?? false;
}

export function canAccessPremiumCourses(userId: string): boolean {
  const access = getUserPlanAccess(userId);
  return access?.acesso.cursos_premium ?? false;
}

export function canAccessAdvancedFinancials(userId: string): boolean {
  const access = getUserPlanAccess(userId);
  return access?.acesso.financeiro_avancado ?? false;
}

export function canCreateRecipe(userId: string): boolean {
  const access = getUserPlanAccess(userId);
  if (!access) return false;
  
  const { receitas_usadas, receitas_limite } = access.limites;
  return receitas_limite === -1 || receitas_usadas < receitas_limite;
}

export function canCreateAd(userId: string): boolean {
  const access = getUserPlanAccess(userId);
  if (!access) return false;
  
  const { anuncios_usados, anuncios_limite } = access.limites;
  return anuncios_limite === -1 || anuncios_usados < anuncios_limite;
}

// Calcular economia anual
export function calculateAnnualSavings(plan: Plan): number {
  const monthlyTotal = plan.preco_mensal * 12;
  const savings = monthlyTotal - plan.preco_anual;
  return Math.round(savings * 100) / 100;
}

// Inicializar dados de exemplo (seeds)
export function initializeSeedData(): void {
  // Criar 3 usuários com planos diferentes
  const users = [
    { id: 'user-1', nome: 'João Silva', plano: 'plan-basico' },
    { id: 'user-2', nome: 'Maria Santos', plano: 'plan-pro' },
    { id: 'user-3', nome: 'Carlos Oliveira', plano: 'plan-ultra' }
  ];
  
  const subscriptions: Subscription[] = users.map((user, index) => ({
    id: `sub-seed-${index + 1}`,
    usuario_id: user.id,
    plano_id: user.plano,
    status: 'ativo',
    periodo: 'mensal',
    inicio: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    renovacao: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    metodo_pagamento: 'cartao'
  }));
  
  saveToStorage(SUBSCRIPTIONS_KEY, subscriptions);
  
  // Criar faturas de exemplo
  const invoices: Invoice[] = users.map((user, index) => {
    const plan = getPlanById(user.plano)!;
    return {
      id: `inv-seed-${index + 1}`,
      assinatura_id: `sub-seed-${index + 1}`,
      usuario_id: user.id,
      plano_nome: plan.nome,
      valor: plan.preco_mensal,
      metodo_pagamento: 'cartao',
      data_pagamento: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'pago',
      descricao: `Assinatura ${plan.nome} - Mensal`
    };
  });
  
  saveToStorage(INVOICES_KEY, invoices);
}
