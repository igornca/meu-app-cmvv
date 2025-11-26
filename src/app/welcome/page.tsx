"use client";

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ChefHat, 
  Calculator, 
  TrendingUp, 
  BarChart3,
  Package,
  Users,
  GraduationCap,
  ShoppingBag,
  Lock,
  CheckCircle2,
  Shield
} from 'lucide-react';
import Image from 'next/image';

export default function WelcomePage() {
  const router = useRouter();

  const handleActivateAccount = () => {
    // Redireciona para o checkout externo
    window.location.href = 'https://checkout.keoto.com/8011992e-4c8a-4e61-a868-6dcdf8b71d69';
  };

  const features = [
    {
      icon: BarChart3,
      title: 'Gestão Completa',
      description: 'Controle financeiro, estoque e CMV em tempo real',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: GraduationCap,
      title: 'Academia',
      description: 'Aprenda com experts da gastronomia',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: Users,
      title: 'Network',
      description: 'Conecte-se com profissionais do setor',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: ChefHat,
      title: 'Receitas Inteligentes',
      description: 'Calcule custos automaticamente',
      color: 'from-orange-500 to-red-600'
    },
    {
      icon: ShoppingBag,
      title: 'Marketplace',
      description: 'Compre e venda produtos gastronômicos',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      icon: TrendingUp,
      title: 'Análises Avançadas',
      description: 'Relatórios e insights para crescer',
      color: 'from-indigo-500 to-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A2E36] via-[#1A1A1A] to-[#0A2E36] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#1ED760] rounded-full filter blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#C7A252] rounded-full filter blur-3xl opacity-10 animate-pulse delay-1000"></div>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-5xl mx-auto">
          {/* Logo e Título Principal */}
          <div className="text-center space-y-6 mb-12 animate-fade-in">
            {/* Logo Oficial */}
            <div className="flex justify-center mb-8">
              <div className="relative w-48 h-48 md:w-64 md:h-64 animate-float">
                <Image
                  src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/56b746ca-ca28-4340-97fb-1c634bce5347.png"
                  alt="GastroHub Logo"
                  fill
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </div>
            </div>

            {/* Título e Subtítulo */}
            <div className="space-y-4">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Bem-Vindo ao GastroHub:
                <span className="block mt-2 bg-gradient-to-r from-[#1ED760] to-[#C7A252] bg-clip-text text-transparent">
                  gestão, aprendizado e network em um só lugar
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Controle seu negócio, aprenda com experts e conecte-se com profissionais da gastronomia.
              </p>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-12">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="bg-white/5 backdrop-blur-lg border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#1ED760]/20"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <CardContent className="p-6 text-center space-y-3">
                  <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${feature.color} rounded-2xl shadow-lg`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Principal */}
          <div className="text-center space-y-6 mb-8">
            <Button
              onClick={handleActivateAccount}
              size="lg"
              className="gap-3 bg-gradient-to-r from-[#1ED760] to-[#0EA54E] hover:from-[#1ED760] hover:to-[#1ED760] text-white px-12 py-8 text-xl font-bold shadow-2xl hover:shadow-[#1ED760]/50 transition-all duration-300 hover:scale-105 rounded-2xl"
            >
              <Lock className="w-6 h-6" />
              ATIVAR MINHA CONTA – R$ 29,90/mês
            </Button>

            {/* Texto de Segurança */}
            <div className="flex flex-col items-center gap-3 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#1ED760]" />
                <span>Pagamento seguro. Cancelamento a qualquer momento.</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                <Lock className="w-4 h-4 text-[#C7A252]" />
                <span className="font-medium">Transação protegida Keoto</span>
              </div>
            </div>
          </div>

          {/* Benefícios do Plano */}
          <Card className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border-[#1ED760]/30 shadow-2xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                Tudo Incluído no Plano Único
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  'Gestão financeira completa',
                  'Cálculo automático de CMV',
                  'Academia com cursos ilimitados',
                  'Rede social gastronômica',
                  'Marketplace integrado',
                  'Relatórios e análises avançadas',
                  'Suporte prioritário',
                  'Atualizações constantes'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1ED760] flex-shrink-0" />
                    <span className="text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mt-12 pt-8 border-t border-white/10">
            <div className="text-center">
              <p className="text-3xl font-bold text-[#1ED760] mb-1">R$ 29,90</p>
              <p className="text-sm text-gray-400">Por mês</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-[#C7A252] mb-1">Tudo</p>
              <p className="text-sm text-gray-400">Incluído</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-1">24/7</p>
              <p className="text-sm text-gray-400">Disponível</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
