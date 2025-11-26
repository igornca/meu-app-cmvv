"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  resetSubscription, 
  activateSubscription, 
  getSubscriptionStatus,
  hasActiveSubscription 
} from '@/lib/subscription';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, RefreshCw } from 'lucide-react';

export default function TestSubscriptionPage() {
  const router = useRouter();
  const [status, setStatus] = useState<any>(null);

  const updateStatus = () => {
    setStatus(getSubscriptionStatus());
  };

  useEffect(() => {
    updateStatus();
  }, []);

  const handleReset = () => {
    resetSubscription();
    updateStatus();
    alert('Assinatura resetada! Você será redirecionado para a tela de boas-vindas.');
    router.push('/welcome');
  };

  const handleActivate = () => {
    activateSubscription();
    updateStatus();
    alert('Assinatura ativada! Você pode acessar o app normalmente.');
  };

  const handleGoToWelcome = () => {
    router.push('/welcome');
  };

  const handleGoToHome = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white text-2xl">🧪 Teste de Assinatura</CardTitle>
            <CardDescription className="text-gray-300">
              Ferramentas para testar o fluxo de assinatura do GastroHub
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Status Atual */}
            <div className="bg-white/5 rounded-lg p-6">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <RefreshCw className="w-5 h-5" />
                Status Atual da Assinatura
              </h3>
              {status && (
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-center gap-2">
                    {status.status === 'ativo' ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500" />
                    )}
                    <span className="font-semibold">Status:</span>
                    <span className={status.status === 'ativo' ? 'text-green-400' : 'text-red-400'}>
                      {status.status.toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold">Plano:</span> {status.planName}
                  </div>
                  <div>
                    <span className="font-semibold">Preço:</span> R$ {status.price.toFixed(2)}/mês
                  </div>
                  {status.activatedAt && (
                    <div>
                      <span className="font-semibold">Ativado em:</span>{' '}
                      {new Date(status.activatedAt).toLocaleString('pt-BR')}
                    </div>
                  )}
                  {status.expiresAt && (
                    <div>
                      <span className="font-semibold">Expira em:</span>{' '}
                      {new Date(status.expiresAt).toLocaleString('pt-BR')}
                    </div>
                  )}
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <span className="font-semibold">Tem Acesso ao App:</span>{' '}
                    <span className={hasActiveSubscription() ? 'text-green-400' : 'text-red-400'}>
                      {hasActiveSubscription() ? 'SIM ✓' : 'NÃO ✗'}
                    </span>
                  </div>
                </div>
              )}
              <Button
                onClick={updateStatus}
                variant="outline"
                className="mt-4"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Atualizar Status
              </Button>
            </div>

            {/* Ações de Teste */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-red-500/20 border-red-500/30">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Resetar Assinatura</CardTitle>
                  <CardDescription className="text-gray-300">
                    Remove a assinatura e redireciona para boas-vindas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={handleReset}
                    variant="destructive"
                    className="w-full"
                  >
                    Resetar e Ir para Welcome
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-green-500/20 border-green-500/30">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Ativar Assinatura</CardTitle>
                  <CardDescription className="text-gray-300">
                    Simula pagamento bem-sucedido
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={handleActivate}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    Ativar Assinatura
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Navegação */}
            <div className="bg-white/5 rounded-lg p-6">
              <h3 className="text-white font-bold mb-4">Navegação</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  onClick={handleGoToWelcome}
                  variant="outline"
                  className="w-full"
                >
                  Ir para Tela de Boas-Vindas
                </Button>
                <Button
                  onClick={handleGoToHome}
                  variant="outline"
                  className="w-full"
                >
                  Ir para Dashboard (Home)
                </Button>
              </div>
            </div>

            {/* Instruções */}
            <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-6">
              <h3 className="text-white font-bold mb-3">📋 Como Testar</h3>
              <ol className="text-gray-300 space-y-2 list-decimal list-inside">
                <li>Clique em "Resetar e Ir para Welcome" para ver a tela de boas-vindas</li>
                <li>Na tela de boas-vindas, clique em "ATIVAR MINHA CONTA"</li>
                <li>Você será redirecionado para o checkout externo (Keoto)</li>
                <li>Para simular sucesso, volte aqui e clique em "Ativar Assinatura"</li>
                <li>Depois vá para "Dashboard" para ver o app completo</li>
              </ol>
            </div>

            {/* Fluxo Real */}
            <div className="bg-purple-500/20 border border-purple-500/30 rounded-lg p-6">
              <h3 className="text-white font-bold mb-3">🔄 Fluxo Real (Produção)</h3>
              <div className="text-gray-300 space-y-2">
                <p>1. Usuário acessa o app sem assinatura → redirecionado para /welcome</p>
                <p>2. Clica em "ATIVAR MINHA CONTA" → vai para checkout Keoto</p>
                <p>3. Completa pagamento no Keoto</p>
                <p>4. Keoto envia webhook/callback → backend ativa assinatura</p>
                <p>5. Usuário é redirecionado para /checkout-success</p>
                <p>6. Sistema verifica pagamento e ativa conta</p>
                <p>7. Usuário é redirecionado para dashboard (home)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
