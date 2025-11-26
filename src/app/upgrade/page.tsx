"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Check, 
  X, 
  ArrowLeft,
  Sparkles,
  Crown,
  Zap
} from 'lucide-react';
import { toast } from 'sonner';

export default function UpgradePage() {
  const router = useRouter();
  const [planoSelecionado, setPlanoSelecionado] = useState<'mensal' | 'anual'>('mensal');

  const precos = {
    mensal: 97,
    anual: 970, // ~R$80/mês (economia de ~17%)
  };

  const handleUpgrade = (plano: 'mensal' | 'anual') => {
    // Mock de upgrade
    toast.success(`Upgrade para Premium ${plano === 'mensal' ? 'Mensal' : 'Anual'} realizado com sucesso!`);
    setTimeout(() => {
      router.push('/');
    }, 2000);
  };

  const beneficios = [
    {
      categoria: 'Comunidade',
      free: [
        '10 posts por mês',
        '3 vídeos por mês (100MB)',
        'Grupos públicos',
        'Sem badge verificado',
      ],
      premium: [
        'Posts ilimitados',
        'Vídeos ilimitados (1GB)',
        'Acesso a grupos Premium',
        'Badge verificado',
        'Prioridade de visibilidade',
        'Relatórios avançados',
      ],
    },
    {
      categoria: 'Marketplace',
      free: [
        '10 produtos ativos',
        'Taxa de 15%',
        'Sem boost',
      ],
      premium: [
        '100 produtos ativos',
        'Taxa reduzida de 8%',
        '3 boosts semanais',
        'Selo verificado',
        'Relatórios de vendas',
      ],
    },
    {
      categoria: 'Educação',
      free: [
        '5 cursos gratuitos',
        'Sem certificados',
      ],
      premium: [
        'Acesso total aos cursos',
        'Certificados profissionais',
        'Trilhas completas',
        'Materiais complementares',
        'Suporte prioritário',
      ],
    },
    {
      categoria: 'Anúncios',
      free: [
        '5 anúncios ativos',
        'CPC padrão',
      ],
      premium: [
        '50 anúncios ativos',
        '20% desconto no CPC',
        'Bônus de crédito mensal',
        'Prioridade de aprovação',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/')}
              className="text-gray-300 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-xl">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Upgrade Premium</h1>
                <p className="text-sm text-gray-400">Desbloqueie todo o potencial da plataforma</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Oferta Especial</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Escolha Seu Plano Premium
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Acesso completo a Comunidade, Marketplace, Educação e Anúncios
          </p>
        </div>

        {/* Seletor de Plano */}
        <div className="flex justify-center gap-4 mb-12">
          <Button
            variant={planoSelecionado === 'mensal' ? 'default' : 'outline'}
            size="lg"
            onClick={() => setPlanoSelecionado('mensal')}
            className={planoSelecionado === 'mensal' 
              ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
              : 'border-gray-600 text-gray-300'}
          >
            Mensal
          </Button>
          <Button
            variant={planoSelecionado === 'anual' ? 'default' : 'outline'}
            size="lg"
            onClick={() => setPlanoSelecionado('anual')}
            className={planoSelecionado === 'anual' 
              ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
              : 'border-gray-600 text-gray-300'}
          >
            Anual
            <span className="ml-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
              Economize 17%
            </span>
          </Button>
        </div>

        {/* Cards de Preço */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          {/* Free */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white text-2xl">Free</CardTitle>
              <CardDescription className="text-gray-400">
                Acesso básico à plataforma
              </CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold text-white">R$ 0</span>
                <span className="text-gray-400">/mês</span>
              </div>
            </CardHeader>
            <CardContent>
              <Button 
                variant="outline" 
                className="w-full border-gray-600 text-gray-300"
                disabled
              >
                Plano Atual
              </Button>
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300">10 posts por mês</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300">3 vídeos por mês</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300">10 produtos no marketplace</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300">5 cursos gratuitos</span>
                </div>
                <div className="flex items-start gap-2">
                  <X className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-400">Sem certificados</span>
                </div>
                <div className="flex items-start gap-2">
                  <X className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-400">Sem badge verificado</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Premium */}
          <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500/50 relative overflow-hidden">
            <div className="absolute top-4 right-4">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Crown className="w-3 h-3" />
                POPULAR
              </div>
            </div>
            <CardHeader>
              <CardTitle className="text-white text-2xl">Premium</CardTitle>
              <CardDescription className="text-purple-200">
                Acesso completo com benefícios exclusivos
              </CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold text-white">
                  R$ {planoSelecionado === 'mensal' ? precos.mensal : Math.round(precos.anual / 12)}
                </span>
                <span className="text-purple-200">/mês</span>
                {planoSelecionado === 'anual' && (
                  <div className="text-sm text-purple-200 mt-1">
                    R$ {precos.anual}/ano (economize R$ {(precos.mensal * 12 - precos.anual).toFixed(0)})
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold"
                onClick={() => handleUpgrade(planoSelecionado)}
              >
                <Zap className="w-4 h-4 mr-2" />
                Fazer Upgrade Agora
              </Button>
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white font-medium">Posts e vídeos ilimitados</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white font-medium">100 produtos no marketplace</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white font-medium">Taxa reduzida: 8% vs 15%</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white font-medium">Acesso total aos cursos</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white font-medium">Certificados profissionais</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white font-medium">Badge verificado</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white font-medium">50 anúncios ativos</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white font-medium">20% desconto no CPC</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white font-medium">Boosts de visibilidade</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white font-medium">Relatórios avançados</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Comparação Detalhada */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Comparação Completa de Benefícios
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {beneficios.map((categoria, idx) => (
              <Card key={idx} className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white text-lg">{categoria.categoria}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-gray-400 mb-2">Free:</p>
                    <ul className="space-y-1">
                      {categoria.free.map((item, i) => (
                        <li key={i} className="text-xs text-gray-500 flex items-start gap-1">
                          <span>•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-purple-400 mb-2">Premium:</p>
                    <ul className="space-y-1">
                      {categoria.premium.map((item, i) => (
                        <li key={i} className="text-xs text-purple-200 flex items-start gap-1">
                          <Check className="w-3 h-3 text-green-400 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Final */}
        <div className="text-center mt-16">
          <Card className="bg-gradient-to-r from-purple-500 to-pink-500 border-0 max-w-3xl mx-auto">
            <CardContent className="py-12">
              <h3 className="text-3xl font-bold text-white mb-4">
                Pronto para Crescer?
              </h3>
              <p className="text-purple-100 mb-8 text-lg">
                Junte-se a centenas de empreendedores que já estão economizando e crescendo com Premium
              </p>
              <Button
                size="lg"
                className="bg-white text-purple-600 hover:bg-gray-100 font-bold px-12 py-6 text-lg"
                onClick={() => handleUpgrade(planoSelecionado)}
              >
                <Crown className="w-6 h-6 mr-2" />
                Fazer Upgrade Agora
              </Button>
              <p className="text-purple-100 text-sm mt-4">
                Garantia de 7 dias • Cancele quando quiser
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
