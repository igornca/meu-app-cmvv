'use client';

import { useState, useEffect } from 'react';
import { Check, X, Sparkles, Zap, Crown, Info } from 'lucide-react';
import { getAllPlans, calculateAnnualSavings } from '@/lib/subscription-storage';
import { Plan, PlanTier } from '@/lib/subscription-types';
import { PLAN_FEATURES } from '@/lib/subscription-types';

export default function AssinaturaPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [billingPeriod, setBillingPeriod] = useState<'mensal' | 'anual'>('mensal');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  useEffect(() => {
    setPlans(getAllPlans());
  }, []);

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    // Redirecionar para checkout
    window.location.href = `/checkout?plan=${planId}&period=${billingPeriod}`;
  };

  const getPlanIcon = (tier: PlanTier) => {
    switch (tier) {
      case 'basico':
        return <Zap className="w-8 h-8" />;
      case 'pro':
        return <Sparkles className="w-8 h-8" />;
      case 'ultra':
        return <Crown className="w-8 h-8" />;
    }
  };

  const getFeatureValue = (value: boolean | string) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="w-5 h-5 text-emerald-400 mx-auto" />
      ) : (
        <X className="w-5 h-5 text-gray-600 mx-auto" />
      );
    }
    return <span className="text-sm text-gray-300">{value}</span>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      {/* Header */}
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Escolha o Plano Ideal
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Transforme sua gestão gastronômica com ferramentas profissionais
          </p>

          {/* Toggle Mensal/Anual */}
          <div className="inline-flex items-center gap-4 bg-slate-800/50 backdrop-blur-sm rounded-full p-2 border border-slate-700">
            <button
              onClick={() => setBillingPeriod('mensal')}
              className={`px-6 py-2 rounded-full transition-all ${
                billingPeriod === 'mensal'
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/50'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => setBillingPeriod('anual')}
              className={`px-6 py-2 rounded-full transition-all relative ${
                billingPeriod === 'anual'
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/50'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Anual
              <span className="absolute -top-2 -right-2 bg-purple-500 text-white text-xs px-2 py-0.5 rounded-full">
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Cards de Planos */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => {
            const price = billingPeriod === 'mensal' ? plan.preco_mensal : plan.preco_anual / 12;
            const savings = billingPeriod === 'anual' ? calculateAnnualSavings(plan) : 0;

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-8 transition-all duration-300 hover:scale-105 ${
                  plan.destaque
                    ? 'bg-gradient-to-br from-emerald-900/50 to-cyan-900/50 border-2 border-emerald-500 shadow-2xl shadow-emerald-500/20'
                    : 'bg-slate-800/50 backdrop-blur-sm border border-slate-700'
                }`}
              >
                {/* Badge "Mais Popular" */}
                {plan.destaque && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                    Mais Popular
                  </div>
                )}

                {/* Ícone e Nome */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-xl ${plan.destaque ? 'bg-emerald-500/20' : 'bg-slate-700/50'}`}>
                    {getPlanIcon(plan.tier)}
                  </div>
                  <h3 className="text-2xl font-bold">{plan.nome}</h3>
                </div>

                {/* Preço */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">R$ {price.toFixed(2)}</span>
                    <span className="text-gray-400">/mês</span>
                  </div>
                  {billingPeriod === 'anual' && savings > 0 && (
                    <p className="text-sm text-emerald-400 mt-2">
                      Economize R$ {savings.toFixed(2)}/ano
                    </p>
                  )}
                </div>

                {/* CTA */}
                <p className="text-sm text-gray-300 mb-6 min-h-[60px]">{plan.cta}</p>

                {/* Botão */}
                <button
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`w-full py-3 rounded-xl font-semibold transition-all ${
                    plan.destaque
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white shadow-lg shadow-emerald-500/50'
                      : 'bg-slate-700 hover:bg-slate-600 text-white'
                  }`}
                >
                  Assinar Agora
                </button>

                {/* Benefícios */}
                <div className="mt-8 space-y-3">
                  {plan.beneficios.slice(0, 6).map((beneficio, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-300">{beneficio}</span>
                    </div>
                  ))}
                  {plan.beneficios.length > 6 && (
                    <p className="text-xs text-gray-500 italic">
                      + {plan.beneficios.length - 6} benefícios adicionais
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabela Comparativa Detalhada */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 overflow-hidden">
          <div className="p-8">
            <h2 className="text-3xl font-bold mb-2 text-center">Compare os Planos</h2>
            <p className="text-gray-400 text-center mb-8">
              Veja todos os recursos disponíveis em cada plano
            </p>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-4 px-4 text-gray-400 font-semibold">Recurso</th>
                    <th className="text-center py-4 px-4">
                      <div className="flex flex-col items-center gap-2">
                        <Zap className="w-6 h-6 text-blue-400" />
                        <span className="font-bold text-lg">Básico</span>
                        <span className="text-sm text-gray-400">R$ 29,90/mês</span>
                      </div>
                    </th>
                    <th className="text-center py-4 px-4 bg-emerald-900/20">
                      <div className="flex flex-col items-center gap-2">
                        <Sparkles className="w-6 h-6 text-emerald-400" />
                        <span className="font-bold text-lg">Pro</span>
                        <span className="text-sm text-gray-400">R$ 69,90/mês</span>
                      </div>
                    </th>
                    <th className="text-center py-4 px-4">
                      <div className="flex flex-col items-center gap-2">
                        <Crown className="w-6 h-6 text-purple-400" />
                        <span className="font-bold text-lg">Ultra</span>
                        <span className="text-sm text-gray-400">R$ 129,90/mês</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PLAN_FEATURES.map((feature, index) => (
                    <tr
                      key={index}
                      className={`border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors ${
                        index % 2 === 0 ? 'bg-slate-800/30' : ''
                      }`}
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-200">{feature.feature}</span>
                          {feature.tooltip && (
                            <div className="group relative">
                              <Info className="w-4 h-4 text-gray-500 cursor-help" />
                              <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block w-64 p-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-gray-300 z-10">
                                {feature.tooltip}
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">{getFeatureValue(feature.basico)}</td>
                      <td className="py-4 px-4 text-center bg-emerald-900/10">
                        {getFeatureValue(feature.pro)}
                      </td>
                      <td className="py-4 px-4 text-center">{getFeatureValue(feature.ultra)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* FAQ Rápido */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-4">Dúvidas Frequentes</h3>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
              <h4 className="font-semibold mb-2 text-emerald-400">Posso mudar de plano?</h4>
              <p className="text-sm text-gray-400">
                Sim! Você pode fazer upgrade ou downgrade a qualquer momento.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
              <h4 className="font-semibold mb-2 text-emerald-400">Como funciona o cancelamento?</h4>
              <p className="text-sm text-gray-400">
                Cancele quando quiser, sem multas. Seus dados ficam salvos por 30 dias.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
              <h4 className="font-semibold mb-2 text-emerald-400">Há período de teste?</h4>
              <p className="text-sm text-gray-400">
                Sim! 7 dias grátis em qualquer plano para você testar todas as funcionalidades.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
