'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CreditCard, Lock, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { getPlanById, createSubscription, createInvoice } from '@/lib/subscription-storage';
import { Plan } from '@/lib/subscription-types';

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [plan, setPlan] = useState<Plan | null>(null);
  const [period, setPeriod] = useState<'mensal' | 'anual'>('mensal');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Dados do formulário
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
    paymentMethod: 'cartao' as 'cartao' | 'pix' | 'boleto'
  });

  useEffect(() => {
    const planId = searchParams.get('plan');
    const periodParam = searchParams.get('period') as 'mensal' | 'anual';
    
    if (planId) {
      const selectedPlan = getPlanById(planId);
      if (selectedPlan) {
        setPlan(selectedPlan);
        setPeriod(periodParam || 'mensal');
      }
    }
  }, [searchParams]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Formatação de campos
    let formattedValue = value;
    
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ').trim();
    } else if (name === 'cardExpiry') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').slice(0, 5);
    } else if (name === 'cardCvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
    }
    
    setFormData(prev => ({ ...prev, [name]: formattedValue }));
  };

  const validateForm = (): boolean => {
    if (formData.paymentMethod === 'cartao') {
      if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, '').length < 16) {
        setError('Número do cartão inválido');
        return false;
      }
      if (!formData.cardName || formData.cardName.length < 3) {
        setError('Nome do titular inválido');
        return false;
      }
      if (!formData.cardExpiry || formData.cardExpiry.length < 5) {
        setError('Data de validade inválida');
        return false;
      }
      if (!formData.cardCvv || formData.cardCvv.length < 3) {
        setError('CVV inválido');
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!validateForm()) return;
    if (!plan) return;
    
    setLoading(true);
    
    // Simular processamento de pagamento
    setTimeout(() => {
      try {
        // Criar assinatura
        const userId = 'user-demo'; // Em produção, pegar do contexto de autenticação
        const valor = period === 'mensal' ? plan.preco_mensal : plan.preco_anual;
        
        const subscription = createSubscription({
          usuario_id: userId,
          plano_id: plan.id,
          status: 'ativo',
          periodo: period,
          inicio: new Date().toISOString(),
          renovacao: new Date(Date.now() + (period === 'mensal' ? 30 : 365) * 24 * 60 * 60 * 1000).toISOString(),
          metodo_pagamento: formData.paymentMethod
        });
        
        // Criar fatura
        createInvoice({
          assinatura_id: subscription.id,
          usuario_id: userId,
          plano_nome: plan.nome,
          valor: valor,
          metodo_pagamento: formData.paymentMethod,
          data_pagamento: new Date().toISOString(),
          status: 'pago',
          descricao: `Assinatura ${plan.nome} - ${period === 'mensal' ? 'Mensal' : 'Anual'}`
        });
        
        // Redirecionar para confirmação
        router.push(`/confirmacao?subscription=${subscription.id}`);
      } catch (err) {
        setError('Erro ao processar pagamento. Tente novamente.');
        setLoading(false);
      }
    }, 2000);
  };

  if (!plan) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center">
        <div className="text-white text-center">
          <AlertCircle className="w-16 h-16 mx-auto mb-4 text-red-400" />
          <h2 className="text-2xl font-bold mb-2">Plano não encontrado</h2>
          <button
            onClick={() => router.push('/assinatura')}
            className="mt-4 px-6 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg transition-colors"
          >
            Voltar para Planos
          </button>
        </div>
      </div>
    );
  }

  const valor = period === 'mensal' ? plan.preco_mensal : plan.preco_anual;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar
        </button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Formulário de Pagamento */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
            <h2 className="text-3xl font-bold mb-6">Finalizar Assinatura</h2>

            {error && (
              <div className="mb-6 p-4 bg-red-500/20 border border-red-500 rounded-lg flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-400" />
                <span className="text-red-200">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Método de Pagamento */}
              <div>
                <label className="block text-sm font-semibold mb-3">Método de Pagamento</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['cartao', 'pix', 'boleto'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, paymentMethod: method }))}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        formData.paymentMethod === method
                          ? 'border-emerald-500 bg-emerald-500/20'
                          : 'border-slate-700 hover:border-slate-600'
                      }`}
                    >
                      <CreditCard className="w-6 h-6 mx-auto mb-2" />
                      <span className="text-sm capitalize">{method}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Campos do Cartão */}
              {formData.paymentMethod === 'cartao' && (
                <>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Número do Cartão</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-emerald-500 transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Nome no Cartão</label>
                    <input
                      type="text"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      placeholder="NOME COMPLETO"
                      className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-emerald-500 transition-colors uppercase"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Validade</label>
                      <input
                        type="text"
                        name="cardExpiry"
                        value={formData.cardExpiry}
                        onChange={handleInputChange}
                        placeholder="MM/AA"
                        maxLength={5}
                        className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-emerald-500 transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">CVV</label>
                      <input
                        type="text"
                        name="cardCvv"
                        value={formData.cardCvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        maxLength={4}
                        className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-emerald-500 transition-colors"
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Informações de Segurança */}
              <div className="flex items-center gap-3 p-4 bg-slate-900/50 rounded-xl border border-slate-700">
                <Lock className="w-5 h-5 text-emerald-400" />
                <div className="text-sm">
                  <p className="font-semibold text-emerald-400">Pagamento 100% Seguro</p>
                  <p className="text-gray-400">Seus dados estão protegidos com criptografia SSL</p>
                </div>
              </div>

              {/* Botão de Confirmação */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 rounded-xl font-bold text-lg transition-all shadow-lg shadow-emerald-500/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processando pagamento...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Confirmar Assinatura
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Resumo do Pedido */}
          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 sticky top-8">
              <h3 className="text-2xl font-bold mb-6">Resumo do Pedido</h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-lg">{plan.nome}</p>
                    <p className="text-sm text-gray-400 capitalize">{period}</p>
                  </div>
                  <p className="text-2xl font-bold">R$ {valor.toFixed(2)}</p>
                </div>

                {period === 'anual' && (
                  <div className="p-3 bg-emerald-500/20 border border-emerald-500 rounded-lg">
                    <p className="text-sm text-emerald-400 font-semibold">
                      🎉 Você está economizando 20% com o plano anual!
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-700 pt-6 mb-6">
                <h4 className="font-semibold mb-3">Benefícios Inclusos:</h4>
                <ul className="space-y-2">
                  {plan.beneficios.slice(0, 5).map((beneficio, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      {beneficio}
                    </li>
                  ))}
                  {plan.beneficios.length > 5 && (
                    <li className="text-xs text-gray-500 italic">
                      + {plan.beneficios.length - 5} benefícios adicionais
                    </li>
                  )}
                </ul>
              </div>

              <div className="border-t border-slate-700 pt-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Subtotal</span>
                  <span>R$ {valor.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm mb-4">
                  <span className="text-gray-400">Impostos</span>
                  <span>Inclusos</span>
                </div>
                <div className="flex justify-between text-xl font-bold pt-4 border-t border-slate-700">
                  <span>Total</span>
                  <span className="text-emerald-400">R$ {valor.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center">
        <div className="text-white">Carregando...</div>
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
