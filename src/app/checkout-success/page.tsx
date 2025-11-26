"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { activateSubscription } from '@/lib/subscription';

export default function CheckoutSuccessPage() {
  const router = useRouter();

  useEffect(() => {
    // Ativar assinatura automaticamente
    activateSubscription();

    // Redirecionar para home após 3 segundos
    const timer = setTimeout(() => {
      router.push('/');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A2E36] via-[#1A1A1A] to-[#0A2E36] flex items-center justify-center p-4">
      <Card className="max-w-md w-full bg-white/10 backdrop-blur-lg border-[#1ED760]/30">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-[#1ED760] rounded-full p-4 animate-bounce">
              <CheckCircle2 className="w-16 h-16 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-white">
            Pagamento Confirmado!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
          <div className="space-y-2">
            <p className="text-lg text-gray-300">
              Sua assinatura do GastroHub foi ativada com sucesso!
            </p>
            <p className="text-sm text-gray-400">
              Você será redirecionado para o app em instantes...
            </p>
          </div>

          <div className="bg-white/5 rounded-xl p-6 space-y-3">
            <div className="flex items-center gap-3 text-left">
              <Sparkles className="w-5 h-5 text-[#1ED760] flex-shrink-0" />
              <span className="text-gray-300">Acesso total a todas as funcionalidades</span>
            </div>
            <div className="flex items-center gap-3 text-left">
              <Sparkles className="w-5 h-5 text-[#1ED760] flex-shrink-0" />
              <span className="text-gray-300">Gestão financeira completa</span>
            </div>
            <div className="flex items-center gap-3 text-left">
              <Sparkles className="w-5 h-5 text-[#1ED760] flex-shrink-0" />
              <span className="text-gray-300">Academia com cursos ilimitados</span>
            </div>
            <div className="flex items-center gap-3 text-left">
              <Sparkles className="w-5 h-5 text-[#1ED760] flex-shrink-0" />
              <span className="text-gray-300">Rede social gastronômica</span>
            </div>
          </div>

          <Button
            onClick={() => router.push('/')}
            className="w-full bg-gradient-to-r from-[#1ED760] to-[#0EA54E] hover:from-[#1ED760] hover:to-[#1ED760] text-white font-bold py-6"
          >
            Ir para o App Agora
          </Button>

          <p className="text-xs text-gray-500">
            Plano: GastroHub Premium - R$ 29,90/mês
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
