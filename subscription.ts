/**
 * Sistema de Verificação de Assinatura
 * Gerencia o status de assinatura do usuário
 */

export type SubscriptionStatus = 'ativo' | 'pendente' | 'expirado';

export interface UserSubscription {
  status: SubscriptionStatus;
  planName: string;
  price: number;
  activatedAt?: string;
  expiresAt?: string;
}

const SUBSCRIPTION_KEY = 'gastrohub_subscription';
const CHECKOUT_URL = 'https://checkout.keoto.com/8011992e-4c8a-4e61-a868-6dcdf8b71d69';

/**
 * Obtém o status atual da assinatura
 */
export function getSubscriptionStatus(): UserSubscription {
  if (typeof window === 'undefined') {
    return {
      status: 'pendente',
      planName: 'GastroHub Premium',
      price: 29.90
    };
  }

  const stored = localStorage.getItem(SUBSCRIPTION_KEY);
  if (!stored) {
    return {
      status: 'pendente',
      planName: 'GastroHub Premium',
      price: 29.90
    };
  }

  try {
    return JSON.parse(stored);
  } catch {
    return {
      status: 'pendente',
      planName: 'GastroHub Premium',
      price: 29.90
    };
  }
}

/**
 * Verifica se o usuário tem acesso ao app
 */
export function hasActiveSubscription(): boolean {
  const subscription = getSubscriptionStatus();
  return subscription.status === 'ativo';
}

/**
 * Ativa a assinatura do usuário
 */
export function activateSubscription(): void {
  const now = new Date();
  const expiresAt = new Date(now);
  expiresAt.setMonth(expiresAt.getMonth() + 1);

  const subscription: UserSubscription = {
    status: 'ativo',
    planName: 'GastroHub Premium',
    price: 29.90,
    activatedAt: now.toISOString(),
    expiresAt: expiresAt.toISOString()
  };

  localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(subscription));
}

/**
 * Retorna a URL do checkout
 */
export function getCheckoutUrl(): string {
  return CHECKOUT_URL;
}

/**
 * Simula retorno do checkout (para testes)
 * Em produção, isso seria feito via webhook/callback
 */
export function simulateCheckoutSuccess(): void {
  activateSubscription();
}

/**
 * Reseta a assinatura (para testes)
 */
export function resetSubscription(): void {
  localStorage.removeItem(SUBSCRIPTION_KEY);
}
