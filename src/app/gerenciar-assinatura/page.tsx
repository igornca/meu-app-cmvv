'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  CreditCard, 
  Calendar, 
  AlertCircle, 
  CheckCircle, 
  Edit, 
  Trash2,
  Download,
  ArrowUpCircle,
  ArrowDownCircle,
  Tag
} from 'lucide-react';
import { 
  getSubscriptionByUserId, 
  getPlanById, 
  getInvoicesByUserId,
  cancelSubscription,
  getAllPlans
} from '@/lib/subscription-storage';
import { Subscription, Plan, Invoice } from '@/lib/subscription-types';

export default function GerenciarAssinaturaPage() {
  const router = useRouter();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState('');
  const [couponCode, setCouponCode] = useState('');

  const userId = 'user-demo'; // Em produção, pegar do contexto de autenticação

  useEffect(() => {
    loadSubscriptionData();
  }, []);

  const loadSubscriptionData = () => {
    const sub = getSubscriptionByUserId(userId);
    if (sub) {
      setSubscription(sub);
      const planData = getPlanById(sub.plano_id);
      setPlan(planData || null);
    }

    const userInvoices = getInvoicesByUserId(userId);
    setInvoices(userInvoices);
  };

  const handleCancelSubscription = () => {
    if (!subscription) return;
    
    const success = cancelSubscription(subscription.id, cancelReason);
    if (success) {
      alert('Assinatura cancelada com sucesso. Você terá acesso até o fim do período pago.');
      loadSubscriptionData();
      setShowCancelModal(false);
    }
  };

  const handleChangePlan = () => {
    router.push('/assinatura');
  };

  const handleApplyCoupon = () => {
    if (couponCode.trim()) {
      alert('Cupom aplicado com sucesso! Desconto será aplicado na próxima cobrança.');
      setCouponCode('');
    }
  };

  if (!subscription || !plan) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 mx-auto mb-4 text-yellow-400" />
          <h2 className="text-2xl font-bold mb-2">Nenhuma assinatura ativa</h2>
          <p className="text-gray-400 mb-6">Você ainda não possui um plano ativo.</p>
          <button
            onClick={() => router.push('/assinatura')}
            className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 rounded-xl font-semibold transition-all"
          >
            Ver Planos Disponíveis
          </button>
        </div>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      ativo: 'bg-emerald-500/20 text-emerald-400 border-emerald-500',
      pendente: 'bg-yellow-500/20 text-yellow-400 border-yellow-500',
      cancelado: 'bg-red-500/20 text-red-400 border-red-500',
      expirado: 'bg-gray-500/20 text-gray-400 border-gray-500'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${styles[status as keyof typeof styles]}`}>
        {status.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-4xl font-bold mb-8">Gerenciar Assinatura</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Coluna Principal */}
          <div className="lg:col-span-2 space-y-8">
            {/* Detalhes do Plano Atual */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Plano {plan.nome}</h2>
                  <p className="text-gray-400">{plan.cta}</p>
                </div>
                {getStatusBadge(subscription.status)}
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-emerald-500/20 rounded-xl">
                    <CreditCard className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Valor</p>
                    <p className="text-lg font-semibold">
                      R$ {subscription.periodo === 'mensal' ? plan.preco_mensal.toFixed(2) : plan.preco_anual.toFixed(2)}
                      <span className="text-sm text-gray-400 ml-1 capitalize">/{subscription.periodo}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-3 bg-cyan-500/20 rounded-xl">
                    <Calendar className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Próxima Cobrança</p>
                    <p className="text-lg font-semibold">
                      {new Date(subscription.renovacao).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleChangePlan}
                  className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-xl font-semibold transition-all"
                >
                  <ArrowUpCircle className="w-5 h-5" />
                  Alterar Plano
                </button>

                <button
                  onClick={() => alert('Atualização de método de pagamento em desenvolvimento')}
                  className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-xl font-semibold transition-all"
                >
                  <Edit className="w-5 h-5" />
                  Atualizar Pagamento
                </button>

                {subscription.status === 'ativo' && (
                  <button
                    onClick={() => setShowCancelModal(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl font-semibold transition-all border border-red-500/50"
                  >
                    <Trash2 className="w-5 h-5" />
                    Cancelar Assinatura
                  </button>
                )}
              </div>
            </div>

            {/* Histórico de Cobranças */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
              <h2 className="text-2xl font-bold mb-6">Histórico de Cobranças</h2>

              {invoices.length === 0 ? (
                <p className="text-gray-400 text-center py-8">Nenhuma cobrança registrada ainda.</p>
              ) : (
                <div className="space-y-4">
                  {invoices.map((invoice) => (
                    <div
                      key={invoice.id}
                      className="flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-slate-700 hover:border-slate-600 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${
                          invoice.status === 'pago' 
                            ? 'bg-emerald-500/20' 
                            : invoice.status === 'pendente'
                            ? 'bg-yellow-500/20'
                            : 'bg-red-500/20'
                        }`}>
                          {invoice.status === 'pago' ? (
                            <CheckCircle className="w-5 h-5 text-emerald-400" />
                          ) : (
                            <AlertCircle className="w-5 h-5 text-yellow-400" />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold">{invoice.descricao}</p>
                          <p className="text-sm text-gray-400">
                            {new Date(invoice.data_pagamento).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <p className="text-lg font-bold">R$ {invoice.valor.toFixed(2)}</p>
                        <button
                          onClick={() => alert('Download do recibo')}
                          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                        >
                          <Download className="w-5 h-5 text-gray-400" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Coluna Lateral */}
          <div className="space-y-8">
            {/* Cupom de Desconto */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
              <div className="flex items-center gap-2 mb-4">
                <Tag className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold">Cupom de Desconto</h3>
              </div>
              
              <p className="text-sm text-gray-400 mb-4">
                Tem um cupom? Aplique aqui para obter desconto na próxima cobrança.
              </p>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="CÓDIGO"
                  className="flex-1 px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors uppercase"
                />
                <button
                  onClick={handleApplyCoupon}
                  disabled={!couponCode.trim()}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Aplicar
                </button>
              </div>
            </div>

            {/* Benefícios do Plano */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
              <h3 className="font-bold mb-4">Seus Benefícios</h3>
              
              <div className="space-y-3">
                {plan.beneficios.slice(0, 8).map((beneficio, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300">{beneficio}</span>
                  </div>
                ))}
              </div>

              {plan.tier !== 'ultra' && (
                <button
                  onClick={handleChangePlan}
                  className="w-full mt-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
                >
                  <ArrowUpCircle className="w-5 h-5" />
                  Fazer Upgrade
                </button>
              )}
            </div>

            {/* Suporte */}
            <div className="bg-gradient-to-br from-emerald-900/30 to-cyan-900/30 rounded-2xl p-6 border border-emerald-500/30">
              <h3 className="font-bold mb-2">Precisa de Ajuda?</h3>
              <p className="text-sm text-gray-300 mb-4">
                Nossa equipe está pronta para ajudar você.
              </p>
              <button className="w-full py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-semibold transition-all">
                Falar com Suporte
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Cancelamento */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-700">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-red-500/20 rounded-xl">
                <AlertCircle className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-2xl font-bold">Cancelar Assinatura</h3>
            </div>

            <p className="text-gray-300 mb-6">
              Tem certeza que deseja cancelar? Você perderá acesso a todos os benefícios do plano {plan.nome}.
            </p>

            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">
                Por que está cancelando? (opcional)
              </label>
              <textarea
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="Nos ajude a melhorar..."
                rows={4}
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-red-500 transition-colors resize-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 rounded-xl font-semibold transition-all"
              >
                Manter Assinatura
              </button>
              <button
                onClick={handleCancelSubscription}
                className="flex-1 py-3 bg-red-500 hover:bg-red-600 rounded-xl font-semibold transition-all"
              >
                Confirmar Cancelamento
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
