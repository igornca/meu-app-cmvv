'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CheckCircle, Download, Home, Settings, Sparkles, Star } from 'lucide-react';
import { getSubscriptions, getPlanById } from '@/lib/subscription-storage';
import { Subscription, Plan } from '@/lib/subscription-types';

function ConfirmacaoContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [plan, setPlan] = useState<Plan | null>(null);

  useEffect(() => {
    const subscriptionId = searchParams.get('subscription');
    
    if (subscriptionId) {
      const subscriptions = getSubscriptions();
      const found = subscriptions.find(s => s.id === subscriptionId);
      
      if (found) {
        setSubscription(found);
        const planData = getPlanById(found.plano_id);
        setPlan(planData || null);
      }
    }
  }, [searchParams]);

  const handleDownloadReceipt = () => {
    // Mock de download de recibo
    alert('Recibo será enviado para seu e-mail em instantes!');
  };

  if (!subscription || !plan) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center">
        <div className="text-white">Carregando...</div>
      </div>
    );
  }

  const testimonials = [
    {
      name: 'Ana Paula Silva',
      role: 'Dona de Hamburgueria',
      rating: 5,
      text: 'Reduzi meu CMV em 15% no primeiro mês! Ferramenta indispensável.',
      avatar: '👩‍🍳'
    },
    {
      name: 'Carlos Mendes',
      role: 'Chef de Restaurante',
      rating: 5,
      text: 'Os relatórios financeiros me ajudaram a tomar decisões mais assertivas.',
      avatar: '👨‍🍳'
    },
    {
      name: 'Juliana Costa',
      role: 'Gestora de Bar',
      rating: 5,
      text: 'O marketplace conectou minha operação com fornecedores de qualidade.',
      avatar: '👩‍💼'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Animação de Sucesso */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-emerald-500/20 rounded-full mb-6 animate-bounce">
            <CheckCircle className="w-16 h-16 text-emerald-400" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            🎉 Assinatura Confirmada!
          </h1>
          
          <p className="text-xl text-gray-300 mb-2">
            Bem-vindo ao Plano <span className="font-bold text-emerald-400">{plan.nome}</span>
          </p>
          
          <p className="text-gray-400">
            Sua jornada para uma gestão gastronômica profissional começa agora!
          </p>
        </div>

        {/* Resumo da Assinatura */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 mb-8">
          <h2 className="text-2xl font-bold mb-6">Detalhes da Assinatura</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-400 mb-1">Plano</p>
              <p className="text-lg font-semibold">{plan.nome}</p>
            </div>
            
            <div>
              <p className="text-sm text-gray-400 mb-1">Valor</p>
              <p className="text-lg font-semibold">
                R$ {subscription.periodo === 'mensal' ? plan.preco_mensal.toFixed(2) : plan.preco_anual.toFixed(2)}
                <span className="text-sm text-gray-400 ml-2 capitalize">/{subscription.periodo}</span>
              </p>
            </div>
            
            <div>
              <p className="text-sm text-gray-400 mb-1">Data de Início</p>
              <p className="text-lg font-semibold">
                {new Date(subscription.inicio).toLocaleDateString('pt-BR')}
              </p>
            </div>
            
            <div>
              <p className="text-sm text-gray-400 mb-1">Próxima Cobrança</p>
              <p className="text-lg font-semibold">
                {new Date(subscription.renovacao).toLocaleDateString('pt-BR')}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-700">
            <button
              onClick={handleDownloadReceipt}
              className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <Download className="w-5 h-5" />
              Baixar Recibo
            </button>
          </div>
        </div>

        {/* Ações Rápidas */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <button
            onClick={() => router.push('/')}
            className="flex items-center justify-center gap-3 p-6 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 rounded-xl font-semibold transition-all shadow-lg shadow-emerald-500/50"
          >
            <Home className="w-6 h-6" />
            Ir para o Dashboard
          </button>
          
          <button
            onClick={() => router.push('/gerenciar-assinatura')}
            className="flex items-center justify-center gap-3 p-6 bg-slate-700 hover:bg-slate-600 rounded-xl font-semibold transition-all"
          >
            <Settings className="w-6 h-6" />
            Gerenciar Assinatura
          </button>
        </div>

        {/* Primeiros Passos */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-emerald-400" />
            <h2 className="text-2xl font-bold">Primeiros Passos</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-xl">
              <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold mb-1">Configure seu perfil</h3>
                <p className="text-sm text-gray-400">
                  Adicione informações do seu estabelecimento para personalizar sua experiência
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-xl">
              <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold mb-1">Cadastre seus ingredientes</h3>
                <p className="text-sm text-gray-400">
                  Comece criando sua base de ingredientes para calcular o CMV
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-xl">
              <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold mb-1">Crie suas primeiras receitas</h3>
                <p className="text-sm text-gray-400">
                  Monte fichas técnicas completas e veja a precificação automática
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-xl">
              <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center font-bold">
                4
              </div>
              <div>
                <h3 className="font-semibold mb-1">Explore a comunidade</h3>
                <p className="text-sm text-gray-400">
                  Conecte-se com outros profissionais e descubra o marketplace
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Depoimentos */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6 text-center">
            O que outros usuários {plan.nome} estão dizendo
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-4xl">{testimonial.avatar}</div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-xs text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-sm text-gray-300">{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Links Úteis */}
        <div className="bg-gradient-to-r from-emerald-900/30 to-cyan-900/30 rounded-2xl p-6 border border-emerald-500/30">
          <h3 className="font-semibold mb-4">Links Úteis</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <a href="#" className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors">
              📚 Tutorial Completo
            </a>
            <a href="#" className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors">
              🎓 Academia de Cursos
            </a>
            <a href="#" className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors">
              💬 Suporte ao Cliente
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmacaoPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center">
        <div className="text-white">Carregando...</div>
      </div>
    }>
      <ConfirmacaoContent />
    </Suspense>
  );
}
